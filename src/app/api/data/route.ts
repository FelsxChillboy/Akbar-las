import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

export const dynamic = 'force-static'

type ServiceRow = {
  id: number
  name: string
  description: string
  image: string
  sort_order: number
}

type GalleryRow = {
  id: number
  image_url: string
  name: string | null
}

export const GET = () => {
  let ServicesData: { imgSrc: string; heading: string; subheading: string }[]
  let GalleryImagesData: { src: string; name: string }[]

  try {
    const db = getDb()
    const services = db
      .prepare('SELECT * FROM services ORDER BY sort_order ASC')
      .all() as ServiceRow[]

    ServicesData = services.map((s) => ({
      imgSrc: s.image,
      heading: s.name,
      subheading: s.description,
    }))

    const gallery = db
      .prepare('SELECT * FROM gallery ORDER BY id DESC')
      .all() as GalleryRow[]

    GalleryImagesData = gallery.map((g) => ({
      src: g.image_url,
      name: g.name || 'Foto',
    }))
  } catch {
    ServicesData = [
      {
        imgSrc: '/images/Features/smaw.png',
        heading: 'Las SMAW',
        subheading:
          'Las listrik manual untuk konstruksi baja, perbaikan mesin, dan struktur bangunan. Kuat, tahan lama, harga terjangkau.',
      },
      {
        imgSrc: '/images/Features/mag.png',
        heading: 'Las MIG/MAG',
        subheading:
          'Las karbon dioksida untuk hasil las yang rapi, cepat, dan presisi. Cocok untuk industri dan fabrikasi logam.',
      },
      {
        imgSrc: '/images/Features/repair.png',
        heading: 'Perbaikan & Perawatan',
        subheading:
          'Service, perbaikan, dan perawatan berbagai komponen logam. Dari pagar rumah hingga spare part mesin industri.',
      },
    ]

    GalleryImagesData = Array.from({ length: 11 }, (_, i) => ({
      src: `/images/Gallery/gallery-${i + 1}.jpeg`,
      name: `Foto ${i + 1}`,
    }))
  }

  const HeaderData = [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang Kami', href: '/#about' },
    { label: 'Layanan', href: '/#services' },
    { label: 'Kontak', href: '/#contact' },
  ]

  const FooterLinkData = [
    {
      section: 'Company',
      links: [
        { label: 'Beranda', href: '/' },
        { label: 'Tentang Kami', href: '/#about' },
        { label: 'Layanan', href: '/#services' },
        { label: 'Kontak', href: '/#contact' },
      ],
    },
    {
      section: 'Informasi',
      links: [
        { label: 'FAQ', href: '/faq' },
        { label: 'Kebijakan Privasi', href: '/privacy' },
        { label: 'Syarat & Ketentuan', href: '/terms' },
      ],
    },
  ]

  return NextResponse.json({
    HeaderData,
    ServicesData,
    GalleryImagesData,
    FooterLinkData,
  })
}
