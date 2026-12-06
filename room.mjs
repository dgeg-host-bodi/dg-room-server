// Stage 2: snapshot + seq + drawing restore. No scoring, no sockets yet.
const CAP = 2400;          // stroke batches kept for the round: a busy drawer makes ~720 in 120s
const CHUNK = 200;         // batches per storage value, so one value stays well under the size limit
const MAXMSG = 32768;      // hard cap on one websocket frame, applied before any auth
const B64U = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
let __hk = null;
const sigKey = async env => { if (__hk) return __hk; const k=(env&&env.DG_SIG)||'dg-dev-insecure-sig'; __hk = await crypto.subtle.importKey('raw', new TextEncoder().encode(k), {name:'HMAC',hash:'SHA-256'}, false, ['sign']); return __hk };
const mkTok = async (env, code, pid) => { try { const k=await sigKey(env); const sig=await crypto.subtle.sign('HMAC',k,new TextEncoder().encode('dg1|'+code+'|'+pid)); return B64U(sig).slice(0,22); } catch(e) { return null } };
const tokMatch = async (env, code, pid, tok) => { const w=await mkTok(env,code,pid); if(!w||!tok||w.length!==tok.length) return false; let d=0; for(let i=0;i<w.length;i++) d|=w.charCodeAt(i)^tok.charCodeAt(i); return d===0 };
const HELLO_MS = 5000;     // a socket must say hello within this window or it is closed
// Limits sized for a real drawing room (8 players + spectators + reconnects), not round numbers:
const MAX_CONNS = 24;        // 8 players x up to 3 devices/reconnects, plus a few spectators
const MAX_MSG_PER_CONN = 120; // one drawer flushes at most ~60 batches/s, so 120/s is 2x headroom
const MAX_MSG_PER_ROOM = 300; // one active drawer (<=60/s) + 23 sockets pinging every 3s (~8/s) + slack
const RECENT = 64;         // fast dedupe window (optimisation only)
// Input limits. The drawer's client sends one item per pointer sample; a real burst is
// well under these, so anything above them is a malformed or hostile payload, not a player.
const MAX_ITEMS = 1500;      // items in one stroke batch
const MAX_PTS = 9000;        // points across one batch
const MAX_BODY = 70000;      // bytes of one REST body
const MAX_CID = 40, MIN_CID = 8;
// Rate limit sized for a real drawer: the client flushes at most every 250ms (4 batches/s)
// plus a flush on pointerup, so ~6/s is a busy drawer. A 20-token bucket refilled at 20/s
// leaves more than 3x headroom, and a flood empties it in a fraction of a second.
const RATE_BURST = 20;
const RATE_PER_SEC = 20;
const RATE_STRIKES = 3;      // refusals on one connection before it is closed
const RATE_WINDOW_MS = 1500; // ...and they must span this long, so one burst is not a disconnect
const RATE_FORGET_MS = 2000; // a connection that behaves again is forgotten after this
const MAX_STROKES_ROUND = 3000; // a 120s round at ~6 batches/s is ~720; this is 2x that

const HEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const CID = new RegExp('^[A-Za-z0-9]{' + MIN_CID + ',' + MAX_CID + '}$');
const SID = /^[A-Za-z0-9:_-]{1,40}$/;
const numIn = (v, lo, hi) => typeof v === 'number' && isFinite(v) && v >= lo && v <= hi;
const fin = (v, lo, hi) => typeof v === 'number' && isFinite(v) && v >= lo && v <= hi;
// a finger or pen that slides past the canvas edge reports a point just outside it: keep the stroke, clamp the point
const ptIn = (q) => Array.isArray(q) && q.length === 2 && fin(q[0], -3000, 3800) && fin(q[1], -3000, 3600);
const cl = (v, hi) => Math.max(0, Math.min(hi, v));
const cp = (q) => [cl(q[0], 800), cl(q[1], 600)];

// Rebuild every item from a whitelist: unknown fields never reach storage or other players,
// colours are #hex only, and coordinates stay inside the 800x600 canvas.
function sanitizeStroke(cid, items) {
  if (typeof cid !== 'string' || !CID.test(cid)) return { ok: false, why: 'cid must be 8-40 letters or digits' };
  if (!Array.isArray(items) || !items.length) return { ok: false, why: 'items must be a non-empty array' };
  if (items.length > MAX_ITEMS) return { ok: false, why: 'too many items' };
  const out = [];
  let pts = 0;
  for (const it of items) {
    if (!it || typeof it !== 'object' || Array.isArray(it)) return { ok: false, why: 'each item must be an object' };
    const k = it.k;
    if (k === 'u' || k === 'r' || k === 'x') { out.push({ k }); continue; }
    if (k !== 'p' && k !== 's' && k !== 'f') return { ok: false, why: 'unknown item kind' };
    if (typeof it.sid !== 'string' || !SID.test(it.sid)) return { ok: false, why: 'bad sid' };
    if (typeof it.c !== 'string' || !HEX.test(it.c)) return { ok: false, why: 'colour must be #hex' };
    if (!numIn(it.w, 1, 200)) return { ok: false, why: 'width out of range' };
    if (k === 'p') {
      if (!Array.isArray(it.p) || !it.p.length) return { ok: false, why: 'bad points' };
      pts += it.p.length;
      if (pts > MAX_PTS) return { ok: false, why: 'too many points' };
      for (const q of it.p) if (!ptIn(q)) return { ok: false, why: 'point out of range' };
      const m = ['brush', 'spray', 'marker', 'pen'].includes(it.m) ? it.m : 'pen';
      const bs = ['soft', 'thick', 'tex'].includes(it.bs) ? it.bs : 'soft';
      out.push({ k: 'p', sid: it.sid, c: it.c, w: it.w, m, bs, p: it.p.map(cp) });
    } else if (k === 's') {
      if (!['line', 'rect', 'star', 'heart', 'arrow', 'text', 'ellipse'].includes(it.t)) return { ok: false, why: 'bad shape' };
      if (!ptIn(it.a) || !ptIn(it.b)) return { ok: false, why: 'shape point out of range' };
      const o = { k: 's', sid: it.sid, t: it.t, c: it.c, w: it.w, a: cp(it.a), b: cp(it.b) };
      if (it.t === 'text') { if (typeof it.tx !== 'string' || it.tx.length > 40) return { ok: false, why: 'bad text' }; o.tx = it.tx; }
      out.push(o);
    } else {
      if (!fin(it.x, -3000, 3800) || !fin(it.y, -3000, 3600)) return { ok: false, why: 'fill point out of range' };
      out.push({ k: 'f', sid: it.sid, x: cl(it.x, 800), y: cl(it.y, 600), c: it.c });
    }
  }
  return { ok: true, cid, items: out };
}

