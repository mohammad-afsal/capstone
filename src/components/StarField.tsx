import { memo, useMemo } from 'react'

// Generate stars with deterministic positions
function generateStars(count: number, seed: number = 1) {
  const stars: { 
    top: string
    left: string
    size: number
    opacity: number
    animationDelay: string
    animationDuration: string
  }[] = []
  
  for (let i = 0; i < count; i++) {
    const pseudoRandom = (n: number) => {
      const x = Math.sin(seed * 9999 + n * 9301 + 49297) * 233280
      return x - Math.floor(x)
    }
    
    // Vary star sizes: mostly small (1-2px), some medium (3px)
    const sizeRand = pseudoRandom(i * 5 + 4)
    const size = sizeRand > 0.9 ? 3 : sizeRand > 0.6 ? 2 : 1
    
    stars.push({
      top: `${pseudoRandom(i * 5) * 100}%`,
      left: `${pseudoRandom(i * 5 + 1) * 100}%`,
      size,
      opacity: 0.3 + pseudoRandom(i * 5 + 2) * 0.5, // Higher base opacity (0.3-0.8)
      animationDelay: `${pseudoRandom(i * 5 + 3) * 4}s`,
      animationDuration: `${2 + pseudoRandom(i * 5 + 4) * 3}s`, // 2-5s duration
    })
  }
  return stars
}

function StarField() {
  // Generate 120 stars spread across the entire viewport
  const stars = useMemo(() => generateStars(120, 42), [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((star, i) => (
        <div
          key={i}
          className="absolute rounded-full animate-twinkle"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.size > 2 
              ? 'rgba(255, 176, 15, 0.6)' // Larger stars have warm tint
              : `rgba(255, 255, 255, ${star.opacity})`,
            boxShadow: star.size > 2 
              ? '0 0 6px rgba(255, 176, 15, 0.4)' // Glow for larger stars
              : star.size > 1 
                ? '0 0 3px rgba(255, 255, 255, 0.3)'
                : 'none',
            animationDelay: star.animationDelay,
            animationDuration: star.animationDuration,
          }}
        />
      ))}
      
      {/* Subtle gradient overlay to add depth */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          background: 'radial-gradient(ellipse at 30% 20%, rgba(255, 176, 15, 1) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(255, 77, 0, 1) 0%, transparent 50%)'
        }}
      />
    </div>
  )
}

export default memo(StarField)
