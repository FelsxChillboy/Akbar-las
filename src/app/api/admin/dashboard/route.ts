import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  const { count: services } = await supabase
    .from('services')
    .select('*', { count: 'exact', head: true })
  const { count: gallery } = await supabase
    .from('gallery')
    .select('*', { count: 'exact', head: true })
  const { count: messages } = await supabase
    .from('messages')
    .select('*', { count: 'exact', head: true })
  const { count: unread } = await supabase
    .from('messages')
    .select('*', { count: 'exact', head: true })
    .eq('is_read', 0)

  return NextResponse.json({
    services: services ?? 0,
    gallery: gallery ?? 0,
    messages: messages ?? 0,
    unread: unread ?? 0,
  })
}
