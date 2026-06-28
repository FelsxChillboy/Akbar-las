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
    icon: '/images/Logo/logo.png',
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
      <body className={`${font.className}`}>
        <Header />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  )
}
