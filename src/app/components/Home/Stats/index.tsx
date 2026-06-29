'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'

const M = motion.div as React.ComponentType<any>

const stats = [
  { number: '18+', label: 'Tahun Pengalaman', icon: 'mdi:trophy' },
  { number: '500+', label: 'Project Terselesaikan', icon: 'mdi:star' },
  { number: '300+', label: 'Pelanggan Puas', icon: 'mdi:heart' },
  { number: '10+', label: 'Teknisi Ahli', icon: 'mdi:account-hard-hat' },
]

export default function Stats() {
  return (
    <section className='bg-primary py-16'>
      <div className='container mx-auto px-4'>
        <M
          className='grid grid-cols-2 md:grid-cols-4 gap-8 text-center'
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-100px' }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {stats.map((stat, index) => (
            <M
              key={index}
              className='text-white'
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
              }}
            >
              <div className='text-5xl mb-2 flex justify-center'>
                <Icon icon={stat.icon} width={48} height={48} />
              </div>
              <div className='text-5xl font-bold mb-1'>{stat.number}</div>
              <div className='text-lg text-white/80'>{stat.label}</div>
            </M>
          ))}
        </M>
      </div>
    </section>
  )
}
