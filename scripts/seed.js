const Database = require('better-sqlite3')
const path = require('path')
const fs = require('fs')
const crypto = require('crypto')

const DB_PATH = path.join(__dirname, '..', 'data', 'app.db')

const dir = path.dirname(DB_PATH)
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true })
}

const db = new Database(DB_PATH)
db.pragma('journal_mode = WAL')

db.exec(`
  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    image TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS gallery (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    image_url TEXT NOT NULL,
    name TEXT
  );
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fullname TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    service TEXT,
    waktu TEXT,
    deskripsi TEXT,
    is_read INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
  );
`)

const count = db.prepare('SELECT COUNT(*) as count FROM services').get()
if (count.count === 0) {
  const insertService = db.prepare(
    'INSERT INTO services (name, description, image, sort_order) VALUES (?, ?, ?, ?)'
  )
  insertService.run(
    'Las SMAW',
    'Las listrik manual untuk konstruksi baja, perbaikan mesin, dan struktur bangunan. Kuat, tahan lama, harga terjangkau.',
    '/images/Features/smaw.png',
    1
  )
  insertService.run(
    'Las MIG/MAG',
    'Las karbon dioksida untuk hasil las yang rapi, cepat, dan presisi. Cocok untuk industri dan fabrikasi logam.',
    '/images/Features/mag.png',
    2
  )
  insertService.run(
    'Perbaikan & Perawatan',
    'Service, perbaikan, dan perawatan berbagai komponen logam. Dari pagar rumah hingga spare part mesin industri.',
    '/images/Features/repair.png',
    3
  )
  console.log('Seeded 3 services')
} else {
  console.log('Services already seeded, skipping')
}

const galleryCount = db.prepare('SELECT COUNT(*) as count FROM gallery').get()
if (galleryCount.count === 0) {
  const insertGallery = db.prepare(
    'INSERT INTO gallery (image_url, name) VALUES (?, ?)'
  )
  for (let i = 1; i <= 11; i++) {
    insertGallery.run(`/images/Gallery/gallery-${i}.jpeg`, `Foto ${i}`)
  }
  console.log('Seeded 11 gallery items')
} else {
  console.log('Gallery already seeded, skipping')
}

const adminCount = db.prepare('SELECT COUNT(*) as count FROM admin_users').get()
if (adminCount.count === 0) {
  const password = process.env.ADMIN_PASSWORD || 'admin123'
  const salt = crypto.randomBytes(16).toString('hex')
  const derivedKey = crypto.scryptSync(password, salt, 64).toString('hex')
  const hash = `${salt}:${derivedKey}`

  db.prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)').run(
    'admin',
    hash
  )
  console.log('Seeded admin user (username: admin, password: ' + password + ')')
} else {
  console.log('Admin user already exists, skipping')
}

db.close()
console.log('Seed complete!')