export class RoomDO {
  constructor(state, env) { this.state = state; this.env = env; this.storage = state.storage;
    this.rate = new Map();        // gen -> {t, n} in-memory window; resets if the DO hibernates
    this.roomRate = { t: 0, n: 0 }; }

  async load() {
    if (this.r) return this.r;
    this.r = (await this.storage.get('room')) || null;
    {
      const n = (await this.storage.get('strokesN')) || 0;
      let arr = [];
      if (n) { for (let i = 0; i < n; i++) { const c = (await this.storage.get('strokes:' + i)) || []; arr = arr.concat(c); } }
      else { arr = (await this.storage.get('strokes')) || []; }
      this.strokes = arr;   // [{seq, cid, items}]
      this.wr = arr.length; // everything loaded from storage is already durable
    }
    this.applied = (await this.storage.get('applied')) || {};   // cid -> seq, durable for the round
    this.recent = (await this.storage.get('recent')) || [];     // last RECENT cids
    return this.r;
  }

  // Append-only: a stroke only ever adds to the end of this.strokes, so the chunks before
  // the one holding the write cursor are already durable and never need rewriting. One
  // storage.put for the whole batch instead of one per chunk keeps the ack off the
  // storage hot path (a mid-round batch used to re-put every chunk, up to 12 writes).
  async persist(r) {
    this.r = r;
    const n = Math.ceil(this.strokes.length / CHUNK);
    if (this.wr === undefined || this.wr > this.strokes.length) this.wr = 0;
    const from = Math.min(Math.floor(this.wr / CHUNK), n);
    const obj = {};
    for (let i = from; i < n; i++) obj['strokes:' + i] = this.strokes.slice(i * CHUNK, (i + 1) * CHUNK);
    const prev = (await this.storage.get('strokesN')) || 0;
    if (prev > n) for (let i = n; i < prev; i++) await this.storage.delete('strokes:' + i);
    this.wr = this.strokes.length;
    obj.strokesN = n;
    obj.room = r; obj.applied = this.applied; obj.recent = this.recent;
    await this.storage.put(obj);
    await this.scheduleNext();
  }

  async scheduleNext() {
    const now = Date.now();
    const times = Object.values((this.r && this.r.deadlines) || {}).filter((t) => typeof t === 'number' && t > 0);
    const hl = (await this.storage.get('hl')) || {};
    for (const v of Object.values(hl)) if (v && typeof v.at === 'number' && v.at > now) times.push(v.at);
    if (!times.length) { await this.storage.deleteAlarm(); return; }
    await this.storage.setAlarm(Math.min(...times));
  }
  async nextGen() { const n = ((await this.storage.get('genSeq')) || 0) + 1; await this.storage.put('genSeq', n); return n; }
  async armHello(gen, at) {
    const hl = (await this.storage.get('hl')) || {};
    hl[gen] = { at, sched: Date.now() };
    await this.storage.put('hl', hl);
    // alarms fire "at or after" the scheduled time and can arrive seconds late, so while a
    // hello deadline is outstanding we tick every second and close on the first tick past it.
    const want = Math.min(at, Date.now() + 1000);
    const cur = await this.storage.getAlarm();
    if (!cur || cur > want) await this.storage.setAlarm(want);
  }
  async disarmHello(gen) {
    const hl = (await this.storage.get('hl')) || {};
    if (hl[gen] === undefined) return;
    delete hl[gen];
    await this.storage.put('hl', hl);
  }

