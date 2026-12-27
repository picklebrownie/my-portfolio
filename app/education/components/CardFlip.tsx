import { useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'

const CardFlip = ({
  CardFront,
  CardBack,
}: {
  CardFront: ReactNode
  CardBack: ReactNode
}) => {
  const [isFlipped, setIsFlipped] = useState(false)
  const [, setIsAnimating] = useState(false)

  function handleFlip() {
    // if (!isAnimating) {
    setIsFlipped(!isFlipped)
    setIsAnimating(true)
    // }
  }

  return (
    <div
      className="flip-card h-[210px] w-[195px] cursor-pointer rounded-md"
      // onClick={handleFlip}
      onMouseEnter={handleFlip}
      onMouseLeave={handleFlip}
    >
      <motion.div
        className="flip-card-inner h-full w-full"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 360 }}
        transition={{ duration: 0.2 }}
        onAnimationComplete={() => setIsAnimating(false)}
      >
        <div className="flip-card-front h-full w-full">{CardFront}</div>

        <div className="flip-card-back h-full w-full rounded-2xl border-[1px] bg-white bg-cover p-1">
          <div className="h-full w-full rounded-xl bg-black bg-linear-to-tr from-red-950 to-orange-600 p-1">
            <div className="flex h-full w-full flex-col items-center justify-center rounded-md bg-white text-center text-lg">
              {CardBack}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default CardFlip
