import Database from 'better-sqlite3'
import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'

try {
  process.loadEnvFile('.env.local')
} catch {}

const SUPABASE_URL = process.env.SUPABASE_URL
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Set SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env.local')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

let hasError = false

const DB_PATH = path.join(process.cwd(), 'data', 'app.db')
if (!fs.existsSync(DB_PATH)) {
  console.error(`SQLite DB tidak ditemukan: ${DB_PATH}`)
  process.exit(1)
}

const db = new Database(DB_PATH, { readonly: true })
const BUCKET = 'gallery'

async function ensureBucket() {
  const { error } = await supabase.storage.createBucket(BUCKET, { public: true })
  if (error && !error.message.includes('already exists')) {
    console.error('Gagal membuat bucket:', error.message)
    process.exit(1)
  }
}

async function uploadGalleryImages() {
  const dir = path.join(process.cwd(), 'public', 'images', 'Gallery')
  const uploaded = new Set()
  if (!fs.existsSync(dir)) return uploaded
  const files = fs.readdirSync(dir).filter((f) => !f.startsWith('.'))
  for (const file of files) {
    const buffer = fs.readFileSync(path.join(dir, file))
    const { error } = await supabase.storage.from(BUCKET).upload(file, buffer, {
      upsert: true,
      contentType: 'image/jpeg',
    })
    if (error) {
      hasError = true
      console.error(`Gagal upload ${file}:`, error.message)
    } else {
      uploaded.add(file)
      console.log(`Uploaded ${file}`)
    }
  }
  return uploaded
}

async function insertAll(uploaded) {
  for (const table of ['services', 'gallery', 'messages', 'admin_users']) {
    console.log(`Membersihkan tabel ${table}...`)
    const { error } = await supabase.from(table).delete().neq('id', 0)
    if (error) {
      hasError = true
      console.error(`Gagal membersihkan tabel ${table}:`, error.message)
    }
  }

  const services = db.prepare('SELECT * FROM services ORDER BY id').all()
  for (const s of services) {
    const { error } = await supabase.from('services').insert({
      name: s.name,
      description: s.description,
      image: s.image,
      sort_order: s.sort_order,
    })
    if (error) {
      hasError = true
      console.error(`services ${s.id}:`, error.message)
    } else console.log(`Inserted service "${s.name}"`)
  }

  const gallery = db.prepare('SELECT * FROM gallery ORDER BY id').all()
  for (const g of gallery) {
    const fileName = g.image_url.split('/').pop()
    if (!uploaded.has(fileName)) {
      hasError = true
      console.error(`gallery ${g.id}: file "${fileName}" tidak berhasil diupload — dilewati`)
      continue
    }
    const publicUrl = supabase.storage.from(BUCKET).getPublicUrl(fileName).data.publicUrl
    const { error } = await supabase.from('gallery').insert({
      image_url: publicUrl,
      name: g.name,
    })
    if (error) {
      hasError = true
      console.error(`gallery ${g.id}:`, error.message)
    } else console.log(`Inserted gallery "${g.name}"`)
  }

  const messages = db.prepare('SELECT * FROM messages ORDER BY id').all()
  for (const m of messages) {
    const { error } = await supabase.from('messages').insert({
      fullname: m.fullname,
      email: m.email,
      phone: m.phone,
      service: m.service,
      waktu: m.waktu,
      deskripsi: m.deskripsi,
      is_read: m.is_read,
      created_at: m.created_at ? m.created_at.replace(' ', 'T') : undefined,
    })
    if (error) {
      hasError = true
      console.error(`message ${m.id}:`, error.message)
    } else console.log(`Inserted message ${m.id}`)
  }

  const admins = db.prepare('SELECT * FROM admin_users ORDER BY id').all()
  for (const a of admins) {
    const { error } = await supabase.from('admin_users').insert({
      username: a.username,
      password_hash: a.password_hash,
    })
    if (error) {
      hasError = true
      console.error(`admin "${a.username}":`, error.message)
    } else console.log(`Inserted admin "${a.username}"`)
  }
}

await ensureBucket()
const uploaded = await uploadGalleryImages()
await insertAll(uploaded)
db.close()
if (hasError) {
  console.error('Migrasi selesai DENGAN ERROR — periksa log di atas')
  process.exitCode = 1
} else {
  console.log('Migrasi selesai!')
}
