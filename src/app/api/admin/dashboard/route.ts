import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

export async function GET() {
  const db = getDb()
  const services = db.prepare('SELECT COUNT(*) as count FROM services').get() as { count: number }
  const gallery = db.prepare('SELECT COUNT(*) as count FROM gallery').get() as { count: number }
  const messages = db.prepare('SELECT COUNT(*) as count FROM messages').get() as { count: number }
  const unread = db.prepare('SELECT COUNT(*) as count FROM messages WHERE is_read = 0').get() as { count: number }

  return NextResponse.json({
    services: services.count,
    gallery: gallery.count,
    messages: messages.count,
    unread: unread.count,
  })
}
