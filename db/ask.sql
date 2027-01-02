-- The questions people send from /ask/. One row each. Bound to the Pages project as ASK_DB.
CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  question TEXT NOT NULL,
  name TEXT,
  email TEXT,
  status TEXT NOT NULL DEFAULT 'new', -- new | answered | skipped
  answer_url TEXT
);
