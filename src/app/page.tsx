import React from 'react'
import Hero from '@/app/components/Home/Hero'
import About from '@/app/components/Home/About'
import Features from '@/app/components/Home/Features'
import Gallery from '@/app/components/Home/Gallery'
import Stats from '@/app/components/Home/Stats'
import { Metadata } from 'next'
import ContactForm from './components/Contact/Form'
export const metadata: Metadata = {
  title: 'Bengkel Akbar Las — Terpercaya & Berkualitas',
}

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Features />
      <Gallery />
      <Stats />
      <ContactForm />
    </main>
  )
}
