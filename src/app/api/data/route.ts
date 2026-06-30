import { NextResponse } from 'next/server'

import { HeaderItem } from '@/app/types/menu'
import { FeaturesType } from '@/app/types/features'
import { FooterLinkType } from '@/app/types/footerlink'

const HeaderData: HeaderItem[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang Kami', href: '/#about' },
  { label: 'Layanan', href: '/#services' },
  { label: 'Kontak', href: '/#contact' },
]

const ServicesData: FeaturesType[] = [
  {
    imgSrc: '/images/Features/service-sMAW.svg',
    heading: 'Las SMAW',
    subheading: 'Las listrik manual untuk konstruksi baja, perbaikan mesin, dan struktur bangunan. Kuat, tahan lama, harga terjangkau.',
  },
  {
    imgSrc: '/images/Features/service-MIGMAG.svg',
    heading: 'Las MIG/MAG',
    subheading: 'Las karbon dioksida untuk hasil las yang rapi, cepat, dan presisi. Cocok untuk industri dan fabrikasi logam.',
  },
  {
    imgSrc: '/images/Features/service-repair.svg',
    heading: 'Perbaikan & Perawatan',
    subheading: 'Service, perbaikan, dan perawatan berbagai komponen logam. Dari pagar rumah hingga spare part mesin industri.',
  },
]

const GalleryImagesData = [
  { src: '/images/Gallery/gallery-1.jpeg', name: 'Foto 1' },
  { src: '/images/Gallery/gallery-2.jpeg', name: 'Foto 2' },
  { src: '/images/Gallery/gallery-3.jpeg', name: 'Foto 3' },
  { src: '/images/Gallery/gallery-4.jpeg', name: 'Foto 4' },
  { src: '/images/Gallery/gallery-5.jpeg', name: 'Foto 5' },
  { src: '/images/Gallery/gallery-6.jpeg', name: 'Foto 6' },
  { src: '/images/Gallery/gallery-7.jpeg', name: 'Foto 7' },
  { src: '/images/Gallery/gallery-8.jpeg', name: 'Foto 8' },
  { src: '/images/Gallery/gallery-9.jpeg', name: 'Foto 9' },
  { src: '/images/Gallery/gallery-10.jpeg', name: 'Foto 10' },
  { src: '/images/Gallery/gallery-11.jpeg', name: 'Foto 11' },
]

const FooterLinkData: FooterLinkType[] = [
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

export const GET = () => {
  return NextResponse.json({
    HeaderData,
    ServicesData,
    GalleryImagesData,
    FooterLinkData,
  })
}
