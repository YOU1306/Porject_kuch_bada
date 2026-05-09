'use client'

import { useEffect, useRef, useState } from 'react'

interface CountUpNumberProps {
  end: number
  suffix?: string
  prefix?: string
  duration?: number
  decimals?: number
}

export function CountUpNumber({ end, suffix = '', prefix = '', duration = 2000, decimals = 0 }: CountUpNumberProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const startTime = performance.now()

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)

            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            const currentValue = Math.round(eased * end * Math.pow(10, decimals)) / Math.pow(10, decimals)

            setCount(currentValue)

            if (progress < 1) {
              requestAnimationFrame(animate)
            }
          }

          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [end, duration, decimals])

  return (
    <span ref={ref} className="tabular-nums" style={{ fontFamily: 'var(--font-mono)' }}>
      {prefix}{decimals > 0 ? count.toFixed(decimals) : count}{suffix}
    </span>
  )
}
