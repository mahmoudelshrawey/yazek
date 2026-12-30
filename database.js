const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'yazek.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('we have a  proplem to content SQLite:', err.message);
  } else {
    console.log('we could content SQLite .');
  }
});

db.serialize(() => {
  
  db.run(`
    CREATE TABLE IF NOT EXISTS members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error('proplem wlile makeing the table members:', err.message);
    }
  });

  
  db.run(`
    CREATE TABLE IF NOT EXISTS agenda_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error(' proplem wlile makeing the table agenda_items:', err.message);
    }
  });
});

module.exports = db;