'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

export function WaitlistForm() {
  const [form, setForm] = useState({ firstName: '', email: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      setSubmitted(true)
    } catch {
      alert('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 text-center">
        <CheckCircle2 className="w-6 h-6 text-accent mx-auto mb-2" />
        <p className="text-accent-dark font-semibold text-sm">You&apos;re on the list!</p>
        <p className="text-xs text-muted mt-1">We&apos;ll email you when we open.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="text"
        placeholder="First name"
        required
        value={form.firstName}
        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
        aria-label="First name"
      />
      <input
        type="email"
        placeholder="Email address"
        required
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
        aria-label="Email"
      />
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary hover:bg-primary-dark text-white py-2.5 rounded-lg text-sm font-semibold transition-all btn-press disabled:opacity-50"
      >
        {loading ? 'Joining...' : 'Notify Me When We Open'}
      </button>
    </form>
  )
}
