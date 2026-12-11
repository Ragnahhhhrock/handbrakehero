// Handbrake Hero global high scores. Every submitted score is stored permanently in D1.
// GET  /api/scores?limit=5   -> { scores:[{rank,name,distance,checkpoints,position,created}] }
// POST /api/start            -> { token }          (call when a run starts)
// POST /api/scores {token,name,distance,checkpoints,position} -> { ok, rank, scores }
const ORIGINS = ['https://handbrakehero.com', 'https://www.handbrakehero.com'];
const MAX_SPEED = 75;          // m/s; the car tops out at 66, so this is a generous average-rate cap
const MIN_PLAY_SEC = 8;
const MAX_STARTS_PER_HOUR = 120;
const MAX_SUBMITS_PER_HOUR = 30;
const BLOCKED = /(fuck|shit|cunt|nigg|fagg|rape|nazi|hitler)/i;

const json = (body, status = 200, extra = {}) => new Response(JSON.stringify(body), {
  status,
  headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...extra }
});

let schemaReady = null;
function ensureSchema(env) {
  if (!schemaReady) {
    schemaReady = env.DB.batch([
      env.DB.prepare('CREATE TABLE IF NOT EXISTS scores (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, distance INTEGER NOT NULL, checkpoints INTEGER NOT NULL, position INTEGER NOT NULL, created INTEGER NOT NULL, ip TEXT NOT NULL)'),
      env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_scores_distance ON scores(distance DESC, created ASC)'),
      env.DB.prepare('CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, started INTEGER NOT NULL, ip TEXT NOT NULL, used INTEGER NOT NULL DEFAULT 0)')
    ]).catch(e => { schemaReady = null; throw e; });
  }
  return schemaReady;
}

async function ipHash(req) {
  const ip = req.headers.get('cf-connecting-ip') || 'unknown';
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('handbrakehero:' + ip));
  return [...new Uint8Array(buf)].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join('');
}

function cleanName(raw) {
  if (typeof raw !== 'string') return null;
  const n = raw.normalize('NFKC').replace(/[^\p{L}\p{N} _.-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12);
  if (n.length < 1 || BLOCKED.test(n.replace(/[ _.-]/g, ''))) return null;
  return n;
}

async function top(env, limit) {
  const { results } = await env.DB.prepare(
    'SELECT name, distance, checkpoints, position, created FROM scores ORDER BY distance DESC, created ASC LIMIT ?'
  ).bind(limit).all();
  return results.map((r, i) => ({ rank: i + 1, ...r }));
}

async function readJson(req) {
  try { const t = await req.text(); if (t.length > 2000) return null; return t ? JSON.parse(t) : {}; } catch { return null; }
}

function cors(req) {
  const o = req.headers.get('origin');
  const ok = o && (ORIGINS.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o));
  return ok ? { 'access-control-allow-origin': o, vary: 'origin', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' } : {};
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const h = cors(req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    const reply = (b, s) => json(b, s, h);
    if (!url.pathname.startsWith('/api/')) return reply({ error: 'Not found' }, 404);
    try { await ensureSchema(env); } catch { return reply({ error: 'Scoreboard unavailable' }, 503); }
    const now = Date.now();

    if (req.method === 'GET' && url.pathname === '/api/scores') {
      const limit = Math.min(50, Math.max(1, parseInt(url.searchParams.get('limit') || '5', 10) || 5));
      return reply({ scores: await top(env, limit) });
    }
    if (req.method !== 'POST') return reply({ error: 'Method not allowed' }, 405);
    if (!h['access-control-allow-origin']) return reply({ error: 'Forbidden' }, 403);
    const ip = await ipHash(req);

    if (url.pathname === '/api/start') {
      const n = await env.DB.prepare('SELECT COUNT(*) AS c FROM sessions WHERE ip = ? AND started > ?').bind(ip, now - 36e5).first();
      if (n.c >= MAX_STARTS_PER_HOUR) return reply({ error: 'Too many games. Try again later.' }, 429);
      const id = crypto.randomUUID();
      await env.DB.prepare('INSERT INTO sessions (id, started, ip) VALUES (?, ?, ?)').bind(id, now, ip).run();
      await env.DB.prepare('DELETE FROM sessions WHERE started < ?').bind(now - 864e5).run();
      return reply({ token: id });
    }

    if (url.pathname === '/api/scores') {
      const b = await readJson(req);
      if (!b) return reply({ error: 'Bad request' }, 400);
      const name = cleanName(b.name);
      const distance = Number.isInteger(b.distance) ? b.distance : -1;
      const checkpoints = Number.isInteger(b.checkpoints) ? b.checkpoints : -1;
      const position = Number.isInteger(b.position) ? b.position : -1;
      if (!name) return reply({ error: 'Pick a different name (1 to 12 letters or numbers).' }, 400);
      if (typeof b.token !== 'string' || distance < 1 || distance > 5e6 || checkpoints < 0 || checkpoints > 5000 || position < 1 || position > 15)
        return reply({ error: 'Bad request' }, 400);
      const recent = await env.DB.prepare('SELECT COUNT(*) AS c FROM sessions WHERE ip = ? AND started > ? AND used = 1').bind(ip, now - 36e5).first();
      if (recent.c >= MAX_SUBMITS_PER_HOUR) return reply({ error: 'Too many submissions. Try again later.' }, 429);
      const s = await env.DB.prepare('SELECT started, used, ip FROM sessions WHERE id = ?').bind(b.token).first();
      if (!s || s.used || s.ip !== ip) return reply({ error: 'That run has already been submitted.' }, 409);
      const secs = (now - s.started) / 1e3;
      if (secs < MIN_PLAY_SEC || distance > secs * MAX_SPEED) return reply({ error: 'Score rejected.' }, 422);
      const used = await env.DB.prepare('UPDATE sessions SET used = 1 WHERE id = ? AND used = 0').bind(b.token).run();
      if (!used.meta.changes) return reply({ error: 'That run has already been submitted.' }, 409);
      await env.DB.prepare('INSERT INTO scores (name, distance, checkpoints, position, created, ip) VALUES (?, ?, ?, ?, ?, ?)').bind(name, distance, checkpoints, position, now, ip).run();
      const better = await env.DB.prepare('SELECT COUNT(*) AS c FROM scores WHERE distance > ?').bind(distance).first();
      return reply({ ok: true, name, rank: better.c + 1, scores: await top(env, 5) });
    }
    return reply({ error: 'Not found' }, 404);
  }
};
