import { motion } from 'framer-motion'

interface DartButtonProps {
  onClick: () => void
  isThrowing: boolean
}

export default function DartButton({ onClick, isThrowing }: DartButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={isThrowing}
      whileHover={isThrowing ? {} : { scale: 1.06 }}
      whileTap={isThrowing ? {} : { scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      style={{
        background: 'linear-gradient(135deg, #ff6b6b, #2dd4bf)',
        boxShadow: isThrowing
          ? 'none'
          : '0 0 24px rgba(255,107,107,0.4), 0 0 48px rgba(45,212,191,0.2)',
      }}
      className="
        relative px-10 py-4 rounded-2xl
        text-white font-bold text-xl tracking-wide
        disabled:opacity-60 disabled:cursor-not-allowed
        transition-shadow duration-300
        cursor-pointer
      "
    >
      {isThrowing ? (
        <span className="flex items-center gap-3">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 0.6, ease: 'linear' }}
            className="inline-block"
          >
            🎯
          </motion.span>
          Throwing...
        </span>
      ) : (
        '🎯 Throw the dart!'
      )}
    </motion.button>
  )
}
