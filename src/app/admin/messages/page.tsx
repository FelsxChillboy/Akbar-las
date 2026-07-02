'use client'
import { useEffect, useState } from 'react'
import { Icon } from '@iconify/react'

type Message = {
  id: number
  fullname: string
  email: string
  phone: string | null
  service: string | null
  waktu: string | null
  deskripsi: string | null
  is_read: number
  created_at: string
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Message | null>(null)

  const fetchMessages = async () => {
    try {
      const res = await fetch('/api/admin/messages')
      const data = await res.json()
      setMessages(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchMessages() }, [])

  const openDetail = async (msg: Message) => {
    setSelected(msg)
    if (!msg.is_read) {
      try {
        await fetch(`/api/admin/messages/${msg.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ is_read: 1 }),
        })
        fetchMessages()
      } catch {
        // ignore
      }
    }
  }

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div>
      <h1 className='text-2xl font-bold mb-6'>Pesan Masuk</h1>

      {loading ? (
        <p className='text-gray-500'>Memuat...</p>
      ) : messages.length === 0 ? (
        <p className='text-gray-500'>Belum ada pesan.</p>
      ) : (
        <div className='bg-white rounded-xl border border-gray-200 overflow-hidden'>
          <table className='w-full text-sm'>
            <thead className='bg-gray-50 border-b border-gray-200'>
              <tr>
                <th className='text-left p-4 font-medium text-gray-600'>Nama</th>
                <th className='text-left p-4 font-medium text-gray-600 hidden sm:table-cell'>Email</th>
                <th className='text-left p-4 font-medium text-gray-600 hidden md:table-cell'>Layanan</th>
                <th className='text-left p-4 font-medium text-gray-600 hidden lg:table-cell'>Tanggal</th>
                <th className='text-right p-4 font-medium text-gray-600'>Status</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg) => (
                <tr
                  key={msg.id}
                  onClick={() => openDetail(msg)}
                  className={`border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                    !msg.is_read ? 'font-semibold' : ''
                  }`}
                >
                  <td className='p-4'>{msg.fullname}</td>
                  <td className='p-4 text-gray-500 hidden sm:table-cell'>{msg.email}</td>
                  <td className='p-4 text-gray-500 hidden md:table-cell'>{msg.service || '-'}</td>
                  <td className='p-4 text-gray-500 hidden lg:table-cell'>{formatDate(msg.created_at)}</td>
                  <td className='p-4 text-right'>
                    {!msg.is_read ? (
                      <span className='inline-block w-2 h-2 rounded-full bg-primary' />
                    ) : (
                      <span className='text-gray-300 text-xs'>Terbaca</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div
          className='fixed inset-0 bg-black/20 z-50 flex items-center justify-center p-4'
          onClick={() => setSelected(null)}
        >
          <div
            className='bg-white rounded-2xl w-full max-w-lg p-6 max-h-[80vh] overflow-y-auto'
            onClick={(e) => e.stopPropagation()}
          >
            <div className='flex items-center justify-between mb-4'>
              <h2 className='text-lg font-bold'>Detail Pesan</h2>
              <button
                onClick={() => setSelected(null)}
                className='p-1 hover:bg-gray-100 rounded-lg'
              >
                <Icon icon='close-outline' className='text-xl' />
              </button>
            </div>
            <div className='space-y-3 text-sm'>
              <div>
                <span className='text-gray-500'>Nama:</span>
                <p className='font-medium'>{selected.fullname}</p>
              </div>
              <div>
                <span className='text-gray-500'>Email:</span>
                <p className='font-medium'>{selected.email}</p>
              </div>
              {selected.phone && (
                <div>
                  <span className='text-gray-500'>No. WA:</span>
                  <p className='font-medium'>{selected.phone}</p>
                </div>
              )}
              {selected.service && (
                <div>
                  <span className='text-gray-500'>Layanan:</span>
                  <p className='font-medium'>{selected.service}</p>
                </div>
              )}
              {selected.waktu && (
                <div>
                  <span className='text-gray-500'>Waktu:</span>
                  <p className='font-medium'>{selected.waktu}</p>
                </div>
              )}
              {selected.deskripsi && (
                <div>
                  <span className='text-gray-500'>Deskripsi:</span>
                  <p className='font-medium whitespace-pre-wrap'>{selected.deskripsi}</p>
                </div>
              )}
              <div>
                <span className='text-gray-500'>Tanggal:</span>
                <p className='font-medium'>{formatDate(selected.created_at)}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
