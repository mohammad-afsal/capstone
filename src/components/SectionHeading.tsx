import { ReactNode } from 'react'

interface SectionHeadingProps {
  children: ReactNode
  subtitle?: string
  centered?: boolean
  className?: string
}

export default function SectionHeading({
  children,
  subtitle,
  centered = true,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {subtitle && (
        <span className="text-[#FFB00F] font-medium text-sm tracking-wider uppercase mb-4 block">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 flex items-center gap-6 justify-center flex-wrap">
        <span className="hidden sm:block h-px w-16 bg-gradient-to-r from-transparent to-[#FFB00F]/50" />
        <span>{children}</span>
        <span className="hidden sm:block h-px w-16 bg-gradient-to-l from-transparent to-[#FFB00F]/50" />
      </h2>
    </div>
  )
}
