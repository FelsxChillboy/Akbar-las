### Task 3: Create About Component

**Create:** `src/app/components/Home/About/index.tsx`

New Tentang Kami section replacing the old Cook component.

**Complete code:**

```tsx
'use client'
import React from 'react'
import Image from 'next/image'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from 'react'

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 1000 })
  }, [])

  return (
    <section id='about' className='bg-white py-20'>
      <div className='container mx-auto px-4'>
        <div className='flex flex-col lg:flex-row items-center gap-12'>
          <div className='w-full lg:w-1/2' data-aos='fade-right'>
            <Image
              src='/images/hero/welder.jpg'
              alt='Bengkel Akbar Las'
              width={600}
              height={500}
              className='rounded-lg shadow-lg w-full h-auto object-cover'
            />
          </div>
          <div className='w-full lg:w-1/2' data-aos='fade-left'>
            <h2 className='text-primary font-bold text-lg uppercase tracking-widest mb-2'>
              Tentang Kami
            </h2>
            <h3 className='text-4xl font-bold text-gray-800 mb-6'>
              Pengalaman 18 Tahun di Dunia Pengelasan
            </h3>
            <p className='text-gray-600 leading-relaxed mb-4'>
              Bengkel Akbar Las telah melayani berbagai kebutuhan pengelasan sejak 2008.
              Kami ahli dalam Las SMAW, Las MIG/MAG, serta perbaikan dan perawatan komponen logam.
            </p>
            <p className='text-gray-600 leading-relaxed mb-6'>
              Dengan pengalaman lebih dari 18 tahun, kami telah menangani ratusan proyek
              — dari konstruksi baja, kanopi minimalis, pagar besi, hingga perbaikan spare part
              mesin industri. Kepuasan pelanggan adalah prioritas utama kami.
            </p>
            <a
              href='/#contact'
              className='inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors'
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
```

**Steps:**
1. Ensure folder exists: `src/app/components/Home/About/`
2. Create file with exact code above
3. Run `cmd /c "npx next build 2>&1"` to verify
4. Commit with: `feat: add Tentang Kami section replacing Cook`
