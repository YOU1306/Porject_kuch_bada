'use client'

import { useEffect, useState } from 'react'
import { getTimeRemaining } from '@/lib/utils'

interface CountdownTimerProps {
  expiryDate: string
  variant?: 'hero' | 'banner'
}

export function CountdownTimer({ expiryDate, variant = 'hero' }: CountdownTimerProps) {
  const [mounted, setMounted] = useState(false)
  const [time, setTime] = useState(getTimeRemaining(expiryDate))

  useEffect(() => {
    setMounted(true)
    const timer = setInterval(() => {
      setTime(getTimeRemaining(expiryDate))
    }, 1000)
    return () => clearInterval(timer)
  }, [expiryDate])

  if (!mounted) {
    // Return empty but exact shaped skeleton to prevent layout shift
    return <div className="h-[76px] sm:h-[88px] opacity-0" />
  }

  if (time.total <= 0) {
    return <p className="text-sm text-muted">Offer has ended</p>
  }

  const blocks = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Mins', value: time.minutes },
    { label: 'Secs', value: time.seconds },
  ]

  const isHero = variant === 'hero'

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {blocks.map((block, i) => (
        <div key={block.label} className="flex items-center gap-2 sm:gap-3">
          <div className="text-center">
            <div
              className={`rounded-lg font-bold tabular-nums ${
                isHero
                  ? 'bg-white/15 backdrop-blur-md text-white w-14 h-14 sm:w-16 sm:h-16 text-xl sm:text-2xl'
                  : 'bg-dark text-white w-12 h-12 sm:w-14 sm:h-14 text-lg sm:text-xl'
              } flex items-center justify-center`}
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {String(block.value).padStart(2, '0')}
            </div>
            <p className={`text-xs mt-1 ${isHero ? 'text-white/70' : 'text-dark/60'}`}>
              {block.label}
            </p>
          </div>
          {i < blocks.length - 1 && (
            <span className={`text-xl font-bold ${isHero ? 'text-white/50' : 'text-dark/30'} -mt-4`}>
              :
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