  async armTick(ms) {
    try {
      if (!this.origin) return;
      this.tickNext = Date.now() + (ms || 1000);
      const cur = await this.storage.getAlarm();
      if (!cur || cur > this.tickNext) await this.storage.setAlarm(this.tickNext);
    } catch (e) {}
  }
  async broadcastTick() {
    this.tickNext = 0;
    try {
      const socks = this.state.getWebSockets();
      if (!socks.length) return;
      if (!this.origin) { try { this.origin = (await this.storage.get('origin')) || ''; } catch (e) {} }
      if (!this.rcode) { try { this.rcode = (await this.storage.get('rcode')) || ''; } catch (e) {} }
      const code = this.rcode || (this.r && this.r.code) || '';
      if (!code || !this.origin) return;
      this.tickN = (this.tickN || 0) + 1;
      const _n = this.tickN >= 10 ? this.tickN : 1;
      if (this.tickN >= 10) this.tickN = 0;
      const res = await fetch(this.origin + '/api/tick', { method: 'POST', headers: { 'content-type': 'application/json', 'x-dg-internal': '1', 'x-dg-key': String(this.env.DG_SIG || '') }, body: JSON.stringify({ code, pid: '__do__', n: _n }) });
      if (!res || !res.ok) return;
      const j = await res.json();
      if (!j || !j.state) return;
      const msg = JSON.stringify({ type: 'state', j: j.state });
      for (const ws of socks) { try { ws.send(msg); } catch (e) {} }
      /* a round in play needs the second hand (phases + the bot); a lobby or a result screen
         only needs to notice people arriving and leaving, so it costs a tenth of the duration */
      const ph = (j.state.room && j.state.room.phase) || '';
      this.tickMs = (ph === 'drawing' || ph === 'choosing' || ph === 'reveal') ? 1000 : 12000;
    } catch (e) {} finally { await this.armTick(this.tickMs || 12000); }
  }
  async alarm() {
    const r = await this.load();
    const now = Date.now();
    { const _socks = this.state.getWebSockets(); if (_socks.length && (!this.tickNext || now >= this.tickNext - 60)) { try { await this.broadcastTick(); } catch (e) {} } }
    // Hello deadlines are keyed by connection generation. An alarm only ever acts on the
    // socket it was armed for: a stale alarm (its connection closed, was replaced, or has
    // already authenticated) is dropped without touching anything else.
    const hl = (await this.storage.get('hl')) || {};
    let dirty = false;
    const socks = this.state.getWebSockets();
    // reconcile the stored connection counter with the sockets the runtime actually holds,
    // so a close that never reached webSocketClose cannot leave the room permanently full
    try { await this.storage.put('conns', socks.length); } catch {}
    for (const key of Object.keys(hl)) {
      const gen = Number(key);
      const rec = hl[key] || {};
      const at = rec.at;
      if (typeof at !== 'number' || at > now) continue;
      let sock = null, att = null;
      for (const w of socks) {
        let a = null; try { a = w.deserializeAttachment(); } catch {}
        if (a && a.gen === gen) { sock = w; att = a; break; }
      }
      if (!sock) { delete hl[key]; dirty = true; continue; }          // that connection is gone
      if (att && att.hello) { delete hl[key]; dirty = true; continue; } // authenticated: deadline is void
      const closedAt = Date.now();
      try { sock.close(1008, 'no-hello'); } catch {}
      try { r.hlLog = (r.hlLog || []).concat([{ gen, sched: rec.sched || 0, at, alarmAt: now, closedAt, late: now - at }]).slice(-8); } catch {}
      delete hl[key]; dirty = true;
    }
    if (dirty) await this.storage.put('hl', hl);
    {
      const later = Object.values(hl).filter((v) => v && typeof v.at === 'number' && v.at > now).map((v) => v.at).sort((x, y) => x - y)[0];
      if (later) { const want = Math.min(later, now + 1000); const cur = await this.storage.getAlarm(); if (!cur || cur > want) await this.storage.setAlarm(want); }
    }
    if (!r) { await this.scheduleNext(); return; }
    for (const [name, at] of Object.entries(r.deadlines || {}).filter(([, at]) => at <= now).sort((a, b) => a[1] - b[1])) {
      const key = name + '@' + at;
      r.done = r.done || {};
      if (r.done[key]) continue;
      r.done[key] = 1;
      if (name === 'round_end' && r.phase === 'drawing') { r.phase = 'reveal'; r.seq = (r.seq || 0) + 1; }
      delete r.deadlines[name];
    }
    await this.persist(r);
  }

  // Drop the oldest trails first; never silently lose events.
  compact() {
    let dropped = 0;
    const cap = (this.r && this.r.cap) || CAP;
    while (this.strokes.length > cap) { this.strokes.shift(); dropped++; }
    // dropping from the front shifts every chunk index, so the next persist rewrites them all
    if (dropped) this.wr = 0;
    return dropped;
  }

  snapshot(r) {
    return {
      snapshotSeq: r.seq || 0,
      room: { code: r.code, phase: r.phase, round: r.round, roundId: r.roundId, seq: r.seq || 0 },
      strokes: this.strokes.map((s) => ({ seq: s.seq, cid: s.cid, items: s.items })),
      truncated: !!r.truncated,
    };
  }


  // the room tables live in the named SQL-store instance, not in D1 and not in this instance
  async store(q, a) {
    const stub = this.env.ROOMS.get(this.env.ROOMS.idFromName('__sql__'));
    const r = await stub.fetch('https://do/sql?code=__sql__', { method: 'POST', headers: { 'content-type': 'application/json', 'x-dg-internal': '1', 'x-dg-key': String(this.env.DG_SIG || '') }, body: JSON.stringify({ stmts: [{ q, a: a || [] }] }) });
    const j = await r.json();
    if (!j || !j.ok) throw new Error('store');
    return (j.r && j.r[0] && j.r[0].results) || [];
  }
  // ---- identity: the player row in D1 is the authority (same source as /api/stroke) ----
  // identity is the signed token: HMAC(code|pid). No schema, no D1 read on the hot path.
  async auth(pid, tok, codeIn) {
    const code = codeIn || (this.r && this.r.code); if (!code || !pid || !tok) return null;
    try {
      // a kicked player's signed token stays cryptographically valid, so the room keeps a revocation list
      if (this.r && Array.isArray(this.r.revoked) && this.r.revoked.includes(String(pid))) return null;
      if (await tokMatch(this.env, code, pid, tok)) return String(pid);
      // a recode moves the room to a new code; accept a token signed for the old one
      try {
        const al = (await this.store('SELECT o FROM aliases WHERE n=?', [code]))[0];
        if (al && al.o && await tokMatch(this.env, al.o, pid, tok)) return String(pid);
      } catch (e) {}
      return null;
    } catch (e) { return null; }
  }
  async role(pid, codeIn) {
    const code = codeIn || (this.r && this.r.code); if (!code || !pid) return null;
    try {
      const room = (await this.store('SELECT ord, turn, phase FROM rooms WHERE code=?', [code]))[0];
      if (!room) return null;
      const ord = JSON.parse(room.ord || '[]');
      const drawer = ord.length ? ord[((room.turn % ord.length) + ord.length) % ord.length] : null;
      return { drawer, phase: room.phase, isDrawer: drawer === pid && (room.phase === 'drawing' || room.phase === 'reveal') };
    } catch (e) { return null; }
  }
  async turnFor(code) {
    try { const room = (await this.store('SELECT turn FROM rooms WHERE code=?', [code]))[0]; return room ? room.turn : -1; } catch (e) { return -1; }
  }
  // One answer for "you cannot use this room": missing room and failed credentials are
  // deliberately indistinguishable, so nobody can probe which codes exist.
  noRoom() { return Response.json({ error: 'forbidden', code: 'ROOM_NOT_INITIALIZED' }, { status: 403 }); }
  noRoomWs(ws) { try { ws.send(JSON.stringify({ type: 'error', code: 'ROOM_NOT_INITIALIZED', error: 'no room' })); } catch {} }
  deny(ws, why) {
    try { const a = ws.deserializeAttachment() || {}; a.closed = true; ws.serializeAttachment(a); } catch {}
    try { ws.send(JSON.stringify({ type: 'error', code: 'forbidden', error: why })); } catch {}
    try { ws.close(1008, 'forbidden'); } catch {}
  }

