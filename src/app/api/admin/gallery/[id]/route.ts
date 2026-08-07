import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const { data: item, error: findError } = await supabase
      .from('gallery')
      .select('*')
      .eq('id', Number(id))
      .maybeSingle()
    if (findError) throw findError
    if (!item) {
      return NextResponse.json({ error: 'Tidak ditemukan' }, { status: 404 })
    }

    const fileName = item.image_url.split('/').pop() as string
    if (fileName) {
      await supabase.storage.from('gallery').remove([fileName])
    }

    const { error: deleteError } = await supabase
      .from('gallery')
      .delete()
      .eq('id', Number(id))
    if (deleteError) throw deleteError

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal menghapus' }, { status: 500 })
  }
}
