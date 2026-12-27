'use client'

import { useEffect } from 'react'
import { useAnimation, motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Lightbulb from '@/components/icons/Lightbulb'

const variants = {
  visible: { opacity: 1, scale: 1, transition: { duration: 1.5 } },
  hidden: { opacity: 0, scale: 0 },
}

export default function LightbulbAnimation({
  className,
}: {
  className?: string
}) {
  const controls = useAnimation()
  const [ref, inView] = useInView()

  useEffect(() => {
    if (inView) {
      controls.start('visible')
    }
  }, [controls, inView])

  return (
    <div ref={ref} className={className} aria-hidden="true">
      <motion.div
        animate={controls}
        initial="hidden"
        variants={variants}
        whileHover={{ scale: 1.1 }}
      >
        <Lightbulb width={150} height={150} />
      </motion.div>
    </div>
  )
}
