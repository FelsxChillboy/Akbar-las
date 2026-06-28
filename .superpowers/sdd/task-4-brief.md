### Task 4: Create Stats Component

**Create:** `src/app/components/Home/Stats/index.tsx`

New Statistik section showing key metrics for Bengkel Akbar Las.

**Complete code:**

```tsx
'use client'
import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { Icon } from '@iconify/react'

const stats = [
  { number: '18+', label: 'Tahun Pengalaman', icon: 'mdi:trophy' },
  { number: '500+', label: 'Project Terselesaikan', icon: 'mdi:star' },
  { number: '300+', label: 'Pelanggan Puas', icon: 'mdi:heart' },
  { number: '10+', label: 'Teknisi Ahli', icon: 'mdi:account-hard-hat' },
]

export default function Stats() {
  useEffect(() => {
    AOS.init({ duration: 1000 })
  }, [])

  return (
    <section className='bg-primary py-16'>
      <div className='container mx-auto px-4'>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-8 text-center'>
          {stats.map((stat, index) => (
            <div
              key={index}
              className='text-white'
              data-aos='zoom-in'
              data-aos-delay={index * 100}
            >
              <div className='text-5xl mb-2 flex justify-center'>
                <Icon icon={stat.icon} width={48} height={48} />
              </div>
              <div className='text-5xl font-bold mb-1'>{stat.number}</div>
              <div className='text-lg text-white/80'>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

**Steps:**
1. Create folder `src/app/components/Home/Stats/`
2. Create file with exact code above
3. Run `cmd /c "npx next build 2>&1"` to verify
4. Commit with: `feat: add Stats section with key metrics`