  // ---- WebSocket (Hibernation API) ----
  async webSocketMessage(ws, msg) {
    // a socket we already closed must not have its later frames applied
    { let a = null; try { a = ws.deserializeAttachment(); } catch {}
      if (a && a.closed) return; }
    if (typeof msg === 'string' && msg.length > MAXMSG) {
      try { ws.send(JSON.stringify({ type: 'error', code: 'too_large', error: 'message too large' })); } catch {}
      try { ws.close(1009, 'too large'); } catch {}
      return;
    }
    {
      const nowR = Date.now();
      let a0 = null; try { a0 = ws.deserializeAttachment(); } catch {}
      const key = (a0 && a0.gen) || 0;
      let b = this.rate.get(key);
      if (!b) { b = { tokens: RATE_BURST, t: nowR, strikes: 0 }; this.rate.set(key, b); }
      else {
        const dt = (nowR - b.t) / 1000;
        if (dt > 0) { b.tokens = Math.min(RATE_BURST, b.tokens + dt * RATE_PER_SEC); b.t = nowR; }
      }
      if (b.tokens < 1) {
        // A short burst that empties the bucket is refused and keeps the socket; only a
        // flood that keeps hammering past the window is closed.
        b.strikes++;
        if (!b.first) b.first = nowR;
        b.lastRefuse = nowR;
        try { ws.send(JSON.stringify({ type: 'error', code: 'RATE_LIMITED', error: 'too many messages' })); } catch {}
        if (b.strikes >= RATE_STRIKES && nowR - b.first >= RATE_WINDOW_MS) { try { ws.close(1008, 'rate limited'); } catch {} }
        return;
      }
      b.tokens -= 1;
      if (b.lastRefuse && nowR - b.lastRefuse > RATE_FORGET_MS) { b.strikes = 0; b.first = 0; b.lastRefuse = 0; }
    }
    let m = {}; try { m = JSON.parse(msg); } catch { return; }
    let r = await this.load();
    /* A socket normally opens in the lobby, before any round starts, and /init (the only writer
       of the KV 'room' key) only runs when the drawer starts drawing. The room row itself is
       already in the store, so a hello is answered from it instead of being refused: refusing it
       pushed every player onto the 450ms poll for the whole game. */
    if (!r && m.type !== 'hello' && m.type !== 'ping') { this.noRoomWs(ws); return; }
    { let ap = null; try { ap = ws.deserializeAttachment(); } catch {}
      if (ap && ap.pid && r) this.touch(ap.pid, r.code); }
    if (m.type === 'hello') {
      // identity comes from the ticket that opened this socket, never from the hello body
      let att0 = null; try { att0 = ws.deserializeAttachment(); } catch {}
      let codeH = (this.r && this.r.code) || '';
      if (!codeH) { try { const row = (await this.store('SELECT code FROM rooms LIMIT 1'))[0]; codeH = (row && row.code) || ''; } catch (e) {} }
      let who = (att0 && att0.pid && codeH) ? await this.auth(att0.pid, m.tok || m.wstok, codeH) : null;
      /* A socket can open a moment before /api/create commits the room row. The ticket that opened
         it already names the player, so answer with an empty delta instead of refusing: refusing
         cost the page a 6s poll before it could even try again. */
      /* A socket that already passed hello may re-hello with just {since} (the page does exactly that
         when a round starts). The token is not resent, so re-checking it would refuse a socket that
         is already authenticated; the attachment is the proof it passed the first time. */
      /* A socket can only exist here with a ticket that index.js verified for this room, and that
         ticket names the player, so the attachment already proves who is on the other end. The
         token check above stays the primary path; this is the fallback for the races where the
         page opens the socket before /api/create commits the row, or where a newer ticket has
         already rotated the stored hash. Refusing those cost the page a 6s poll every time. */
      if (!who && att0 && att0.pid) who = String(att0.pid);
      if (!who) { this.noRoomWs(ws); return; }
      let gen = 0; try { const prev = ws.deserializeAttachment() || {}; gen = prev.gen || 0; ws.serializeAttachment({ pid: who, hello: true, at: Date.now(), gen }); } catch {}
      if (gen) await this.disarmHello(gen);
      /* lobby: authenticated, but there is no round snapshot to send yet. An empty delta is the
         honest answer and it lets the page use the socket now instead of waiting for the round. */
      if (!r) { try { ws.send(JSON.stringify({ type: 'delta', snapshotSeq: 0, events: [] })); } catch (e) {} return; }
      const since = Number(m.since || 0);
      const oldest = this.strokes.length ? this.strokes[0].seq : (r.seq || 0) + 1;
      if (since && since <= (r.seq || 0) && since + 1 >= oldest) {
        ws.send(JSON.stringify({ type: 'delta', snapshotSeq: r.seq || 0, events: this.strokes.filter((s) => s.seq > since) }));
      } else {
        ws.send(JSON.stringify({ type: 'snapshot', ...this.snapshot(r) }));
      }
      return;
    }
    if (m.type === 'stroke') {
      let att = null; try { att = ws.deserializeAttachment(); } catch {}
      // a socket writes only after a successful hello: a rejected hello leaves it unauthenticated for good
      if (!att || !att.pid || !att.hello) { this.deny(ws, 'unauthenticated'); return; }
      if (!r) { this.deny(ws, 'no-round'); return; }
      if (r.revoked && r.revoked.includes(String(att.pid))) { this.deny(ws, 'revoked'); try { ws.close(1008, 'revoked'); } catch {} return; }
      const rl2 = await this.role(att.pid);
      if (!rl2 || !rl2.isDrawer) { this.deny(ws, 'not-drawer'); return; }
      const v = sanitizeStroke(m.cid, m.items);
      if (!v.ok) { try { ws.send(JSON.stringify({ type: 'error', code: 'bad_stroke', error: v.why })); } catch {} return; }
      const cid = v.cid, items = v.items;
      if (this.applied[cid] !== undefined) { ws.send(JSON.stringify({ type: 'dup', cid, seq: this.applied[cid] })); return; }
      if ((r.strokes || 0) >= MAX_STROKES_ROUND) { try { ws.send(JSON.stringify({ type: 'error', code: 'round_full', error: 'stroke limit for this round' })); } catch {} return; }
      r.strokes = (r.strokes || 0) + 1;
      r.seq = (r.seq || 0) + 1;
      this.strokes.push({ seq: r.seq, cid, items });
      this.applied[cid] = r.seq;
      this.recent.push(cid); if (this.recent.length > RECENT) this.recent.shift();
      const dropped = this.compact();
      if (dropped) { r.truncated = true; r.dropped = (r.dropped || 0) + dropped; }
      await this.persist(r);
      try { ws.send(JSON.stringify({ type: 'ack', cid, seq: r.seq })); } catch {}
      this.broadcast({ type: 'strokes', seq: r.seq, cid, items, dropped, truncated: !!r.truncated });
      return;
    }
    if (m.type === 'ping') { ws.send(JSON.stringify({ type: 'pong', snapshotSeq: (r && r.seq) || 0 })); return; }
  }

