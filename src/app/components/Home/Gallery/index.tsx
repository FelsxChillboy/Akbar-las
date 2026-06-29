'use client'
import Image from 'next/image'
import Masonry from 'react-masonry-css'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'

const M = motion.div as React.ComponentType<any>

type PortfolioItem = {
  src: string
  name: string
}

const Gallery = () => {
  const [items, setItems] = useState<PortfolioItem[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/data')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setItems(data.GalleryImagesData || [])
      } catch (error) {
        console.error('Error fetching portfolio:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  return (
    <section id='portfolio' className='scroll-mt-20'>
      <div className='container'>
        <div className='text-center'>
          <p className='text-primary text-lg font-normal mb-3 tracking-widest uppercase'>
            Portofolio Kami
          </p>
          <h2>Hasil Pekerjaan Terbaik Kami</h2>
        </div>
        <div className='my-16 px-6'>
          <M
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, margin: '-100px' }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
          <Masonry
            breakpointCols={{ default: 2, '700': 2, '500': 1 }}
            className='flex gap-6'
            columnClassName='masonry-column'
          >
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className='bg-gray-200 animate-pulse rounded-3xl mb-6 h-64' />
                ))
              : items.map((item, index) => (
                  <M
                    key={index}
                    variants={{
                      hidden: { opacity: 0, y: 40 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                    }}
                    className='overflow-hidden rounded-3xl mb-6 relative group'
                  >
                    <Image
                      src={item.src}
                      alt={item.name}
                      width={600}
                      height={500}
                      className='object-cover w-full h-full'
                      unoptimized
                    />
                    <div className='w-full h-full absolute bg-black/40 top-full group-hover:top-0 duration-500 lg:p-12 md:p-8 p-3.5 flex flex-col items-start lg:gap-8 gap-4 justify-end'>
                      <p className='text-white lg:text-2xl text-xl'>
                        {item.name}
                      </p>
                    </div>
                  </M>
                ))}
          </Masonry>
          </M>
        </div>
        <div className='flex justify-center'>
          <button
            className='px-6 py-2 border border-primary rounded-full text-base font-medium text-white bg-primary hover:bg-primary/20 hover:text-primary hover:cursor-pointer transition ease-in-out duration-300'
            onClick={openModal}
          >
            Lihat Portofolio Lengkap
          </button>
          {isModalOpen && (
            <div
              className='fixed top-0 left-0 w-full h-full bg-black/50 flex items-center justify-center z-50 px-4'
              onClick={closeModal}
            >
              <div
                className='relative mx-auto w-full max-w-2xl max-h-2/3 rounded-3xl px-4 pt-14 pb-8 text-center bg-white overflow-hidden'
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={closeModal}
                  className='absolute top-0 right-0 mr-4 mt-8 hover:cursor-pointer'
                >
                  <Icon
                    icon='material-symbols:close-rounded'
                    width={24}
                    height={24}
                    className='text-black hover:text-primary'
                  />
                </button>
                <p className='text-black text-2xl font-semibold mb-4'>
                  Portofolio Lengkap
                </p>
                <div className='max-h-[350px] overflow-y-auto'>
                  {items.map((item, index) => (
                    <div key={index} className='flex items-center gap-4 p-4 border-t text-left'>
                      <div className='w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0'>
                        <Image
                          src={item.src}
                          alt={item.name}
                          width={64}
                          height={64}
                          className='object-cover w-full h-full'
                          unoptimized
                        />
                      </div>
                      <p className='text-black font-medium'>{item.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Gallery
