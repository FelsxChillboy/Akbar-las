import Breadcrumb from '@/app/components/Common/Breadcrumb'
import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404 - Halaman Tidak Ditemukan',
}

const NotFoundPage = () => {
  return (
    <>
      <Breadcrumb pageName='404' pageDescription='Halaman Tidak Ditemukan' />
      <section className='py-20'>
        <div className='container text-center'>
          <div className='max-w-xl mx-auto'>
            <h2 className='text-8xl font-bold text-primary mb-4'>404</h2>
            <h3 className='text-2xl font-semibold text-black mb-4'>
              Halaman Tidak Ditemukan
            </h3>
            <p className='text-black/60 text-base mb-8 leading-relaxed'>
              Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
              Silakan kembali ke beranda untuk melanjutkan.
            </p>
            <Link
              href='/'
              className='inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors'
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default NotFoundPage
