import Database from 'better-sqlite3'

// Initialize database with absolute path
const dbPath = '/opt/openclaw/workers/dashboard-mvp/prisma/dev.db'
const db = new Database(dbPath)

// Create revenue table
const createRevenueTable = `
CREATE TABLE IF NOT EXISTS revenues (
  id TEXT PRIMARY KEY,
  amount REAL NOT NULL,
  date TEXT NOT NULL,
  category TEXT NOT NULL,
  source TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`

// Create indexes
const createRevenueIndex = `
CREATE INDEX IF NOT EXISTS idx_revenues_date ON revenues(date)
`

const createRevenueCategoryIndex = `
CREATE INDEX IF NOT EXISTS idx_revenues_category ON revenues(category)
`

// Initialize database
db.exec(createRevenueTable)
db.exec(createRevenueIndex)
db.exec(createRevenueCategoryIndex)

db.close()

console.log('Revenue table initialized successfully!')
