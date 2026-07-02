import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'
import { unlink } from 'fs/promises'
import path from 'path'

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const db = getDb()

    const item = db.prepare('SELECT * FROM gallery WHERE id = ?').get(id) as { image_url: string } | undefined
    if (!item) {
      return NextResponse.json({ error: 'Tidak ditemukan' }, { status: 404 })
    }

    const filePath = path.join(process.cwd(), 'public', item.image_url)
    try {
      await unlink(filePath)
    } catch {
      // file might not exist, ignore
    }

    db.prepare('DELETE FROM gallery WHERE id = ?').run(id)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal menghapus' }, { status: 500 })
  }
}
