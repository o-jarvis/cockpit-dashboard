import Database from 'better-sqlite3'

const dbPath = process.env.DATABASE_URL || 'file:./dev.db'
const db = new Database(dbPath)

export default db
