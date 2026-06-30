import Image from 'next/image'
import Link from 'next/link'

const Logo: React.FC = () => {
  return (
    <Link href='/' className='flex items-center gap-4'>
      <Image
        src='/images/Logo/Logo_akbar_las.webp'
        alt='Bengkel Akbar Las'
        width={117}
        height={34}
        className='w-20 h-auto object-contain'
        quality={100}
      />
      <p className='text-black text-2xl font-semibold '>Akbar Las</p>
    </Link>
  )
}

export default Logo
