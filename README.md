# dg-room-server

The room server behind the live game: `draw-guess-eg.pages.dev` talks to it at
`dgdeploy-production.up.railway.app`. Node 22, one process, SQLite through `node:sqlite`.

- `server.mjs` — HTTP + WebSocket entry, and the D1 shim over SQLite
- `api.mjs` — the `/api/*` routes
- `room.mjs` — the room object (game state, drawing, chat)
- `schema.mjs` — the schema both stores start from
- `worker.mjs` — Cloudflare worker wrapper (not used on Railway)

## How a deploy reaches production

Deploys are `railway up` from a local checkout. No GitHub repo is connected to the
Railway service, so pushing a commit here deploys nothing. This repo is a copy of
what runs, synced by hand.

The service has a Railway volume mounted at `/data` and the database lives at
`/data/dg.db`, so rooms, accounts, sessions and the weekly board survive restarts.
`DG_DB` overrides the path. With no `/data` mounted the app falls back to an
in-memory database, which is the old behaviour: every restart wiped everything.

A volume belongs to one deployment at a time. If an old deployment is still running
when you `railway up`, the new deployment builds and is then silently removed: the
service keeps serving the old code, `/app` still holds the old files, and there are
no logs to tell you. The order that works:

    railway up     # build first; this deployment will not activate
    railway down   # remove the running deployment; the site goes down here
    railway up     # build from cache and start; back online in about a minute

So every deploy costs about a minute of downtime. Deploy at a quiet hour (after
midnight Cairo is what has worked), never during a game.

## Routes that are not for the public

`/__dbg` runs a SQL statement from the query string against the room object's own
SQLite. It is closed on production: it answers 404 unless `STATS_KEY` is set on the
service and the request carries it (`?key=...` or an `x-dg-key` header). `STATS_KEY`
is not set on the Railway service, so the route is dead there and there is no way to
reach it from outside. The `/api/stats`, `/api/sync` and `/api/sync-retry` routes use
the same rule and are closed for the same reason.

If you ever need the debug route, set `STATS_KEY` on the service, use it, then unset
it again. Do not leave it set.

## Checks after a deploy

    curl -s https://dgdeploy-production.up.railway.app/api/top
    curl -s https://dgdeploy-production.up.railway.app/api/rooms
    curl -s https://dgdeploy-production.up.railway.app/api/live

All three must return JSON. Then open the site and look at it.
