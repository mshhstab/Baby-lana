CREATE TABLE IF NOT EXISTS records (
  family TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL,
  updated INTEGER NOT NULL, srv INTEGER NOT NULL,
  PRIMARY KEY (family, id)
);
CREATE INDEX IF NOT EXISTS idx_family_srv ON records (family, srv);
