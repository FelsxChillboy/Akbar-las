import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const db = getDb()
  const msg = db.prepare('SELECT * FROM messages WHERE id = ?').get(id)
  if (!msg) {
    return NextResponse.json({ error: 'Tidak ditemukan' }, { status: 404 })
  }
  return NextResponse.json(msg)
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const { is_read } = await request.json()
  const db = getDb()
  db.prepare('UPDATE messages SET is_read = ? WHERE id = ?').run(is_read, id)
  return NextResponse.json({ success: true })
}