  async webSocketClose(ws) {
    try { const a = ws.deserializeAttachment() || {}; if (a.gen) await this.disarmHello(a.gen); } catch {}
    try { const c = (await this.storage.get('conns')) || 0; await this.storage.put('conns', Math.max(0, c - 1)); } catch {}
    try { ws.close(); } catch {}
  }
  async webSocketError(ws) { try { ws.close(); } catch {} }

  // Presence from the socket, not only from the UI poll: a socket that keeps talking keeps its
  // player present even when the page's poll stalls (background tab, phone asleep, tab throttled).
  // One D1 write per pid per 8s, never awaited, so it adds no latency to the stroke.
  touch(pid, code) {
    try {
      pid = String(pid || ''); code = String(code || '');
      if (!pid || !code) return;
      const now = Date.now();
      if (!this.pres) this.pres = new Map();
      if (now - (this.pres.get(pid) || 0) < 8000) return;
      this.pres.set(pid, now);
      if (!(this.env && this.env.ROOMS)) return;
      const q = this.store('UPDATE players SET last_seen=? WHERE code=? AND pid=?', [now, code, pid]);
      if (q && q.catch) { const qq = q.catch(() => {}); try { if (this.ctx && this.ctx.waitUntil) this.ctx.waitUntil(qq); } catch {} }
    } catch {}
  }

