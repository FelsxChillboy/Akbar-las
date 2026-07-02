'use client'
import { useEffect, useState } from 'react'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import toast from 'react-hot-toast'

type Service = {
  id: number
  name: string
  description: string
  image: string
  sort_order: number
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(false)
  const [edit, setEdit] = useState<Service | null>(null)
  const [form, setForm] = useState({ name: '', description: '', image: '', sort_order: 0 })

  const fetchServices = async () => {
    try {
      const res = await fetch('/api/admin/services')
      const data = await res.json()
      setServices(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchServices() }, [])

  const openAdd = () => {
    setEdit(null)
    setForm({ name: '', description: '', image: '', sort_order: services.length + 1 })
    setModal(true)
  }

  const openEdit = (s: Service) => {
    setEdit(s)
    setForm({ name: s.name, description: s.description, image: s.image, sort_order: s.sort_order })
    setModal(true)
  }

  const handleSave = async () => {
    if (!form.name || !form.description) {
      toast.error('Nama dan deskripsi harus diisi')
      return
    }

    try {
      const url = edit ? `/api/admin/services/${edit.id}` : '/api/admin/services'
      const method = edit ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!res.ok) throw new Error('Gagal menyimpan')

      toast.success(edit ? 'Layanan diupdate' : 'Layanan ditambahkan')
      setModal(false)
      fetchServices()
    } catch {
      toast.error('Gagal menyimpan layanan')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus layanan ini?')) return
    try {
      const res = await fetch(`/api/admin/services/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Gagal menghapus')
      toast.success('Layanan dihapus')
      fetchServices()
    } catch {
      toast.error('Gagal menghapus')
    }
  }

  return (
    <div>
      <div className='flex items-center justify-between mb-6'>
        <h1 className='text-2xl font-bold'>Layanan</h1>
        <button
          onClick={openAdd}
          className='bg-primary text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-1'
        >
          <Icon icon='add-outline' className='text-lg' />
          Tambah Layanan
        </button>
      </div>

      {loading ? (
        <p className='text-gray-500'>Memuat...</p>
      ) : services.length === 0 ? (
        <p className='text-gray-500'>Belum ada layanan.</p>
      ) : (
        <div className='bg-white rounded-xl border border-gray-200 overflow-hidden'>
          <table className='w-full text-sm'>
            <thead className='bg-gray-50 border-b border-gray-200'>
              <tr>
                <th className='text-left p-4 font-medium text-gray-600'>Gambar</th>
                <th className='text-left p-4 font-medium text-gray-600'>Nama</th>
                <th className='text-left p-4 font-medium text-gray-600 hidden md:table-cell'>Deskripsi</th>
                <th className='text-left p-4 font-medium text-gray-600'>Urutan</th>
                <th className='text-right p-4 font-medium text-gray-600'>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
                <tr key={s.id} className='border-b border-gray-100 hover:bg-gray-50'>
                  <td className='p-4'>
                    <Image
                      src={s.image}
                      alt={s.name}
                      width={48}
                      height={48}
                      className='w-12 h-12 rounded-lg object-cover'
                    />
                  </td>
                  <td className='p-4 font-medium'>{s.name}</td>
                  <td className='p-4 text-gray-500 hidden md:table-cell max-w-xs truncate'>
                    {s.description}
                  </td>
                  <td className='p-4'>{s.sort_order}</td>
                  <td className='p-4 text-right'>
                    <button
                      onClick={() => openEdit(s)}
                      className='p-1.5 hover:bg-gray-100 rounded-lg text-gray-500'
                    >
                      <Icon icon='create-outline' className='text-lg' />
                    </button>
                    <button
                      onClick={() => handleDelete(s.id)}
                      className='p-1.5 hover:bg-red-50 rounded-lg text-red-400'
                    >
                      <Icon icon='trash-outline' className='text-lg' />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <div className='fixed inset-0 bg-black/20 z-50 flex items-center justify-center p-4'>
          <div className='bg-white rounded-2xl w-full max-w-lg p-6'>
            <h2 className='text-lg font-bold mb-4'>
              {edit ? 'Edit Layanan' : 'Tambah Layanan'}
            </h2>
            <div className='space-y-3'>
              <div>
                <label className='block text-sm font-medium mb-1'>Nama</label>
                <input
                  type='text'
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className='w-full px-4 py-2 rounded-xl border border-gray-300 focus:border-primary outline-none text-sm'
                />
              </div>
              <div>
                <label className='block text-sm font-medium mb-1'>Deskripsi</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  className='w-full px-4 py-2 rounded-xl border border-gray-300 focus:border-primary outline-none text-sm'
                />
              </div>
              <div>
                <label className='block text-sm font-medium mb-1'>Path Gambar</label>
                <input
                  type='text'
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className='w-full px-4 py-2 rounded-xl border border-gray-300 focus:border-primary outline-none text-sm'
                  placeholder='/images/Features/nama-file.png'
                />
              </div>
              <div>
                <label className='block text-sm font-medium mb-1'>Urutan</label>
                <input
                  type='number'
                  value={form.sort_order}
                  onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
                  className='w-full px-4 py-2 rounded-xl border border-gray-300 focus:border-primary outline-none text-sm'
                />
              </div>
            </div>
            <div className='flex gap-3 mt-6 justify-end'>
              <button
                onClick={() => setModal(false)}
                className='px-4 py-2 rounded-xl border border-gray-300 text-sm hover:bg-gray-50'
              >
                Batal
              </button>
              <button
                onClick={handleSave}
                className='px-4 py-2 rounded-xl bg-primary text-white text-sm hover:bg-primary/90'
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
