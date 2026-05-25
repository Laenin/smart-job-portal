const sqlite3 = require('sqlite3').verbose()
const path = require('path')

const db = new sqlite3.Database(
  path.join(__dirname, 'jobportal.db'),
  err => {
    if (err) {
      console.log(err.message)
    } else {
      console.log('Connected to SQLite Database')
    }
  }
)

// USERS TABLE

db.run(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL
)
`)

// JOBS TABLE

db.run(`
CREATE TABLE IF NOT EXISTS jobs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT,
  skills TEXT,
  description TEXT,
  recruiter_id INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`)

// APPLICATIONS TABLE

db.run(`
CREATE TABLE IF NOT EXISTS applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  job_id INTEGER,
  status TEXT DEFAULT 'Applied',
  applied_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, job_id)
)
`)

// RESUMES TABLE

db.run(`
CREATE TABLE IF NOT EXISTS resumes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  file_path TEXT,
  uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`)

// INTERVIEWS TABLE

db.run(`
CREATE TABLE IF NOT EXISTS interviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  application_id INTEGER,
  interview_date TEXT,
  mode TEXT,
  status TEXT DEFAULT 'Scheduled'
)
`)

module.exports = db