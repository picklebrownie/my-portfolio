'use client'

import { useEffect } from 'react'
import { useAnimation, motion, useReducedMotion } from 'framer-motion'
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
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) {
      controls.set('visible')
      return
    }
    if (inView) {
      controls.start('visible')
    }
  }, [controls, inView, reduceMotion])

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial={reduceMotion ? 'visible' : 'hidden'}
      variants={variants}
      className={className}
      whileHover={reduceMotion ? undefined : { scale: 1.1 }}
      aria-hidden="true"
    >
      <Lightbulb className="size-20 md:size-[150px]" width={150} height={150} />
    </motion.div>
  )
}
