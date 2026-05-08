'use client'

import { useEffect, useState } from 'react'
import { Users, Clock, TrendingUp, Target } from 'lucide-react'

interface Stats {
  totalLeads: number
  newThisWeek: number
  waitlistCount: number
  spotsRemaining: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ totalLeads: 0, newThisWeek: 0, waitlistCount: 0, spotsRemaining: 20 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((r) => r.json())
      .then((data) => { setStats(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const cards = [
    { label: 'Total Leads', value: stats.totalLeads, icon: Users, color: 'bg-primary/10 text-primary' },
    { label: 'New This Week', value: stats.newThisWeek, icon: TrendingUp, color: 'bg-accent/10 text-accent-dark' },
    { label: 'Waitlist Signups', value: stats.waitlistCount, icon: Clock, color: 'bg-warm/10 text-warm-dark' },
    { label: 'Spots Remaining', value: stats.spotsRemaining, icon: Target, color: 'bg-primary/10 text-primary' },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <div key={card.label} className="bg-white rounded-xl p-5 border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg ${card.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-2xl font-bold text-dark" style={{ fontFamily: 'var(--font-mono)' }}>
                {loading ? '—' : card.value}
              </p>
              <p className="text-xs text-muted mt-1">{card.label}</p>
            </div>
          )
        })}
      </div>

      {/* Quick info */}
      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <h2 className="font-bold text-dark mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <a href="/admin/leads" className="p-4 bg-light-bg rounded-lg hover:bg-primary/5 transition-colors text-center">
            <p className="text-sm font-semibold text-dark">View All Leads</p>
            <p className="text-xs text-muted">Manage enquiries</p>
          </a>
          <a href="/admin/waitlist" className="p-4 bg-light-bg rounded-lg hover:bg-primary/5 transition-colors text-center">
            <p className="text-sm font-semibold text-dark">Waitlist</p>
            <p className="text-xs text-muted">Send notifications</p>
          </a>
          <a href="/admin/settings" className="p-4 bg-light-bg rounded-lg hover:bg-primary/5 transition-colors text-center">
            <p className="text-sm font-semibold text-dark">Settings</p>
            <p className="text-xs text-muted">Update site config</p>
          </a>
        </div>
      </div>
    </div>
  )
}
