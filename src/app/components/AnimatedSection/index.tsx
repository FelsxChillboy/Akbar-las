'use client'
import { motion } from 'framer-motion'

type Direction = 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in'

function getAnimation(direction: Direction, delay: number) {
  const duration = 0.6
  switch (direction) {
    case 'fade-up':
      return { hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0, transition: { duration, delay } } }
    case 'fade-down':
      return { hidden: { opacity: 0, y: -60 }, visible: { opacity: 1, y: 0, transition: { duration, delay } } }
    case 'fade-left':
      return { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0, transition: { duration, delay } } }
    case 'fade-right':
      return { hidden: { opacity: 0, x: 60 }, visible: { opacity: 1, x: 0, transition: { duration, delay } } }
    case 'zoom-in':
      return { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay } } }
  }
}

export default function AnimatedSection({
  children,
  direction = 'fade-up',
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  direction?: Direction
  delay?: number
  className?: string
}) {
  const anim = getAnimation(direction, delay)

  const MotionDiv = motion.div as React.ComponentType<any>

  return (
    <MotionDiv
      initial={anim.hidden}
      whileInView={anim.visible}
      viewport={{ once: true, margin: '-100px' }}
      className={className}
    >
      {children}
    </MotionDiv>
  )
}
