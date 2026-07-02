import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'

export async function GET() {
  const db = getDb()
  const items = db.prepare('SELECT * FROM gallery ORDER BY id DESC').all()
  return NextResponse.json(items)
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const name = (formData.get('name') as string) || ''

    if (!file) {
      return NextResponse.json({ error: 'File tidak ditemukan' }, { status: 400 })
    }

    const ext = path.extname(file.name) || '.jpeg'
    const filename = `gallery-${Date.now()}${ext}`
    const dir = path.join(process.cwd(), 'public', 'images', 'Gallery')

    await mkdir(dir, { recursive: true })

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    await writeFile(path.join(dir, filename), buffer)

    const imageUrl = `/images/Gallery/${filename}`

    const db = getDb()
    const result = db
      .prepare('INSERT INTO gallery (image_url, name) VALUES (?, ?)')
      .run(imageUrl, name)

    return NextResponse.json({ id: result.lastInsertRowid, image_url: imageUrl })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal upload' }, { status: 500 })
  }
}
