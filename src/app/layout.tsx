import { Poppins } from 'next/font/google'
import './globals.css'
import { Metadata } from 'next'
import Header from '@/app/components/Layout/Header'
import Footer from '@/app/components/Layout/Footer'
import ScrollToTop from '@/app/components/ScrollToTop'

export const metadata: Metadata = {
  title: {
    default: 'Bengkel Akbar Las',
    template: '%s | Bengkel Akbar Las',
  },
  description:
    'Bengkel las terpercaya dengan 18 tahun pengalaman. Melayani Las SMAW, Las MIG/MAG, dan perbaikan & perawatan komponen logam.',
  icons: {
    icon: '/images/Logo/logo.webp',
  },
}

const font = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Bengkel Akbar Las',
              description: 'Bengkel las terpercaya dengan 18 tahun pengalaman. Melayani Las SMAW, Las MIG/MAG, dan perbaikan & perawatan komponen logam.',
              image: '/images/Logo/Logo_akbar_las.webp',
              url: typeof window !== 'undefined' ? window.location.origin : 'https://akbarlas.com',
              telephone: '+62-xxx-xxxx-xxxx',
              priceRange: '$$',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Jalan Maulana Hasanudin',
                addressLocality: 'Cipondoh',
                addressRegion: 'Tangerang',
                postalCode: '15148',
                addressCountry: 'ID',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: -6.1781251,
                longitude: 106.6779069,
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '08:00',
                  closes: '17:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Saturday'],
                  opens: '08:00',
                  closes: '14:00',
                },
              ],
              areaServed: {
                '@type': 'City',
                name: 'Tangerang',
              },
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Layanan Pengelasan',
                itemListElement: [
                  { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Las SMAW' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Las MIG/MAG' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Perbaikan & Perawatan' } },
                ],
              },
            }),
          }}
        />
      </head>
      <body className={`${font.className}`}>
        <Header />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  )
}
