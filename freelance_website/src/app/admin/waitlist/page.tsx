'use client'

import { useEffect, useState } from 'react'

interface WaitlistEntry {
  id: string
  firstName: string
  email: string
  notified: boolean
  createdAt: string
}

export default function AdminWaitlistPage() {
  const [entries, setEntries] = useState<WaitlistEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/waitlist')
      .then((r) => r.json())
      .then((data) => { setEntries(data.entries || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const sendNotifications = async () => {
    if (!confirm('Send opening email to all waitlist subscribers?')) return
    await fetch('/api/admin/waitlist/notify', { method: 'POST' })
    setEntries((prev) => prev.map((e) => ({ ...e, notified: true })))
    alert('Notifications sent!')
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-dark">Kingswood Waitlist</h2>
          <p className="text-sm text-muted">{entries.length} people waiting</p>
        </div>
        <button onClick={sendNotifications} className="bg-accent hover:bg-accent-dark text-dark px-4 py-2 rounded-lg text-sm font-semibold transition-all btn-press">
          Send Opening Email to All
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-muted">Loading...</div>
        ) : entries.length === 0 ? (
          <div className="p-8 text-center text-muted">No waitlist signups yet.</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-4 py-3 font-semibold text-dark">Name</th>
                <th className="text-left px-4 py-3 font-semibold text-dark">Email</th>
                <th className="text-left px-4 py-3 font-semibold text-dark">Date</th>
                <th className="text-left px-4 py-3 font-semibold text-dark">Notified</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-dark">{entry.firstName}</td>
                  <td className="px-4 py-3 text-muted">{entry.email}</td>
                  <td className="px-4 py-3 text-muted text-xs">{new Date(entry.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${entry.notified ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                      {entry.notified ? 'Yes' : 'No'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
