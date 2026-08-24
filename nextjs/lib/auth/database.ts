import { DatabaseSync } from 'node:sqlite';
import { authConfig } from './config.ts';

let database: DatabaseSync | undefined;
let activePath: string | undefined;

function initialize(db: DatabaseSync) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      created_at INTEGER NOT NULL,
      last_login_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS login_challenges (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      code_digest TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0,
      sent_at INTEGER NOT NULL,
      ip_digest TEXT NOT NULL,
      consumed_at INTEGER
    );
    CREATE INDEX IF NOT EXISTS login_challenges_email_sent_at
      ON login_challenges (email, sent_at DESC);
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      token_digest TEXT NOT NULL UNIQUE,
      user_id TEXT NOT NULL REFERENCES users(id),
      created_at INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      revoked_at INTEGER
    );
    CREATE INDEX IF NOT EXISTS sessions_token_digest ON sessions (token_digest);
  `);
}

export function getAuthDatabase() {
  const { databasePath } = authConfig();
  if (database && activePath !== databasePath) {
    database.close();
    database = undefined;
  }
  if (!database) {
    database = new DatabaseSync(databasePath);
    activePath = databasePath;
    initialize(database);
  }
  return database;
}

export function closeAuthDatabase() {
  database?.close();
  database = undefined;
  activePath = undefined;
}
