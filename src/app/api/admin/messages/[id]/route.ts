import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const { data: msg, error } = await supabase
    .from('messages')
    .select('*')
    .eq('id', Number(id))
    .maybeSingle()
  if (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal memuat pesan' }, { status: 500 })
  }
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
  const { error } = await supabase
    .from('messages')
    .update({ is_read })
    .eq('id', Number(id))
  if (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal mengupdate' }, { status: 500 })
  }
  return NextResponse.json({ success: true })
}
