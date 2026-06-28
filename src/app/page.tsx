import React from 'react'
import Hero from '@/app/components/Home/Hero'
import Features from '@/app/components/Home/Features'
import Gallery from '@/app/components/Home/Gallery'
import { Metadata } from 'next'
import ContactForm from './components/Contact/Form'
export const metadata: Metadata = {
  title: 'Kitchen',
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <Gallery />
      <ContactForm />
    </main>
  )
}
