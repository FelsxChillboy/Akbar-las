import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { fullname, email, phnumber, service, waktu, deskripsi } = body

    if (!fullname || !email) {
      return NextResponse.json(
        { error: 'Nama dan email wajib diisi' },
        { status: 400 }
      )
    }

    const db = getDb()
    db.prepare(
      'INSERT INTO messages (fullname, email, phone, service, waktu, deskripsi) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(fullname, email, phnumber || null, service || null, waktu || null, deskripsi || null)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to save message:', error)

    try {
      const body = await request.clone().json()
      await fetch('https://formsubmit.co/ajax/bhainirav772@gmail.com', {
        method: 'POST',
        headers: { 'Content-type': 'application/json' },
        body: JSON.stringify({
          NamaLengkap: body.fullname,
          Email: body.email,
          NomorWA: body.phnumber,
          Layanan: body.service,
          WaktuPengerjaan: body.waktu,
          Deskripsi: body.deskripsi,
        }),
      })
      return NextResponse.json({ success: true })
    } catch {
      return NextResponse.json(
        { error: 'Gagal mengirim pesan' },
        { status: 500 }
      )
    }
  }
}
