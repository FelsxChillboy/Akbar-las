import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

export async function GET() {
  const db = getDb()
  const services = db
    .prepare('SELECT * FROM services ORDER BY sort_order ASC')
    .all()
  return NextResponse.json(services)
}

export async function POST(request: Request) {
  try {
    const { name, description, image, sort_order } = await request.json()
    if (!name || !description) {
      return NextResponse.json({ error: 'Nama dan deskripsi wajib diisi' }, { status: 400 })
    }
    const db = getDb()
    const result = db
      .prepare('INSERT INTO services (name, description, image, sort_order) VALUES (?, ?, ?, ?)')
      .run(name, description, image || '/images/Features/smaw.png', sort_order || 0)
    return NextResponse.json({ id: result.lastInsertRowid })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal menyimpan' }, { status: 500 })
  }
}
