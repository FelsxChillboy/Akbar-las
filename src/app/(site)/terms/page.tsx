import Breadcrumb from '@/app/components/Common/Breadcrumb'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Syarat & Ketentuan',
}

const sections = [
  {
    title: 'Pemesanan Jasa',
    content: 'Pemesanan jasa dapat dilakukan melalui formulir konsultasi di website, WhatsApp, atau datang langsung ke bengkel. Dengan melakukan pemesanan, Anda menyetujui syarat dan ketentuan yang berlaku.',
  },
  {
    title: 'Ketentuan Pembayaran',
    content: 'Pembayaran dilakukan sesuai kesepakatan di awal. Dapat dilakukan secara tunai atau transfer bank. Untuk proyek besar, mungkin diperlukan uang muka (DP) di muka.',
  },
  {
    title: 'Garansi Hasil Pekerjaan',
    content: 'Kami memberikan garansi terbatas untuk setiap hasil pekerjaan. Garansi hanya berlaku untuk cacat akibat pengerjaan, bukan karena kerusakan akibat pemakaian, modifikasi, atau faktor eksternal lainnya.',
  },
  {
    title: 'Batasan Tanggung Jawab',
    content: 'Bengkel Akbar Las tidak bertanggung jawab atas kerusakan yang terjadi akibat penyalahgunaan produk, modifikasi tanpa sepengetahuan kami, atau bencana alam. Tanggung jawab kami terbatas pada nilai pekerjaan yang dilakukan.',
  },
  {
    title: 'Pembatalan',
    content: 'Pembatalan pemesanan harus dikomunikasikan minimal 1 hari sebelum jadwal pengerjaan dimulai. Pembatalan mendadak dapat dikenakan biaya sesuai kesepakatan.',
  },
  {
    title: 'Ketentuan Lain',
    content: 'Kami berhak memperbarui syarat dan ketentuan ini sewaktu-waktu. Perubahan akan diinformasikan melalui halaman ini. Dengan terus menggunakan layanan kami, Anda dianggap menyetujui perubahan tersebut.',
  },
]

const TermsPage = () => {
  return (
    <>
      <Breadcrumb pageName='Syarat & Ketentuan' pageDescription='Syarat & Ketentuan Bengkel Akbar Las' />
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

export default TermsPage
