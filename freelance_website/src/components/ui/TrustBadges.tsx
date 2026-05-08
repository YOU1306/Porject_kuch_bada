import { Shield } from 'lucide-react'

const badges = [
  { label: 'Medicare Accepted', color: 'bg-primary/10 text-primary' },
  { label: 'NDIS Registered', color: 'bg-accent/10 text-accent-dark' },
  { label: 'Workers Comp', color: 'bg-warm/10 text-warm-dark' },
  { label: 'Private Health', color: 'bg-primary/10 text-primary' },
]

export function TrustBadges({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-3">
      {badges.map((badge) => (
        <div
          key={badge.label}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
            variant === 'dark'
              ? 'bg-white/10 text-white/90'
              : badge.color
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          {badge.label}
        </div>
      ))}
    </div>
  )
}