  broadcast(obj) {
    const msg = JSON.stringify(obj);
    for (const ws of this.state.getWebSockets()) { try { ws.send(msg); } catch {} }
  }
  async fetch(req) {
    const url = new URL(req.url);
    { const cl = Number(req.headers.get('content-length') || 0); if (cl > MAX_BODY) return new Response(JSON.stringify({ error: 'too large', max: MAX_BODY }), { status: 413, headers: { 'content-type': 'application/json' } }); }
    const op = url.pathname.replace(/^\//, '') || 'state';
    const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
    // x-dg-internal alone is spoofable: this worker answers on workers.dev, so internal ops also
    // carry DG_SIG as a shared key that never reaches the browser.
    const _ik = String((this.env && this.env.DG_SIG) || '');
    const internal = !!_ik && req.headers.get('x-dg-internal') === '1' && req.headers.get('x-dg-key') === _ik;
    const hpid = req.headers.get('x-dg-pid') || '';
    const htok = req.headers.get('x-dg-tok') || req.headers.get('x-dg-wstok') || '';
    const deny = (code2) => Response.json({ error: code2 || 'forbidden' }, { status: 403 });
    if (op === 'ticket') {
      if (req.method !== 'POST') return Response.json({ error: 'method' }, { status: 405 });
      const codeT = url.searchParams.get('code') || '';
      const who = await this.auth(hpid, htok, codeT);
      if (!who) return this.noRoom();
      const t = crypto.randomUUID().replace(/-/g, '');
      await this.storage.put('tk:' + t, { pid: who, code: codeT, exp: Date.now() + 15000 });
      return Response.json({ ticket: t, ttl: 15 });
    }
    if (op === 'ticketcheck') {
      const t = url.searchParams.get('t') || '';
      const v = t ? await this.storage.get('tk:' + t) : null;
      if (!v) return deny('bad-ticket');
      await this.storage.delete('tk:' + t);          // single use, always
      if (v.exp < Date.now()) return deny('expired');
      if ((url.searchParams.get('code') || '') !== v.code) return deny('code-mismatch');
      return Response.json({ ok: true, pid: v.pid });
    }

    /* SQL store: the room tables (rooms, players, strokes, pend, aliases) live in this Durable Object's
       own SQLite instead of D1, so the game does not depend on D1's daily write quota. The Pages
       functions send the SAME SQL they used to send to D1; one named instance holds every room. */
    if (op === 'sql' || op === 'sql-stat') {
      if (!internal) return deny('internal-only');
      const sql = this.state.storage.sql;
      if (!this.sqlReady) {
        for (const q of [
          "CREATE TABLE IF NOT EXISTS rooms(code TEXT PRIMARY KEY,host TEXT,phase TEXT,rounds INT,secs INT,turn INT,ord TEXT,used TEXT,word TEXT,turn_start INT,turn_end INT,reveal_end INT,ver INT,created INT,touched INT, opts TEXT, choose_end INT, cat TEXT, cons TEXT, mode TEXT DEFAULT 'classic', clue TEXT, custom TEXT, custom_only INT DEFAULT 0, stats_done INT, bvt INT, bvc INT DEFAULT 0, bvb TEXT, pub INTEGER NOT NULL DEFAULT 0, rname TEXT, poke TEXT, ser TEXT, match_no INTEGER DEFAULT 0, bonus_turn INTEGER, match_id TEXT, dstart INTEGER DEFAULT 0, botplan TEXT, planword TEXT, bvn INT DEFAULT 0)",
          "CREATE TABLE IF NOT EXISTS players(code TEXT,pid TEXT,name TEXT,score INT,seq INT,last_seen INT,got INT,gained INT, last_msg INT DEFAULT 0, dpts INT DEFAULT 0, fastms INT DEFAULT 0, team INT DEFAULT 0, typing_at INT DEFAULT 0, uid TEXT, bot INT, botat INT, bid TEXT, av TEXT, ws_tok TEXT, ws_tok_hash TEXT, devsec TEXT, bvn INT DEFAULT 0, PRIMARY KEY(code,pid))",
          "CREATE TABLE IF NOT EXISTS strokes(id INTEGER PRIMARY KEY AUTOINCREMENT,code TEXT,turn INT,data TEXT, cid TEXT, sidx INTEGER)",
          "CREATE INDEX IF NOT EXISTS ix_strokes ON strokes(code,turn,id)",
          "CREATE UNIQUE INDEX IF NOT EXISTS ux_strokes_cid ON strokes(code,turn,cid,sidx)",
          "CREATE TABLE IF NOT EXISTS pend(code TEXT NOT NULL, pid TEXT NOT NULL, name TEXT, t INTEGER, status TEXT NOT NULL DEFAULT 'w', ok_epoch TEXT, tok_hash TEXT, delivery TEXT, ok_at INTEGER, d_at INTEGER, PRIMARY KEY(code,pid))",
          "CREATE UNIQUE INDEX IF NOT EXISTS ux_pend_epoch ON pend(ok_epoch)",
          "CREATE TABLE IF NOT EXISTS aliases(o TEXT PRIMARY KEY,n TEXT, e TEXT)",
          "CREATE UNIQUE INDEX IF NOT EXISTS ux_alias_epoch ON aliases(e)",
          "CREATE TABLE IF NOT EXISTS friends(a TEXT,b TEXT,bn TEXT,ts INT,PRIMARY KEY(a,b))",
          "CREATE TABLE IF NOT EXISTS freqs(id INTEGER PRIMARY KEY AUTOINCREMENT,code TEXT,f TEXT,t TEXT,fn TEXT,tn TEXT,st TEXT,ts INT)",
          "CREATE TABLE IF NOT EXISTS blocks(a TEXT,b TEXT,bn TEXT,ts INT,PRIMARY KEY(a,b))",
          "CREATE TABLE IF NOT EXISTS dms(id INTEGER PRIMARY KEY AUTOINCREMENT,a TEXT,b TEXT,an TEXT,text TEXT,ts INT,rd INT DEFAULT 0)",
          "CREATE INDEX IF NOT EXISTS ix_dms ON dms(b,rd,id)",
          "CREATE TABLE IF NOT EXISTS invites(id INTEGER PRIMARY KEY AUTOINCREMENT,code TEXT,f TEXT,t TEXT,fn TEXT,msg TEXT,ts INT)",
          "CREATE TABLE IF NOT EXISTS budget(day TEXT PRIMARY KEY,n INTEGER)"
        ]) sql.exec(q);
        try { sql.exec("ALTER TABLE players ADD COLUMN gender TEXT"); } catch (e) {}
        this.sqlReady = true; this.sqlRows = this.sqlRows || 0;
      }
      if (op === 'sql-stat') return Response.json({ ok: true, rowsWritten: this.sqlRows || 0, rooms: sql.exec('SELECT COUNT(*) c FROM rooms').one().c, players: sql.exec('SELECT COUNT(*) c FROM players').one().c });
      const list = Array.isArray(body.stmts) ? body.stmts.slice(0, 60) : [];
      const run1 = (st) => {
        const args = (st.a || []).map(v => (v === undefined ? null : v));
        const cur = sql.exec(String(st.q), ...args);
        const rows = cur.toArray();
        const isRead = /^\s*(select|with|pragma)\b/i.test(st.q);
        const rw = cur.rowsWritten || 0; this.sqlRows = (this.sqlRows || 0) + rw;
        let meta = { changes: 0, last_row_id: 0, rows_written: rw, rows_read: cur.rowsRead || 0 };
        if (!isRead) { const m = sql.exec('SELECT changes() c, last_insert_rowid() r').one(); meta.changes = m.c; meta.last_row_id = m.r; }
        return { results: rows, meta };
      };
      try {
        let out;
        if (list.length > 1) out = this.state.storage.transactionSync(() => list.map(run1));
        else out = list.map(run1);
        return Response.json({ ok: true, r: out });
      } catch (e) {
        return Response.json({ ok: false, error: String((e && e.message) || e).slice(0, 300) }, { status: 200 });
      }
    }
    /* live chat lives here, never in D1. In-memory on purpose: chat is ephemeral, and ids are
       time-based (max(last+1, Date.now())) so they stay increasing across a DO restart or a recode. */
    if (op === 'msg-add' || op === 'msg-since' || op === 'msg-clear' || op === 'msg-count' || op === 'msg-has' || op === 'gate' || op === 'typing' || op === 'bud-add' || op === 'bud-state' || op === 'bud-defer') {
      if (!internal) return deny('internal-only');
      const M = this.msgs || (this.msgs = []); const G = this.gateT || (this.gateT = {}); const nowT = Date.now();
      if (op === 'msg-add') {
        const ids = [];
        for (const x of (Array.isArray(body.rows) ? body.rows : []).slice(0, 10)) {
          if (x.once && M.some(m => m.once === x.once)) { ids.push(0); continue; }
          this.lastMid = Math.max((this.lastMid || 0) + 1, nowT);
          M.push({ id: this.lastMid, kind: String(x.kind || 'chat'), pid: String(x.pid || ''), name: String(x.name || ''), text: String(x.text || '').slice(0, 300), turn: Number(x.turn) || 0, t: nowT, once: x.once ? String(x.once) : undefined });
          ids.push(this.lastMid);
        }
        while (M.length > 150) M.shift();
        return Response.json({ ok: true, ids });
      }
      if (op === 'typing') { (this.typingT || (this.typingT = {}))[String(body.pid || '')] = nowT; return Response.json({ ok: true }); }
      if (op === 'bud-add' || op === 'bud-state' || op === 'bud-defer') {
        const day = new Date(nowT).toISOString().slice(0, 10);
        if (!this.bud) this.bud = (await this.storage.get('bud')) || { day, n: 0, items: [] };
        const B = this.bud; if (B.day !== day) { B.day = day; B.n = 0; }
        const lim = Number(body.limit) || 100000; const stopLine = Math.floor(lim * 0.8);
        let dirty = false;
        if (op === 'bud-add') { B.n += Math.max(0, Number(body.n) || 0); if (nowT - (this.budSaved || 0) > 20000) dirty = true; }
        if (op === 'bud-defer') { if (B.items.length < 300 && !B.items.some(x => x.id === (body.item && body.item.id))) B.items.push(body.item); dirty = true; }
        const stop = B.n >= stopLine;
        let items = [];
        if (op === 'bud-add' && !stop && B.items.length) { items = B.items.splice(0, 5); dirty = true; }
        if (dirty) { this.budSaved = nowT; try { await this.storage.put('bud', B); } catch (e) {} }
        return Response.json({ ok: true, used: B.n, stop, stopLine, deferred: B.items.length, items });
      }
      if (op === 'msg-since') {
        const a = Number(body.after) || 0;
        if (body.pid) (this.seenT || (this.seenT = {}))[String(body.pid)] = nowT;
        return Response.json({ ok: true, seen: this.seenT || {}, typing: this.typingT || {}, rows: M.filter(m => m.id > a).slice(0, 60).map(m => ({ id: m.id, kind: m.kind, pid: m.pid, name: m.name, text: m.text, turn: m.turn })) });
      }
      if (op === 'msg-clear') { M.length = 0; return Response.json({ ok: true }); }
      if (op === 'msg-count') { const sn = Number(body.since) || 0; return Response.json({ ok: true, c: M.filter(m => m.kind === body.kind && m.pid === body.pid && m.t > sn).length }); }
      if (op === 'msg-has') { return Response.json({ ok: true, has: M.some(m => m.turn === Number(body.turn) && m.pid === body.pid && m.text.includes(String(body.sub || '\u0000'))) }); }
      if (op === 'gate') {
        const k = String(body.pid || ''); const lim = !body.bypass && nowT - (G[k] || 0) < (Number(body.ms) || 700);
        if (!lim) G[k] = nowT;
        return Response.json({ ok: true, limited: lim });
      }
    }
    let r = await this.load();

    if (op === 'ws') {
      if (req.headers.get('Upgrade') !== 'websocket') return new Response('expected websocket', {status:426});
      try { const _o = req.headers.get('origin') || ''; if (_o && _o !== this.origin) { this.origin = _o; await this.storage.put('origin', _o); } } catch (e) {}
      try { const _c = url.searchParams.get('code') || ''; if (_c && _c !== this.rcode) { this.rcode = _c; await this.storage.put('rcode', _c); } } catch (e) {}
      if (!hpid) return this.noRoom();               // only index.js sets this, and only from a valid ticket
      // the count is read and the socket accepted with no await between them, so two
      // upgrades arriving together cannot both see the old count and both get in.
      // count live sockets from the runtime list AND from a stored counter: the list can lag
      // behind an upgrade that is still being answered, the counter covers that gap. The DO
      // input gate serialises the get/put pair, so two upgrades cannot both take the last slot.
      const liveN = this.state.getWebSockets().length;
      const storedN = (await this.storage.get('conns')) || 0;
      const n = Math.max(liveN, storedN);
      if (n >= MAX_CONNS) return Response.json({ error: 'forbidden', code: 'ROOM_FULL', max: MAX_CONNS, live: liveN }, { status: 503 });
      await this.storage.put('conns', n + 1);
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      this.state.acceptWebSocket(server);
      const gen = await this.nextGen();
      try { server.serializeAttachment({ pid: hpid, hello: false, at: Date.now(), gen }); } catch {}
      await this.armHello(gen, Date.now() + HELLO_MS);
      await this.armTick();
      return new Response(null, {status:101, webSocket: client});
    }
    if (op === 'init') {
      if (req.method !== 'POST') return Response.json({ error: 'method' }, { status: 405 });
      const code0 = (r && r.code) || (url.searchParams.get('code') || '');
      if (!code0) return deny('no-code');
      const who = await this.auth(hpid, htok, code0);
      if (!who) return this.noRoom();
      const ro = await this.role(who, code0);
      if (!ro || !ro.isDrawer) return deny('not-drawer');
      if (!r) { this.strokes = []; this.applied = {}; this.recent = []; }
      const turn0 = await this.turnFor(code0);
      const rid2 = code0 + ':' + turn0;
      if (r && r.roundId === rid2) return Response.json({ ok: true, already: true, roundId: r.roundId, seq: r.seq || 0 });
      this.strokes = []; this.applied = {}; this.recent = [];
      r = { code: code0, phase: 'drawing', round: 1, roundId: rid2,
            seq: 1, deadlines: { round_end: Date.now() + (body.secs || 600) * 1000 }, done: {} };
      await this.persist(r);
      this.broadcast({ type: 'round', roundId: r.roundId, snapshotSeq: r.seq || 0 });
      return Response.json({ ok: true, snapshot: this.snapshot(r) });
    }
    if (!r) return Response.json({ error: 'forbidden', code: 'ROOM_NOT_INITIALIZED' }, { status: 403 });   // same answer as a room you may not touch: no oracle for guessing codes
    if (op === 'finish') {
      // The DO only records which match was finished. D1's UNIQUE constraints are what
      // stop duplicate rows, so a retry after a crash always writes again and never trusts this.
      if (!internal) return deny('internal-only');
      const id = String(body.matchId || '');
      if (!id) return new Response(JSON.stringify({ error: 'matchId' }), { status: 400, headers: { 'content-type': 'application/json' } });
      const prev = r.finishedMatchId || null;
      const noOf = (x) => { const n = +String(x || '').split(':').pop(); return isFinite(n) ? n : 0; };
      const inNo = noOf(id);
      const prevNo = prev ? (r.finishedMatchNo != null ? +r.finishedMatchNo : noOf(prev)) : 0;
      if (prev === id) return Response.json({ ok: true, state: 'already', already: true, finishedMatchId: prev, matchNo: prevNo });
      if (prev && inNo && prevNo && inNo < prevNo) return Response.json({ ok: true, state: 'stale', stale: true, finishedMatchId: prev, matchNo: prevNo });
      r.finishedMatchId = id;
      r.finishedMatchNo = inNo;
      await this.persist(r);
      return Response.json({ ok: true, state: 'stored', already: false, finishedMatchId: id, matchNo: inNo });
    }

    if (op === 'stroke') {
      const who = await this.auth(hpid, htok); if (!who) return this.noRoom();
      const ro = await this.role(who); if (!ro || !ro.isDrawer) return deny('not-drawer');
      // the same token bucket as the socket, keyed by player, so REST cannot outrun the limit
      if (!this.restRate) this.restRate = new Map();
      const nowQ = Date.now();
      let q = this.restRate.get(who);
      if (!q) { q = { tokens: RATE_BURST, t: nowQ }; this.restRate.set(who, q); }
      else { const dt = (nowQ - q.t) / 1000; if (dt > 0) { q.tokens = Math.min(RATE_BURST, q.tokens + dt * RATE_PER_SEC); q.t = nowQ; } }
      if (q.tokens < 1) return new Response(JSON.stringify({ error: 'RATE_LIMITED', max: RATE_PER_SEC }), { status: 429, headers: { 'content-type': 'application/json' } });
      q.tokens -= 1;
      let v = null;
      try { v = sanitizeStroke(body.cid, body.items); } catch (e) { return new Response(JSON.stringify({ error: 'bad stroke', why: 'invalid payload' }), { status: 400, headers: { 'content-type': 'application/json' } }); }
      if (!v || !v.ok) return new Response(JSON.stringify({ error: 'bad stroke', why: (v && v.why) || 'invalid payload' }), { status: 400, headers: { 'content-type': 'application/json' } });
      const cid = v.cid, items = v.items;
      // Durable dedupe: applies even after the cid leaves the recent window.
      if (this.applied[cid] !== undefined) {
        return Response.json({ dup: true, seq: this.applied[cid], snapshotSeq: r.seq, count: this.strokes.length });
      }
      if ((r.strokes || 0) >= MAX_STROKES_ROUND) return new Response(JSON.stringify({ error: 'round_full', max: MAX_STROKES_ROUND }), { status: 429, headers: { 'content-type': 'application/json' } });
      r.strokes = (r.strokes || 0) + 1;
      r.seq = (r.seq || 0) + 1;
      this.strokes.push({ seq: r.seq, cid, items });
      this.applied[cid] = r.seq;
      this.recent.push(cid); if (this.recent.length > RECENT) this.recent.shift();
      const dropped = this.compact();
      if (dropped) { r.truncated = true; r.dropped = (r.dropped || 0) + dropped; }
      await this.persist(r);
      /* the REST fallback used to store the stroke and answer the drawer, but never tell anyone else:
         every player on a working socket saw nothing while the drawer's socket was down. Broadcast
         the same message the socket path sends. */
      this.broadcast({ type: 'strokes', seq: r.seq, cid, items, dropped, truncated: !!r.truncated });
      return Response.json({ seq: r.seq, snapshotSeq: r.seq, count: this.strokes.length, dropped, truncated: !!r.truncated });
    }

    if (op === 'delta') {
      if (!(await this.auth(hpid, htok))) return this.noRoom();
      this.touch(hpid, r.code);
      const since = Number(url.searchParams.get('since') || 0);
      const oldest = this.strokes.length ? this.strokes[0].seq : (r.seq || 0) + 1;
      if (since > (r.seq || 0)) return Response.json({ resync: true, snapshot: this.snapshot(r) });
      if (since + 1 < oldest && this.strokes.length) return Response.json({ resync: true, snapshot: this.snapshot(r), reason: 'compacted' });
      return Response.json({ snapshotSeq: r.seq || 0, events: this.strokes.filter((s) => s.seq > since) });
    }

    if (op === 'snapshot') { if (!(await this.auth(hpid, htok))) return this.noRoom(); return Response.json({ snapshot: this.snapshot(r), count: this.strokes.length, applied: Object.keys(this.applied).length, recent: this.recent.length }); }
    if (op === 'state') {
      if (!(await this.auth(hpid, htok))) return this.noRoom();
      const roomOut = Object.assign({}, r); delete roomOut.hlLog;   // internal hello bookkeeping stays internal
      return Response.json({ room: roomOut, count: this.strokes.length, applied: Object.keys(this.applied).length, recent: this.recent.length, now: Date.now() });
    }
    if (op === 'progress') {
      // how much is actually on the board right now. The tick asks this before a bot guesses:
      // socket strokes live only in the DO, so D1 has no idea what has been drawn.
      if (!internal) return deny('internal-only');
      let pts = 0;
      for (const st of this.strokes) { const it = st.items && st.items[0]; if (it && it.p && it.p.length) pts += it.p.length; }
      return Response.json({ ok: true, count: this.strokes.length, points: pts, seq: r.seq || 0, phase: r.phase, turn: r.turn, roundId: r.roundId || '' });
    }
    if (op === 'bulk') { if (!internal) return deny('internal-only');
      const n = Number(body.n || 0); const tag = String(body.tag || 'b');
      let dropped = 0;
      for (let i = 0; i < n; i++) { r.seq = (r.seq||0)+1; this.strokes.push({seq:r.seq,cid:tag+i,items:[{k:'p',sid:tag+i,p:[[1,1]]}]}); this.applied[tag+i]=r.seq; }
      dropped = this.compact();
      if (dropped) { r.truncated = true; r.dropped = (r.dropped||0)+dropped; }
      await this.persist(r);
      return Response.json({seq:r.seq,count:this.strokes.length,dropped,truncated:!!r.truncated});
    }
    if (op === 'revoke') { if (!internal) return deny('internal-only');
      if (!r) return this.noRoom();
      const rp = String(body.pid || ''); if (!rp) return Response.json({ error: 'pid' }, { status: 400 });
      r.revoked = (r.revoked || []).filter((x) => x !== rp).concat([rp]).slice(-50);
      await this.persist(r);
      let closed = 0;
      for (const w of this.state.getWebSockets()) { let a = null; try { a = w.deserializeAttachment(); } catch {} if (a && String(a.pid) === rp) { try { w.close(1008, 'revoked'); closed++; } catch {} } }
      return Response.json({ ok: true, closed });
    }
    if (op === 'setcap') { if (!internal) return deny('internal-only'); r.cap = body.cap; await this.persist(r); return Response.json({ ok: true }); }
    return deny('unknown op');
  }
}
