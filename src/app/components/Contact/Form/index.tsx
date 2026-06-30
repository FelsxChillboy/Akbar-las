'use client'
import React from 'react'
import { useState, useEffect } from 'react'
import AnimatedSection from '@/app/components/AnimatedSection'

const ContactForm = () => {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    phnumber: '',
    service: '',
    waktu: '',
    deskripsi: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [showThanks, setShowThanks] = useState(false)
  const [loader, setLoader] = useState(false)
  const [isFormValid, setIsFormValid] = useState(false)

  useEffect(() => {
    const isValid = Object.values(formData).every(
      (value) => value.trim() !== ''
    )
    setIsFormValid(isValid)
  }, [formData])
  const handleChange = (e: any) => {
    const { name, value } = e.target
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }))
  }
  const reset = () => {
    formData.fullname = ''
    formData.email = ''
    formData.phnumber = ''
    formData.service = ''
    formData.waktu = ''
    formData.deskripsi = ''
  }
  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setLoader(true)

    fetch('https://formsubmit.co/ajax/bhainirav772@gmail.com', {
      method: 'POST',
      headers: { 'Content-type': 'application/json' },
      body: JSON.stringify({
        NamaLengkap: formData.fullname,
        Email: formData.email,
        NomorWA: formData.phnumber,
        Layanan: formData.service,
        WaktuPengerjaan: formData.waktu,
        Deskripsi: formData.deskripsi,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setSubmitted(true)
          setShowThanks(true)
          reset()

          setTimeout(() => {
            setShowThanks(false)
          }, 5000)
        }

        reset()
      })
      .catch((error) => {
        setLoader(false)
        console.log(error.message)
      })
  }
  return (
    <section id='contact' className='scroll-mt-20'>
      <div className='container'>
        <p className='text-primary text-lg font-normal mb-3 tracking-widest uppercase text-center'>
            Hubungi Kami
          </p>
        <h2 className='mb-9 font-bold tracking-tight text-center'>
          Konsultasi & Pemesanan
        </h2>
        <AnimatedSection direction='fade-up'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 items-start'>
          <div className='relative border p-4 sm:px-6 sm:py-2 rounded-3xl'>
            <form
              onSubmit={handleSubmit}
              className='flex flex-wrap w-full m-auto justify-between'>
              <div className='sm:flex gap-6 w-full'>
                <div className='mx-0 my-2.5 flex-1'>
                  <label htmlFor='fname' className='pb-3 inline-block text-base'>
                    Nama Lengkap
                  </label>
                  <input
                    id='fname'
                    type='text'
                    name='fullname'
                    value={formData.fullname}
                    onChange={handleChange}
                    placeholder='Masukkan nama lengkap'
                    className='w-full text-base px-4 rounded-2xl py-2.5 border-solid border transition-all duration-500 focus:border-primary focus:outline-0'
                  />
                </div>
                <div className='mx-0 my-2.5 flex-1'>
                  <label htmlFor='email' className='pb-3 inline-block text-base'>
                    Email
                  </label>
                  <input
                    id='email'
                    type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    placeholder='email@example.com'
                    className='w-full text-base px-4 rounded-2xl py-2.5 border-solid border transition-all duration-500 focus:border-primary focus:outline-0'
                  />
                </div>
                <div className='mx-0 my-2.5 flex-1'>
                  <label
                    htmlFor='Phnumber'
                    className='pb-3 inline-block text-base'>
                    Nomor WA
                  </label>
                  <input
                    id='Phnumber'
                    type='tel'
                    name='phnumber'
                    placeholder='08xxxxxxxxxx'
                    value={formData.phnumber}
                    onChange={handleChange}
                    className='w-full text-base px-4 rounded-2xl py-2.5 border-solid border transition-all duration-500 focus:border-primary focus:outline-0'
                  />
                </div>
              </div>
              <div className='sm:flex gap-6 w-full'>              
                <div className='mx-0 my-2.5 flex-1'>
                  <label htmlFor='service' className='pb-3 inline-block text-base'>
                    Layanan
                  </label>
                  <select
                    name='service'
                    id='service'
                    value={formData.service}
                    onChange={handleChange}
                    className='w-full text-base px-4 rounded-2xl py-2.5 border-solid border transition-all duration-500 focus:border-primary focus:outline-0'>
                    <option value=''>Pilih Layanan</option>
                    <option value='Las SMAW'>Las SMAW</option>
                    <option value='Las MIG/MAG'>Las MIG/MAG</option>
                    <option value='Perbaikan & Perawatan'>Perbaikan & Perawatan</option>
                    <option value='Lainnya'>Lainnya</option>
                  </select>
                </div>
                <div className='mx-0 my-2.5 flex-1'>
                  <label htmlFor='waktu' className='pb-3 inline-block text-base'>
                    Waktu Pengerjaan
                  </label>
                  <select
                    name='waktu'
                    id='waktu'
                    value={formData.waktu}
                    onChange={handleChange}
                    className='w-full text-base px-4 rounded-2xl py-2.5 border-solid border transition-all duration-500 focus:border-primary focus:outline-0'>
                    <option value=''>Pilih Waktu</option>
                    <option value='Segera'>Segera</option>
                    <option value='1 Minggu'>1 Minggu</option>
                    <option value='1 Bulan'>1 Bulan</option>
                    <option value='Fleksibel'>Fleksibel</option>
                  </select>
                </div>
              </div>
              <div className='w-full mx-0 my-2.5 flex-1'>
                <label htmlFor='message' className='text-base inline-block'>
                  Deskripsi Pekerjaan
                </label>
                <textarea
                  id='message'
                  name='deskripsi'
                  value={formData.deskripsi}
                  onChange={handleChange}
                  className='w-full mt-2 rounded-2xl px-5 py-3 border-solid border transition-all duration-500 focus:border-primary focus:outline-0'
                  placeholder='Jelaskan detail pekerjaan yang ingin dilakukan...'></textarea>
              </div>
              <div className='mx-0 my-2.5 w-full'>
                <button
                  type='submit'
                  disabled={!isFormValid || loader}
                  className={`border leading-none px-6 text-lg font-medium py-4 rounded-full 
                      ${
                        !isFormValid || loader
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-primary border-primary text-white hover:bg-transparent hover:text-primary cursor-pointer'
                      }`}>
                  Kirim Konsultasi
                </button>
              </div>
            </form>
            {showThanks && (
              <div className='text-white bg-primary rounded-lg px-4 py-3 text-sm sm:text-base fixed bottom-4 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:max-w-md z-50 flex items-center gap-2 shadow-lg'>
                Terima kasih! Pesanan Anda akan segera kami proses.
                <div className='w-3 h-3 rounded-full animate-spin border-2 border-solid border-white border-t-transparent shrink-0'></div>
              </div>
            )}
          </div>
          <div className='relative w-full h-full min-h-[300px] rounded-3xl overflow-hidden border'>
            <iframe
              src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.6459522121986!2d106.6779069!3d-6.1781251!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f98af53da711%3A0xe6bb616f58ff25b0!2sAkbar%20las!5e0!3m2!1sid!2sid!4v1782800033716!5m2!1sid!2sid'
              width='100%'
              height='100%'
              style={{ border: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
              allowFullScreen
              loading='lazy'
              referrerPolicy='strict-origin-when-cross-origin'
              title='Lokasi Bengkel Akbar Las'
            />
          </div>
        </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

export default ContactForm
