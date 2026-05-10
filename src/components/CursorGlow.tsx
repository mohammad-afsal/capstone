import { useEffect, useRef, memo, useCallback } from 'react'

function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>()
  const mousePos = useRef({ x: 0, y: 0 })
  const currentPos = useRef({ x: 0, y: 0 })
  const isVisible = useRef(false)

  const animate = useCallback(() => {
    if (!glowRef.current) return

    // Smooth lerp for performance
    const lerp = 0.1
    currentPos.current.x += (mousePos.current.x - currentPos.current.x) * lerp
    currentPos.current.y += (mousePos.current.y - currentPos.current.y) * lerp

    // Use transform for GPU acceleration
    glowRef.current.style.transform = `translate3d(${currentPos.current.x - 200}px, ${currentPos.current.y - 200}px, 0)`
    glowRef.current.style.opacity = isVisible.current ? '0.08' : '0'

    rafRef.current = requestAnimationFrame(animate)
  }, [])

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    // Check if touch device - skip cursor glow
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) return

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
      if (!isVisible.current) {
        isVisible.current = true
        currentPos.current = { x: e.clientX, y: e.clientY }
      }
    }

    const handleMouseLeave = () => {
      isVisible.current = false
    }

    const handleMouseEnter = () => {
      isVisible.current = true
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.body.addEventListener('mouseleave', handleMouseLeave)
    document.body.addEventListener('mouseenter', handleMouseEnter)

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
      document.body.removeEventListener('mouseenter', handleMouseEnter)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [animate])

  return (
    <div
      ref={glowRef}
      className="fixed pointer-events-none z-30 w-[400px] h-[400px] rounded-full opacity-0 will-change-transform"
      style={{
        background: 'radial-gradient(circle, rgba(255, 176, 15, 0.4) 0%, transparent 70%)',
      }}
    />
  )
}

export default memo(CursorGlow)
