'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export default function BookFade({ children }: { children: ReactNode }) {
  return (
    <motion.div
      animate={{ opacity: 1 }}
      initial={{ opacity: 0.1 }}
      transition={{ duration: 2 }}
    >
      {children}
    </motion.div>
  )
}
