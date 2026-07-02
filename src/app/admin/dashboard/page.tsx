'use client'
import { useEffect, useState } from 'react'
import { Icon } from '@iconify/react'
import Link from 'next/link'

export default function DashboardPage() {
  const [stats, setStats] = useState({ services: 0, gallery: 0, messages: 0, unread: 0 })

  useEffect(() => {
    fetch('/api/admin/dashboard')
      .then((res) => res.json())
      .then(setStats)
      .catch(console.error)
  }, [])

  const cards = [
    { label: 'Layanan', value: stats.services, icon: 'construct-outline', href: '/admin/services', color: 'bg-blue-500' },
    { label: 'Galeri', value: stats.gallery, icon: 'images-outline', href: '/admin/gallery', color: 'bg-green-500' },
    { label: 'Pesan Masuk', value: stats.messages, icon: 'chatbubbles-outline', href: '/admin/messages', color: 'bg-purple-500' },
    { label: 'Belum Dibaca', value: stats.unread, icon: 'mail-unread-outline', href: '/admin/messages', color: 'bg-orange-500' },
  ]

  return (
    <div>
      <h1 className='text-2xl font-bold mb-6'>Dashboard</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className='bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow'
          >
            <div className='flex items-center gap-4'>
              <div className={`w-12 h-12 ${card.color} rounded-xl flex items-center justify-center`}>
                <Icon icon={card.icon} className='text-xl text-white' />
              </div>
              <div>
                <p className='text-2xl font-bold'>{card.value}</p>
                <p className='text-sm text-gray-500'>{card.label}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
