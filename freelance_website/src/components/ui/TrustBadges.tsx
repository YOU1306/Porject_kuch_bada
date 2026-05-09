// MODIFIED FOR BOOKING/FORM FIX - Better color coordination for dark variant
import { Shield } from 'lucide-react'

const badges = [
  { label: 'Medicare Accepted', lightColor: 'bg-[#0F4C81]/10 text-[#0F4C81]', darkColor: 'bg-[#00B4D8]/20 text-[#48CAE4]' },
  { label: 'NDIS Registered', lightColor: 'bg-[#00B4D8]/10 text-[#0096C7]', darkColor: 'bg-[#00B4D8]/20 text-[#48CAE4]' },
  { label: 'Workers Comp', lightColor: 'bg-[#FF6B6B]/10 text-[#EE5A5A]', darkColor: 'bg-[#FF6B6B]/20 text-[#FF8E53]' },
  { label: 'Private Health', lightColor: 'bg-[#0F4C81]/10 text-[#0F4C81]', darkColor: 'bg-[#00B4D8]/20 text-[#48CAE4]' },
]

export function TrustBadges({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-3">
      {badges.map((badge) => (
        <div
          key={badge.label}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
            variant === 'dark'
              ? `${badge.darkColor} border border-white/10`
              : badge.lightColor
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          {badge.label}
        </div>
      ))}
    </div>
  )
}
