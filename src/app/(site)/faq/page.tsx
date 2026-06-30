import Breadcrumb from '@/app/components/Common/Breadcrumb'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ',
}

const faqs = [
  {
    q: 'Apa saja layanan yang tersedia di Bengkel Akbar Las?',
    a: 'Kami melayani Las SMAW (las listrik), Las MIG/MAG (las karbon dioksida), serta perbaikan dan perawatan berbagai komponen logam.',
  },
  {
    q: 'Berapa lama waktu pengerjaan?',
    a: 'Tergantung kompleksitas pekerjaan. Mulai dari 1 hari untuk pekerjaan kecil hingga 1 minggu untuk proyek besar. Konsultasikan kebutuhan Anda untuk estimasi yang lebih akurat.',
  },
  {
    q: 'Apakah bisa konsultasi gratis?',
    a: 'Tentu! Kami menerima konsultasi gratis via WhatsApp atau datang langsung ke bengkel. Tim kami akan membantu menentukan solusi terbaik untuk kebutuhan Anda.',
  },
  {
    q: 'Melayani area mana saja?',
    a: 'Kami melayani area Tangerang, Jakarta, dan sekitarnya. Untuk area di luar itu, silakan hubungi kami untuk diskusi lebih lanjut.',
  },
  {
    q: 'Berapa estimasi biaya pengerjaan?',
    a: 'Biaya tergantung jenis pekerjaan, ukuran, dan material yang digunakan. Kami bisa survey lokasi terlebih dahulu untuk memberikan penawaran harga yang tepat.',
  },
  {
    q: 'Apakah ada garansi untuk hasil pekerjaan?',
    a: 'Ya, kami memberikan garansi untuk setiap hasil pekerjaan. Garansi mencakup kualitas las dan ketahanan sesuai standar yang telah disepakati.',
  },
]

const FaqPage = () => {
  return (
    <>
      <Breadcrumb pageName='FAQ' pageDescription='Pertanyaan Umum' />
      <section className='py-16'>
        <div className='container max-w-3xl'>
          <div className='space-y-6'>
            {faqs.map((item, i) => (
              <div key={i} className='border rounded-2xl p-6'>
                <h3 className='text-lg font-semibold text-black mb-3'>{item.q}</h3>
                <p className='text-black/60 leading-relaxed'>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default FaqPage
