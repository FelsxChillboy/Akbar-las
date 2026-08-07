import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import path from 'path'

export async function GET() {
  const { data: items, error } = await supabase
    .from('gallery')
    .select('*')
    .order('id', { ascending: false })
  if (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal memuat galeri' }, { status: 500 })
  }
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
    const buffer = Buffer.from(await file.arrayBuffer())

    const { error: uploadError } = await supabase.storage
      .from('gallery')
      .upload(filename, buffer, {
        contentType: file.type || 'image/jpeg',
      })
    if (uploadError) throw uploadError

    const imageUrl = supabase.storage.from('gallery').getPublicUrl(filename).data.publicUrl

    const { data, error } = await supabase
      .from('gallery')
      .insert({ image_url: imageUrl, name })
      .select('id, image_url')
      .single()
    if (error) throw error

    return NextResponse.json({ id: data.id, image_url: data.image_url })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal upload' }, { status: 500 })
  }
}
