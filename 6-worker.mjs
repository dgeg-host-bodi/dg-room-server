export { RoomDO } from './room.mjs';

// Only our own pages may talk to the room worker. The Origin header is a second,
// independent check: a forged Origin is not an identity, and a valid ticket is
// not proof the request came from our page.
const ALLOW = /^(https:\/\/([a-z0-9-]+\.)?draw-guess-eg\.pages\.dev|https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/i;
const okOrigin = (o) => ALLOW.test(o || '');
// x-dg-tok is what the page sends today (x-dg-wstok is the older name, kept so a cached
// page still preflights). Without x-dg-tok here the browser preflight fails and every
// direct DO call (ticket/delta/stroke/init) dies in .catch - the poll path never advances.
const CORS_H = 'content-type,x-dg-pid,x-dg-tok,x-dg-wstok';

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const code = url.searchParams.get('code') || 'testroom';
    const origin = req.headers.get('Origin') || '';
    const allowed = okOrigin(origin);
    const cors = allowed
      ? { 'access-control-allow-origin': origin, 'access-control-allow-headers': CORS_H, 'access-control-allow-methods': 'GET,POST,OPTIONS', 'access-control-max-age': '86400', vary: 'Origin' }
      : { vary: 'Origin' };
    const json = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: { 'content-type': 'application/json', ...cors } });

    if (req.method === 'OPTIONS') return allowed ? new Response(null, { status: 204, headers: cors }) : json({ error: 'forbidden' }, 403);
    if (origin && !allowed) return json({ error: 'forbidden' }, 403);

    let path = url.pathname;
    if (path === '/' || path === '') return json({ error: 'not found' }, 404);
    const stub = env.ROOMS.get(env.ROOMS.idFromName(code));

    if (path === '/ws') {
      // the gate: no ticket, no 101. The ticket is short lived, single use and
      // bound to the player, so the socket is never opened unauthenticated.
      const ticket = url.searchParams.get('ticket') || '';
      if (!ticket) return json({ error: 'ticket required' }, 403);
      const chk = await stub.fetch('https://do/ticketcheck?t=' + encodeURIComponent(ticket) + '&code=' + encodeURIComponent(code));
      if (!chk.ok) return json({ error: 'forbidden' }, 403);
      const j = await chk.json().catch(() => ({}));
      if (!j || !j.pid) return json({ error: 'forbidden' }, 403);
      const fwd = new Request(req.url, req);
      fwd.headers.set('x-dg-pid', j.pid);   // set from the ticket, never from the client
      return stub.fetch('https://do/ws' + url.search, fwd);
    }

    path = path.replace(/^\/do/, '');
    if (!path) return json({ error: 'not found' }, 404);
    const fwd = new Request(req.url, req);
    fwd.headers.delete('x-dg-internal');
    const r = await stub.fetch('https://do' + path + url.search, fwd);
    const h = new Headers(r.headers);
    for (const [k, v] of Object.entries(cors)) h.set(k, v);
    return new Response(r.body, { status: r.status, headers: h });
  },
};
