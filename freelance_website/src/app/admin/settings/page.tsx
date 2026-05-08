'use client'

import { useState, useEffect } from 'react'

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    spotsRemaining: 20,
    offerExpiryDate: '2026-06-17',
    phoneNumber: '7827160351',
    showCountdown: true,
    testMode: true,
  })

  useEffect(() => {
    fetch('/api/admin/settings')
      .then(res => res.json())
      .then(data => {
        if (data && !data.error) {
          setSettings(prev => ({ ...prev, ...data }))
        }
      })
      .catch(console.error)
  }, [])
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch {
      alert('Failed to save')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-dark">Site Settings</h2>

      <div className="bg-white rounded-xl p-6 border border-gray-100 space-y-5">
        <div>
          <label className="block text-sm font-medium text-dark mb-1">Spots Remaining</label>
          <input
            type="number"
            value={settings.spotsRemaining}
            onChange={(e) => setSettings({ ...settings, spotsRemaining: parseInt(e.target.value) || 0 })}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-dark mb-1">Offer Expiry Date</label>
          <input
            type="date"
            value={settings.offerExpiryDate}
            onChange={(e) => setSettings({ ...settings, offerExpiryDate: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-dark mb-1">Phone Number</label>
          <input
            type="text"
            value={settings.phoneNumber}
            onChange={(e) => setSettings({ ...settings, phoneNumber: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="showCountdown"
            checked={settings.showCountdown}
            onChange={(e) => setSettings({ ...settings, showCountdown: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
          />
          <label htmlFor="showCountdown" className="text-sm text-dark">Show countdown timer on homepage</label>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="testMode"
            checked={settings.testMode}
            onChange={(e) => setSettings({ ...settings, testMode: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500 ring-offset-1"
          />
          <label htmlFor="testMode" className="text-sm font-semibold text-amber-600">
            Enable Test Mode (Routes all emails/SMS to developer safely)
          </label>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-all btn-press disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
          {saved && <span className="text-sm text-accent font-semibold">✓ Saved</span>}
        </div>
      </div>
    </div>
  )
}
