'use client'
import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { Toaster } from 'react-hot-toast'

const navItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: 'grid-outline' },
  { label: 'Layanan', href: '/admin/services', icon: 'construct-outline' },
  { label: 'Galeri', href: '/admin/gallery', icon: 'images-outline' },
  { label: 'Pesan', href: '/admin/messages', icon: 'chatbubbles-outline' },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (pathname === '/admin/login') {
    return <><Toaster position='top-center' />{children}</>
  }

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  return (
    <div className='min-h-screen bg-gray-50 flex'>
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:static lg:inset-auto`}
      >
        <div className='flex items-center gap-2 px-6 h-16 border-b border-gray-200'>
          <Icon icon='flame-outline' className='text-2xl text-primary' />
          <span className='font-semibold text-lg'>Admin Panel</span>
        </div>
        <nav className='p-4 space-y-1'>
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors ${
                  active
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon icon={item.icon} className='text-lg' />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className='absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200'>
          <button
            onClick={handleLogout}
            className='flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-gray-100 w-full transition-colors'
          >
            <Icon icon='log-out-outline' className='text-lg' />
            Keluar
          </button>
        </div>
      </aside>

      <div className='flex-1 flex flex-col min-h-screen'>
        <header className='h-16 bg-white border-b border-gray-200 flex items-center px-4 lg:px-6 gap-4'>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className='lg:hidden p-2 hover:bg-gray-100 rounded-lg'
          >
            <Icon icon='menu-outline' className='text-xl' />
          </button>
          <div className='flex-1' />
          <Link
            href='/'
            className='text-sm text-gray-500 hover:text-primary transition-colors flex items-center gap-1'
          >
            <Icon icon='home-outline' className='text-base' />
            Lihat Situs
          </Link>
        </header>
        <main className='flex-1 p-4 lg:p-6'>
          <Toaster position='top-center' />
          {children}
        </main>
      </div>

      {sidebarOpen && (
        <div
          className='fixed inset-0 bg-black/20 z-40 lg:hidden'
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
