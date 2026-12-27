'use client'

import { useId, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const CardFlip = ({
  label,
  CardFront,
  CardBack,
}: {
  label: string
  CardFront: ReactNode
  CardBack: ReactNode
}) => {
  const [isFlipped, setIsFlipped] = useState(false)
  const reduceMotion = useReducedMotion()
  const detailsId = useId()

  return (
    <button
      type="button"
      className="flip-card relative h-[210px] w-[195px] max-w-full shrink-0 rounded-md sm:h-[210px] sm:w-[min(195px,calc((100vw-8rem)/9))] [&_svg]:size-full"
      aria-pressed={isFlipped}
      aria-controls={detailsId}
      onClick={() => setIsFlipped((value) => !value)}
    >
      <span className="sr-only">
        {isFlipped ? `Hide details for ${label}` : `Show details for ${label}`}
      </span>
      <motion.div
        className="flip-card-inner size-full"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.35 }}
      >
        <div
          className="flip-card-front size-full overflow-hidden"
          aria-hidden={isFlipped}
        >
          {CardFront}
        </div>
        <div
          id={detailsId}
          className="flip-card-back size-full rounded-2xl border bg-white bg-cover p-1"
          aria-hidden={!isFlipped}
        >
          <div className="size-full rounded-xl bg-linear-to-tr from-red-950 to-orange-600 p-1">
            <div className="flex size-full flex-col items-center justify-center overflow-hidden rounded-md bg-white p-2 text-center text-lg text-slate-900">
              {CardBack}
            </div>
          </div>
        </div>
      </motion.div>
    </button>
  )
}

export default CardFlip
