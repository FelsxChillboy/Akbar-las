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
  { src: '/images/Gallery/portfolio-one.jpg', name: 'Kanopi Baja Minimalis' },
  { src: '/images/Gallery/portfolio-two.jpg', name: 'Pagar Besi Tempa' },
  { src: '/images/Gallery/portfolio-three.jpg', name: 'Konstruksi Rangka Atap' },
  { src: '/images/Gallery/portfolio-four.jpg', name: 'Proses Pengelasan Pipa' },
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
      { label: 'FAQ', href: '/' },
      { label: 'Kebijakan Privasi', href: '/' },
      { label: 'Syarat & Ketentuan', href: '/' },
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
