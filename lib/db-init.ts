import db from './db'

// Create tables
const createUserTable = `
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  hashedPassword TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`

const createSessionTable = `
CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  expiresAt DATETIME NOT NULL,
  ipAddress TEXT,
  userAgent TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  userId TEXT NOT NULL,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
)
`

// Create indexes
const createUserIndex = `
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)
`

const createSessionIndex = `
CREATE INDEX IF NOT EXISTS idx_sessions_userId ON sessions(userId)
`

db.exec(createUserTable)
db.exec(createSessionTable)
db.exec(createUserIndex)
db.exec(createSessionIndex)

db.close()
