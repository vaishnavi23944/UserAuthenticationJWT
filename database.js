
const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

// Database storage location
const dataDir = process.env.DB_PATH
  ? path.dirname(process.env.DB_PATH)
  : path.join(__dirname, "data");

// Create folder if it does not exist
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = process.env.DB_PATH ||
  path.join(dataDir, "users.db");

// Connect to database
const db = new Database(dbPath);

// Create users table
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;
