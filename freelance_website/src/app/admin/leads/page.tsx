'use client'

import { useEffect, useState } from 'react'

interface Lead {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string | null
  service: string | null
  status: string
  createdAt: string
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/leads')
      .then((r) => r.json())
      .then((data) => { setLeads(data.leads || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const updateStatus = async (id: string, status: string) => {
    await fetch('/api/admin/leads', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    })
    setLeads((prev) => prev.map((l) => l.id === id ? { ...l, status } : l))
  }

  const exportCsv = () => {
    const headers = ['Name', 'Email', 'Phone', 'Service', 'Status', 'Date']
    const rows = leads.map((l) => [
      `${l.firstName} ${l.lastName}`, l.email, l.phone || '', l.service || '', l.status,
      new Date(l.createdAt).toLocaleDateString(),
    ])
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'leads.csv'
    a.click()
  }

  const statusColors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-800',
    contacted: 'bg-yellow-100 text-yellow-800',
    booked: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-600',
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-dark">All Leads</h2>
        <button onClick={exportCsv} className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all btn-press">
          Export CSV
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-muted">Loading...</div>
        ) : leads.length === 0 ? (
          <div className="p-8 text-center text-muted">No leads yet. They&apos;ll appear here when patients submit the booking form.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-4 py-3 font-semibold text-dark">Name</th>
                  <th className="text-left px-4 py-3 font-semibold text-dark">Email</th>
                  <th className="text-left px-4 py-3 font-semibold text-dark hidden md:table-cell">Phone</th>
                  <th className="text-left px-4 py-3 font-semibold text-dark hidden lg:table-cell">Service</th>
                  <th className="text-left px-4 py-3 font-semibold text-dark">Status</th>
                  <th className="text-left px-4 py-3 font-semibold text-dark hidden sm:table-cell">Date</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-dark">{lead.firstName} {lead.lastName}</td>
                    <td className="px-4 py-3 text-muted">{lead.email}</td>
                    <td className="px-4 py-3 text-muted hidden md:table-cell">{lead.phone || '—'}</td>
                    <td className="px-4 py-3 text-muted hidden lg:table-cell">{lead.service || '—'}</td>
                    <td className="px-4 py-3">
                      <select
                        value={lead.status}
                        onChange={(e) => updateStatus(lead.id, e.target.value)}
                        className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColors[lead.status] || statusColors.new}`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="booked">Booked</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-muted text-xs hidden sm:table-cell">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
