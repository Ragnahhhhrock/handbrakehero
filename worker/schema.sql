-- Optional: the Worker also creates these on first request.
CREATE TABLE IF NOT EXISTS scores (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, distance INTEGER NOT NULL, checkpoints INTEGER NOT NULL, position INTEGER NOT NULL, created INTEGER NOT NULL, ip TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_scores_distance ON scores(distance DESC, created ASC);
CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, started INTEGER NOT NULL, ip TEXT NOT NULL, used INTEGER NOT NULL DEFAULT 0);
