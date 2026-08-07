import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  const { data: messages, error } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal memuat pesan' }, { status: 500 })
  }
  return NextResponse.json(messages)
}
