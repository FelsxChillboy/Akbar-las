import Breadcrumb from '@/app/components/Common/Breadcrumb'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Kebijakan Privasi',
}

const sections = [
  {
    title: 'Pengumpulan Data',
    content: 'Kami mengumpulkan data pribadi yang Anda berikan secara sukarela melalui formulir konsultasi, termasuk nama lengkap, alamat email, nomor WhatsApp, dan deskripsi pekerjaan yang Anda butuhkan.',
  },
  {
    title: 'Tujuan Pengumpulan Data',
    content: 'Data yang kami kumpulkan digunakan semata-mata untuk: (1) memproses konsultasi dan pemesanan jasa pengelasan, (2) memberikan informasi terkait layanan yang Anda minta, dan (3) meningkatkan kualitas pelayanan kami.',
  },
  {
    title: 'Perlindungan Data',
    content: 'Kami berkomitmen melindungi data pribadi Anda. Data disimpan secara aman dan hanya dapat diakses oleh pihak yang berwenang di Bengkel Akbar Las.',
  },
  {
    title: 'Berbagi Data dengan Pihak Ketiga',
    content: 'Kami tidak membagikan, menjual, atau menyewakan data pribadi Anda kepada pihak ketiga, kecuali diwajibkan oleh hukum yang berlaku.',
  },
  {
    title: 'Hak Pengguna',
    content: 'Anda berhak meminta akses, koreksi, atau penghapusan data pribadi Anda setiap saat. Silakan hubungi kami melalui WhatsApp atau email untuk mengajukan permintaan tersebut.',
  },
  {
    title: 'Perubahan Kebijakan',
    content: 'Kebijakan privasi ini dapat diperbarui sewaktu-waktu. Setiap perubahan akan diinformasikan melalui halaman ini.',
  },
]

const PrivacyPage = () => {
  return (
    <>
      <Breadcrumb pageName='Kebijakan Privasi' pageDescription='Kebijakan Privasi Bengkel Akbar Las' />
      <section className='py-16'>
        <div className='container max-w-3xl'>
          <div className='space-y-8'>
            {sections.map((item, i) => (
              <div key={i}>
                <h3 className='text-lg font-semibold text-black mb-3'>{item.title}</h3>
                <p className='text-black/60 leading-relaxed'>{item.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default PrivacyPage
