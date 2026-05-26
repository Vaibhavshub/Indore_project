const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS forms (
      form_id INTEGER PRIMARY KEY AUTOINCREMENT,
      id TEXT,
      amount REAL,
      plant TEXT,
      status TEXT,
      message TEXT,
      created_date TEXT,
      created_time TEXT,
      approved_at TEXT
    )
  `);
});

module.exports = db;