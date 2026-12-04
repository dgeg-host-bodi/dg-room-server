// The production D1 schema, dumped from the live database (draw-guess-db), plus the columns the
// room object adds at runtime. Every store here starts from this, so a statement lands in either
// store and still finds its table and columns.
export const DDL = [
  `CREATE TABLE IF NOT EXISTS aliases(o TEXT PRIMARY KEY,n TEXT)`,
  `CREATE TABLE IF NOT EXISTS authtok(tok TEXT PRIMARY KEY, uid TEXT, t INTEGER)`,
  `CREATE TABLE IF NOT EXISTS devices(bid TEXT PRIMARY KEY,first INT,last INT)`,
  `CREATE TABLE IF NOT EXISTS do_sync(code TEXT NOT NULL, match_id TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', attempts INTEGER DEFAULT 0, last_attempt INTEGER, last_error TEXT, claim_at INTEGER, claim_tok TEXT, delivered_at INTEGER, PRIMARY KEY(code,match_id))`,
  `CREATE TABLE IF NOT EXISTS freqs(id INTEGER PRIMARY KEY AUTOINCREMENT,code TEXT,f TEXT,t TEXT,fn TEXT,tn TEXT,st TEXT,ts INT)`,
  `CREATE TABLE IF NOT EXISTS friends(a TEXT,b TEXT,ts INT,PRIMARY KEY(a,b))`,
  `CREATE TABLE IF NOT EXISTS matches(code TEXT NOT NULL, match_id TEXT NOT NULL, match_no INTEGER NOT NULL, ended_at INTEGER NOT NULL, players INTEGER, rounds INTEGER, PRIMARY KEY(code,match_id))`,
  `CREATE TABLE IF NOT EXISTS msgs(id INTEGER PRIMARY KEY AUTOINCREMENT,code TEXT,kind TEXT,pid TEXT,name TEXT,text TEXT,turn INT,t INT)`,
  `CREATE INDEX IF NOT EXISTS ix_msgs ON msgs(code,id)`,
  `CREATE TABLE IF NOT EXISTS pend(code TEXT NOT NULL, pid TEXT NOT NULL, name TEXT, t INTEGER, status TEXT NOT NULL DEFAULT 'w', PRIMARY KEY(code,pid))`,
  `CREATE TABLE IF NOT EXISTS players(code TEXT,pid TEXT,name TEXT,score INT,seq INT,last_seen INT,got INT,gained INT, last_msg INT DEFAULT 0, dpts INT DEFAULT 0, fastms INT DEFAULT 0, team INT DEFAULT 0, typing_at INT DEFAULT 0, uid TEXT, bot INT, botat INT, bid TEXT, av TEXT, devsec TEXT,PRIMARY KEY(code,pid))`,
  `CREATE TABLE IF NOT EXISTS profiles(bid TEXT PRIMARY KEY,name,photo,age,city,bio,gender,updated INT)`,
  `CREATE TABLE IF NOT EXISTS results(code TEXT NOT NULL, match_id TEXT NOT NULL, pid TEXT NOT NULL, name TEXT, uid TEXT, score INTEGER NOT NULL, gained INTEGER, won INTEGER, PRIMARY KEY(code,match_id,pid))`,
  `CREATE TABLE IF NOT EXISTS rl(k TEXT PRIMARY KEY,n INT,t INT)`,
  `CREATE TABLE IF NOT EXISTS rooms(code TEXT PRIMARY KEY,host TEXT,phase TEXT,rounds INT,secs INT,turn INT,ord TEXT,used TEXT,word TEXT,turn_start INT,turn_end INT,reveal_end INT,ver INT,created INT,touched INT, opts TEXT, choose_end INT, cat TEXT, cons TEXT, mode TEXT DEFAULT 'classic', clue TEXT, custom TEXT, custom_only INT DEFAULT 0, stats_done INT, bvt INT, bvc INT DEFAULT 0, bvb TEXT, pub INTEGER NOT NULL DEFAULT 0, rname TEXT, poke TEXT, ser TEXT, match_no INTEGER DEFAULT 0, match_id TEXT, dstart INTEGER DEFAULT 0, botplan TEXT, planword TEXT)`,
  `CREATE TABLE IF NOT EXISTS rtc(id INTEGER PRIMARY KEY AUTOINCREMENT,code TEXT,f TEXT,t TEXT,k TEXT,d TEXT,ts INT)`,
  `CREATE TABLE IF NOT EXISTS sessions(tok TEXT PRIMARY KEY,uid TEXT,created INT)`,
  `CREATE TABLE IF NOT EXISTS stats(k TEXT PRIMARY KEY,v INT)`,
  `CREATE TABLE IF NOT EXISTS strokes(id INTEGER PRIMARY KEY AUTOINCREMENT,code TEXT,turn INT,data TEXT, cid TEXT, sidx INTEGER)`,
  `CREATE INDEX IF NOT EXISTS ix_strokes ON strokes(code,turn,id)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS ux_strokes_cid ON strokes(code,turn,cid,sidx)`,
  `CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,provider TEXT,sub TEXT,name TEXT,avatar TEXT,games INT,wins INT,points INT,best INT,created INT, wpoints INT DEFAULT 0, wk TEXT, streak INTEGER DEFAULT 0)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS ix_users ON users(provider,sub)`,
  // tables the room object owns and keeps only in its own store
  `CREATE TABLE IF NOT EXISTS blocks(a TEXT,b TEXT,bn TEXT,ts INT,PRIMARY KEY(a,b))`,
  `CREATE TABLE IF NOT EXISTS dms(id INTEGER PRIMARY KEY AUTOINCREMENT,a TEXT,b TEXT,an TEXT,text TEXT,ts INT,rd INT DEFAULT 0)`,
  `CREATE INDEX IF NOT EXISTS ix_dms ON dms(b,rd,id)`,
  `CREATE TABLE IF NOT EXISTS invites(id INTEGER PRIMARY KEY AUTOINCREMENT,code TEXT,f TEXT,t TEXT,fn TEXT,msg TEXT,ts INT)`,
  `CREATE TABLE IF NOT EXISTS budget(day TEXT PRIMARY KEY,n INTEGER)`,
];

// columns added after the first release; a fresh store needs them too
export const ALTERS = [
  `ALTER TABLE players ADD COLUMN ws_tok TEXT`,
  `ALTER TABLE players ADD COLUMN ws_tok_hash TEXT`,
  `ALTER TABLE players ADD COLUMN bvn INT DEFAULT 0`,
  `ALTER TABLE players ADD COLUMN blvl TEXT`,
  `ALTER TABLE players ADD COLUMN gender TEXT`,
  `ALTER TABLE rooms ADD COLUMN bvn INT DEFAULT 0`,
  `ALTER TABLE pend ADD COLUMN ok_epoch TEXT`,
  `ALTER TABLE pend ADD COLUMN tok_hash TEXT`,
  `ALTER TABLE pend ADD COLUMN delivery TEXT`,
  `ALTER TABLE pend ADD COLUMN ok_at INTEGER`,
  `ALTER TABLE pend ADD COLUMN d_at INTEGER`,
  `ALTER TABLE aliases ADD COLUMN e TEXT`,
  `ALTER TABLE friends ADD COLUMN bn TEXT`,
];

export function seed(db) {
  for (const q of DDL) { try { db.exec(q); } catch (e) { console.error('ddl', q.slice(0, 60), e.message); } }
  for (const q of ALTERS) { try { db.exec(q); } catch (e) {} }
}
