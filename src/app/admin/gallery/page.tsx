'use client'
import { useEffect, useState, useRef } from 'react'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import toast from 'react-hot-toast'

type GalleryItem = {
  id: number
  image_url: string
  name: string | null
}

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const fileRef = useRef<HTMLInputElement>(null)

  const fetchGallery = async () => {
    try {
      const res = await fetch('/api/admin/gallery')
      const data = await res.json()
      setItems(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchGallery() }, [])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append('file', file)
    formData.append('name', file.name)

    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        body: formData,
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Gagal upload')
      }

      toast.success('Gambar ditambahkan')
      fetchGallery()
    } catch (err: any) {
      toast.error(err.message || 'Gagal upload')
    }

    if (fileRef.current) fileRef.current.value = ''
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus gambar ini?')) return
    try {
      const res = await fetch(`/api/admin/gallery/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Gagal menghapus')
      toast.success('Gambar dihapus')
      fetchGallery()
    } catch {
      toast.error('Gagal menghapus')
    }
  }

  return (
    <div>
      <div className='flex items-center justify-between mb-6'>
        <h1 className='text-2xl font-bold'>Galeri</h1>
        <label className='bg-primary text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors cursor-pointer flex items-center gap-1'>
          <Icon icon='cloud-upload-outline' className='text-lg' />
          Upload Gambar
          <input
            ref={fileRef}
            type='file'
            accept='image/*'
            onChange={handleUpload}
            className='hidden'
          />
        </label>
      </div>

      {loading ? (
        <p className='text-gray-500'>Memuat...</p>
      ) : items.length === 0 ? (
        <p className='text-gray-500'>Belum ada gambar.</p>
      ) : (
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'>
          {items.map((item) => (
            <div key={item.id} className='relative group bg-white rounded-xl border border-gray-200 overflow-hidden'>
              <Image
                src={item.image_url}
                alt={item.name || 'Gallery'}
                width={400}
                height={300}
                className='w-full h-48 object-cover'
              />
              <div className='p-2 flex items-center justify-between'>
                <span className='text-xs text-gray-500 truncate'>{item.name || 'Tanpa nama'}</span>
                <button
                  onClick={() => handleDelete(item.id)}
                  className='p-1 hover:bg-red-50 rounded-lg text-red-400 opacity-0 group-hover:opacity-100 transition-opacity'
                >
                  <Icon icon='trash-outline' className='text-base' />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
