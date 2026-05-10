import { memo, useMemo } from 'react'

// Memoized star component for performance
const Star = memo(({ style }: { style: React.CSSProperties }) => (
  <div
    className="absolute w-[2px] h-[2px] bg-white/30 rounded-full"
    style={style}
  />
))
Star.displayName = 'Star'

// Generate stars once with deterministic positions
function generateStars(count: number, seed: number = 1) {
  const stars: { top: string; left: string; opacity: number; animationDelay: string }[] = []
  for (let i = 0; i < count; i++) {
    const pseudoRandom = (n: number) => {
      const x = Math.sin(seed * 9999 + n * 9301 + 49297) * 233280
      return x - Math.floor(x)
    }
    stars.push({
      top: `${pseudoRandom(i * 3) * 100}%`,
      left: `${pseudoRandom(i * 3 + 1) * 100}%`,
      opacity: 0.2 + pseudoRandom(i * 3 + 2) * 0.4,
      animationDelay: `${pseudoRandom(i * 3 + 3) * 3}s`,
    })
  }
  return stars
}

interface BackgroundEffectsProps {
  variant?: 'hero' | 'section'
}

function BackgroundEffects({ variant = 'section' }: BackgroundEffectsProps) {
  const stars = useMemo(() => generateStars(variant === 'hero' ? 60 : 30, variant === 'hero' ? 1 : 2), [variant])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Curvy Lines - SVG for crisp rendering */}
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Primary curved line */}
        <path
          d="M-100 600 Q 200 400, 500 500 T 900 400 T 1300 500 T 1700 400"
          stroke="url(#gradient1)"
          strokeWidth="1"
          strokeOpacity="0.15"
          fill="none"
        />
        {/* Secondary curved line */}
        <path
          d="M-100 700 Q 300 500, 600 600 T 1000 500 T 1400 600 T 1800 500"
          stroke="url(#gradient1)"
          strokeWidth="1"
          strokeOpacity="0.1"
          fill="none"
        />
        {/* Tertiary curved line - upper */}
        <path
          d="M-100 200 Q 250 350, 550 250 T 950 350 T 1350 250 T 1750 350"
          stroke="url(#gradient2)"
          strokeWidth="1"
          strokeOpacity="0.12"
          fill="none"
        />
        {/* Fourth curved line */}
        <path
          d="M-100 300 Q 350 150, 650 300 T 1050 150 T 1450 300 T 1850 150"
          stroke="url(#gradient2)"
          strokeWidth="0.5"
          strokeOpacity="0.08"
          fill="none"
        />
        
        {/* Gradients */}
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFB00F" stopOpacity="0" />
            <stop offset="30%" stopColor="#FFB00F" stopOpacity="1" />
            <stop offset="70%" stopColor="#FF4D00" stopOpacity="1" />
            <stop offset="100%" stopColor="#FF4D00" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF4D00" stopOpacity="0" />
            <stop offset="40%" stopColor="#FFB00F" stopOpacity="1" />
            <stop offset="60%" stopColor="#FFB00F" stopOpacity="1" />
            <stop offset="100%" stopColor="#FFB00F" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Star Sprinkles - using CSS animation instead of Framer Motion for performance */}
      {stars.map((star, i) => (
        <div
          key={i}
          className="absolute w-[2px] h-[2px] bg-white rounded-full animate-twinkle"
          style={{
            top: star.top,
            left: star.left,
            opacity: star.opacity,
            animationDelay: star.animationDelay,
          }}
        />
      ))}

      {/* Subtle ambient glow - static, no animation */}
      <div
        className="absolute w-[800px] h-[800px] rounded-full blur-3xl opacity-[0.03]"
        style={{
          background: 'radial-gradient(circle, #FFB00F 0%, transparent 70%)',
          top: '-20%',
          right: '-10%',
        }}
      />
    </div>
  )
}

export default memo(BackgroundEffects)
