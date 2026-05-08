'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { services } from '@/data/services'
import { CheckCircle2 } from 'lucide-react'

const bookingSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  service: z.string().optional(),
  location: z.string().optional(),
  timePreference: z.string().optional(),
  source: z.string().optional(),
  message: z.string().optional(),
})

type BookingFormData = z.infer<typeof bookingSchema>

export function BookingForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  })

  const onSubmit = async (data: BookingFormData) => {
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setIsSubmitted(true)
      } else {
        alert('Something went wrong. Please try again or call us.')
      }
    } catch {
      alert('Something went wrong. Please try again or call us.')
    }
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-accent/10 mx-auto mb-4 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-xl font-bold text-dark mb-2">Thank You!</h3>
        <p className="text-muted leading-relaxed max-w-sm mx-auto">
          We&apos;ve received your enquiry. Our team will call you within 2 hours to confirm your appointment.
        </p>
        <p className="text-sm text-muted mt-4">Check your email for a confirmation.</p>
      </div>
    )
  }

  const fieldClass = 'w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white'
  const labelClass = 'block text-sm font-medium text-dark mb-1'
  const errorClass = 'text-xs text-red-500 mt-1'

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="firstName" className={labelClass}>First Name *</label>
          <input id="firstName" {...register('firstName')} className={fieldClass} />
          {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
        </div>
        <div>
          <label htmlFor="lastName" className={labelClass}>Last Name *</label>
          <input id="lastName" {...register('lastName')} className={fieldClass} />
          {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>Email *</label>
        <input id="email" type="email" {...register('email')} className={fieldClass} />
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>Phone</label>
        <input id="phone" type="tel" {...register('phone')} className={fieldClass} />
      </div>

      <div>
        <label htmlFor="service" className={labelClass}>Service</label>
        <select id="service" {...register('service')} className={fieldClass}>
          <option value="">Select a service...</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>{s.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="location" className={labelClass}>Preferred Location</label>
          <select id="location" {...register('location')} className={fieldClass}>
            <option value="">Select...</option>
            <option value="cranebrook">Cranebrook</option>
            <option value="kingswood">Kingswood (Opening Soon)</option>
          </select>
        </div>
        <div>
          <label htmlFor="timePreference" className={labelClass}>Preferred Time</label>
          <select id="timePreference" {...register('timePreference')} className={fieldClass}>
            <option value="">Select...</option>
            <option value="morning">Morning</option>
            <option value="afternoon">Afternoon</option>
            <option value="evening">Evening</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="source" className={labelClass}>How did you hear about us?</label>
        <select id="source" {...register('source')} className={fieldClass}>
          <option value="">Select...</option>
          <option value="google">Google Search</option>
          <option value="facebook">Facebook</option>
          <option value="instagram">Instagram</option>
          <option value="gp-referral">GP Referral</option>
          <option value="friend-family">Friend / Family</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Message (optional)</label>
        <textarea id="message" rows={3} {...register('message')} className={fieldClass} />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition-all btn-press disabled:opacity-50"
      >
        {isSubmitting ? 'Sending...' : 'Submit Enquiry'}
      </button>
    </form>
  )
}
