// MODIFIED FOR BOOKING/FORM FIX - Added phone validation with country selector
'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { services } from '@/data/services'
import { CheckCircle2 } from 'lucide-react'

// MODIFIED FOR BOOKING/FORM FIX - Country codes and phone validation
const COUNTRY_CODES = [
  { code: 'AU', name: 'Australia', dial: '+61', flag: '🇦🇺', minLength: 9, maxLength: 9, placeholder: '412 847 593' },
  { code: 'IN', name: 'India', dial: '+91', flag: '🇮🇳', minLength: 10, maxLength: 10, placeholder: '98765 43210' },
  { code: 'US', name: 'United States', dial: '+1', flag: '🇺🇸', minLength: 10, maxLength: 10, placeholder: '(555) 123-4567' },
] as const

type CountryCode = typeof COUNTRY_CODES[number]['code']

// MODIFIED FOR BOOKING/FORM FIX - Phone validation helper
function validatePhoneNumber(phone: string, countryCode: CountryCode): { valid: boolean; error?: string } {
  const country = COUNTRY_CODES.find(c => c.code === countryCode)
  if (!country) return { valid: false, error: 'Invalid country selected' }
  
  // Remove all non-digit characters
  const digitsOnly = phone.replace(/\D/g, '')
  
  if (digitsOnly.length === 0) {
    return { valid: true } // Phone is optional
  }
  
  if (digitsOnly.length < country.minLength) {
    return { valid: false, error: `Phone number too short (min ${country.minLength} digits)` }
  }
  
  if (digitsOnly.length > country.maxLength) {
    return { valid: false, error: `Phone number too long (max ${country.maxLength} digits)` }
  }
  
  return { valid: true }
}

// MODIFIED FOR BOOKING/FORM FIX - Normalize to E.164 format
function normalizeToE164(phone: string, countryCode: CountryCode): string {
  const country = COUNTRY_CODES.find(c => c.code === countryCode)
  if (!country) return phone
  
  const digitsOnly = phone.replace(/\D/g, '')
  if (digitsOnly.length === 0) return ''
  
  return `${country.dial}${digitsOnly}`
}

// MODIFIED FOR BOOKING/FORM FIX - Booking schema with phone validation
const bookingSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  countryCode: z.enum(['AU', 'IN', 'US']),
  service: z.string().optional(),
  location: z.string().optional(),
  timePreference: z.string().optional(),
  source: z.string().optional(),
  message: z.string().optional(),
  // Honeypot field - should be empty (bots often fill this)
  website: z.string().optional(),
  // Consent checkbox - required for GDPR/privacy compliance
  consent: z.boolean().refine((val) => val === true, {
    message: 'You must agree to be contacted regarding your enquiry',
  }),
})

type BookingFormData = z.infer<typeof bookingSchema>

export function BookingForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [selectedCountry, setSelectedCountry] = useState<CountryCode>('AU')
  const [phoneError, setPhoneError] = useState<string | null>(null)
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      consent: false,
      countryCode: 'AU',
    },
  })

  // MODIFIED FOR BOOKING/FORM FIX - Handle country change
  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCountry = e.target.value as CountryCode
    setSelectedCountry(newCountry)
    setValue('countryCode', newCountry)
    setPhoneError(null)
  }
  
  // MODIFIED FOR BOOKING/FORM FIX - Validate phone on change
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setValue('phone', value)
    
    if (value) {
      const validation = validatePhoneNumber(value, selectedCountry)
      setPhoneError(validation.error || null)
    } else {
      setPhoneError(null)
    }
  }

  const onSubmit = async (data: BookingFormData) => {
    setSubmitError(null)
    
    // Honeypot check - if filled, silently reject (likely a bot)
    if (data.website && data.website.length > 0) {
      // Silently fail for bots
      return
    }
    
    // MODIFIED FOR BOOKING/FORM FIX - Validate phone before submission
    if (data.phone) {
      const phoneValidation = validatePhoneNumber(data.phone, data.countryCode || 'AU')
      if (!phoneValidation.valid) {
        setPhoneError(phoneValidation.error || 'Invalid phone number')
        return
      }
      
      // Normalize phone to E.164 format for storage
      data.phone = normalizeToE164(data.phone, data.countryCode || 'AU')
    }
    
    // MODIFIED FOR BOOKING/FORM FIX - Debug logging
    console.log('Submitting form data:', { ...data, phone: data.phone?.substring(0, 6) + '...' })
    
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        // MODIFIED FOR BOOKING/FORM FIX - Better error display for debugging
        console.error('Form submission error:', errorData)
        if (res.status === 429) {
          setSubmitError('Too many requests. Please try again in a few minutes.')
        } else if (errorData.error === 'Duplicate enquiry') {
          setSubmitError('You have already submitted an enquiry. We will be in touch soon.')
        } else if (errorData.error === 'Validation error') {
          setSubmitError(`Validation error: ${errorData.details?.map((d: {path: string[]}) => d.path?.join('.')).join(', ') || 'Invalid data'}`)
        } else {
          setSubmitError(errorData.message || errorData.error || 'Something went wrong. Please try again or call us.')
        }
        return
      }
      
      setIsSubmitted(true)
    } catch {
      setSubmitError('Something went wrong. Please try again or call us.')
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
      {/* Honeypot field - hidden from users, visible to bots */}
      <div className="hidden" aria-hidden="true">
        <input 
          type="text" 
          {...register('website')} 
          tabIndex={-1} 
          autoComplete="off"
          aria-label="Leave this field empty"
        />
      </div>
      
      {/* Error display */}
      {submitError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-600">{submitError}</p>
        </div>
      )}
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

      {/* MODIFIED FOR BOOKING/FORM FIX - Phone with country selector */}
      <div>
        <label htmlFor="phone" className={labelClass}>Phone</label>
        {/* MODIFIED FOR BOOKING/FORM FIX - Improved layout with proper sizing */}
        <div className="grid grid-cols-[100px_1fr] gap-2">
          <select
            {...register('countryCode')}
            onChange={handleCountryChange}
            className={`${fieldClass} w-full`}
            aria-label="Country code"
          >
            {COUNTRY_CODES.map((country) => (
              <option key={country.code} value={country.code}>
                {country.flag} {country.dial}
              </option>
            ))}
          </select>
          <input
            id="phone"
            type="tel"
            {...register('phone')}
            onChange={handlePhoneChange}
            placeholder={COUNTRY_CODES.find(c => c.code === selectedCountry)?.placeholder}
            className={`${fieldClass} w-full min-w-0 ${phoneError ? 'border-red-300 focus:border-red-500 focus:ring-red-500/30' : ''}`}
          />
        </div>
        {phoneError && <p className={errorClass}>{phoneError}</p>}
        <p className="text-xs text-muted mt-1">
          {COUNTRY_CODES.find(c => c.code === selectedCountry)?.name} format ({COUNTRY_CODES.find(c => c.code === selectedCountry)?.minLength} digits)
        </p>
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

      {/* Consent checkbox */}
      <div className="flex items-start gap-3">
        <input
          id="consent"
          type="checkbox"
          {...register('consent')}
          className="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
        />
        <label htmlFor="consent" className="text-sm text-muted">
          I agree to be contacted by Penrith Exercise Physiology regarding my enquiry. 
          I understand my information will be handled in accordance with the{' '}
          <a href="/privacy" className="text-primary hover:underline" target="_blank">Privacy Policy</a>.
        </label>
      </div>
      {errors.consent && <p className={errorClass}>{errors.consent.message}</p>}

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
