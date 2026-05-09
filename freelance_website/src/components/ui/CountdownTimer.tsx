'use client'

import { useEffect, useState, useCallback } from 'react'
import { getTimeRemaining } from '@/lib/utils'

interface CountdownTimerProps {
  expiryDate: string
  variant?: 'hero' | 'banner'
}

export function CountdownTimer({ expiryDate, variant = 'hero' }: CountdownTimerProps) {
  const [mounted, setMounted] = useState(false)
  const [time, setTime] = useState(() => getTimeRemaining(expiryDate))

  // Memoize the time calculation to avoid recreating on every render
  const updateTime = useCallback(() => {
    setTime(getTimeRemaining(expiryDate))
  }, [expiryDate])

  useEffect(() => {
    setMounted(true)
    // Initial calculation
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [updateTime])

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
            {/* MODIFIED FOR BOOKING/FORM FIX - Better countdown styling with cyan accent */}
            <div
              className={`rounded-xl font-bold tabular-nums shadow-lg ${
                isHero
                  ? 'bg-[#0F172A]/60 backdrop-blur-md border border-[#00B4D8]/30 text-white w-14 h-14 sm:w-16 sm:h-16 text-xl sm:text-2xl'
                  : 'bg-[#0F172A] text-white w-12 h-12 sm:w-14 sm:h-14 text-lg sm:text-xl'
              } flex items-center justify-center`}
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {String(block.value).padStart(2, '0')}
            </div>
            <p className={`text-xs mt-2 font-medium tracking-wide ${isHero ? 'text-[#94A3B8]' : 'text-dark/60'}`}>
              {block.label}
            </p>
          </div>
          {i < blocks.length - 1 && (
            <span className={`text-xl font-bold ${isHero ? 'text-[#00B4D8]/60' : 'text-dark/30'} -mt-4`}>
              :
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
