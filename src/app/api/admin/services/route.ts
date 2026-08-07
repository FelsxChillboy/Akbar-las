import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  const { data: services, error } = await supabase
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal memuat layanan' }, { status: 500 })
  }
  return NextResponse.json(services)
}

export async function POST(request: Request) {
  try {
    const { name, description, image, sort_order } = await request.json()
    if (!name || !description) {
      return NextResponse.json({ error: 'Nama dan deskripsi wajib diisi' }, { status: 400 })
    }
    const { data, error } = await supabase
      .from('services')
      .insert({
        name,
        description,
        image: image || '/images/Features/smaw.png',
        sort_order: sort_order || 0,
      })
      .select('id')
      .single()
    if (error) throw error
    return NextResponse.json({ id: data.id })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal menyimpan' }, { status: 500 })
  }
}
