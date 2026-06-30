'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const M = motion.div as React.ComponentType<any>
import { FeaturesType } from '@/app/types/features'
import FeaturesSkeleton from '../../Skeleton/Features'

const Features = () => {
  const [features, setFeatures] = useState<FeaturesType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/data')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setFeatures(data.ServicesData)
      } catch (error) {
        console.error('Error fetching services:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <section id='services'>
      <div className='container'>
        <div className='text-center mb-14'>
          <p className='text-primary text-lg font-normal tracking-widest uppercase'>
            Layanan Kami
          </p>
          <h2 className='font-semibold lg:max-w-60% mx-auto mt-3'>
            Solusi Pengelasan Profesional untuk Kebutuhan Anda
          </h2>
        </div>
        <M
          className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-6 sm:gap-y-16 lg:gap-y-28 gap-x-6 mt-12 sm:mt-24'
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-100px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <FeaturesSkeleton key={i} />
              ))
              : features.map((items, i) => (
                <M
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 50 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                  }}
                  className='p-4 sm:p-6 lg:p-8 relative rounded-3xl bg-linear-to-b from-primary/10 to-white shadow-md hover:scale-105 transition duration-300 ease-in-out hover:cursor-pointer'>
                  <div className='rounded-full flex justify-center sm:absolute sm:-top-[30%] lg:-top-[35%] sm:left-1/2 sm:-translate-x-1/2 w-2/3 sm:w-2/3 mb-4 sm:mb-0'>
                    <Image
                      src={items.imgSrc}
                      alt={items.imgSrc}
                      width={510}
                      height={400}
                      className='w-full h-auto'
                    />
                  </div>
                  <p className='text-2xl text-black font-semibold text-center sm:mt-16'>
                    {items.heading}
                  </p>
                  <p className='text-base font-normal text-black/50 text-center mt-2 leading-6'>
                    {items.subheading}
                  </p>
                </M>
              ))}
        </M>
      </div>
    </section>
  )
}

export default Features
