import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ReactNode } from 'react'

interface GradientButtonProps {
  children: ReactNode
  to?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  className?: string
}

export default function GradientButton({
  children,
  to,
  onClick,
  variant = 'primary',
  className = '',
}: GradientButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold transition-all duration-300'

  const variantClasses =
    variant === 'primary'
      ? 'text-black bg-gradient-to-r from-[#FFB00F] to-[#FF4D00] hover:shadow-lg hover:shadow-[#FFB00F]/30'
      : 'text-white border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/30'

  const content = (
    <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
    </motion.span>
  )

  if (to) {
    return <Link to={to}>{content}</Link>
  }

  return <button onClick={onClick}>{content}</button>
}
