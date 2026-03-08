// Database connection and client (Drizzle ORM with Better-SQLite3)
import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';

// Import schema
import * as schema from '@/lib/db/schema';

// Database path
const DB_PATH = process.env.DATABASE_URL || './dev.db';

// Create database instance
const sqlite = new Database(DB_PATH);

// Export drizzle instance
export const db = drizzle(sqlite, { schema });

export default sqlite;
