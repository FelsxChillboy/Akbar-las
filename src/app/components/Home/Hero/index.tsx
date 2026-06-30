'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

const M = motion.div as React.ComponentType<any>

const Hero = () => {
  return (
    <section id='home-section' className='bg-gray-50 pt-24 lg:pt-32'>
      <div className='container xl:pt-7 pt-16'>
        <M
          className='grid grid-cols-1 lg:grid-cols-12 items-center'
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className='lg:col-span-6'>
            <h1 className='font-semibold mb-5 text-black lg:text-start text-center sm:leading-20 leading-16'>
              Bengkel Las Terpercaya & Berkualitas
            </h1>
            <p className='text-black/55 text-lg font-normal mb-10 lg:text-start text-center'>
              Bengkel Akbar Las yang mengutamakan kualitas hasil kerja, ketelitian, dan kepuasan pelanggan. Didukung tenaga ahli berpengalaman serta penggunaan material terbaik, kami siap memberikan solusi konstruksi dan pengelasan yang kuat, rapi, dan tahan lama. 
            </p>
            <div className='flex flex-col sm:flex-row gap-5 items-center justify-center lg:justify-start'>
              <Link href='/#services'>
                <button className='text-xl font-medium rounded-full text-white py-3 px-8 bg-primary hover:text-primary border border-primary hover:bg-transparent hover:cursor-pointer transition ease-in-out duration-300'>
                  Layanan
                </button>
              </Link>
              <Link href='/#contact'>
                <button className='text-xl border border-primary rounded-full font-medium py-3 px-8 text-primary hover:text-white hover:bg-primary hover:cursor-pointer transition ease-in-out duration-300'>
                  Kontak Kami
                </button>
              </Link>
            </div>
          </div>
          <div className='lg:col-span-6 flex justify-center relative overflow-hidden'>
            <div className='flex bg-white p-2 gap-5 items-center bottom-2 left-2 sm:bottom-10 sm:left-10 rounded-xl absolute'>
              <Image
                src={'/images/hero/welder.webp'}
                alt='welder-image'
                width={50}
                height={50}
              />
              <p className='text-lg font-normal'>
                18 tahun <br /> pengalaman welding
              </p>
            </div>
            <Image
              src='/images/hero/Hero_las.webp'
              alt='Bengkel Akbar Las - Hero Image'
              width={500}
              height={250}
              className='max-w-full h-auto'
            />
          </div>
        </M>
      </div>
    </section>
  )
}

export default Hero
