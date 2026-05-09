/**
 * Centralized Site Configuration
 * All business values, contact details, and site metadata are defined here.
 * Environment variables are used for production overrides.
 */

// Environment validation helpers
function requireEnv(key: string, defaultValue?: string): string {
  const value = process.env[key] || defaultValue
  if (!value && process.env.NODE_ENV === 'production') {
    throw new Error(`Missing required environment variable: ${key}`)
  }
  return value || ''
}

function requireEnvProd(key: string): string {
  const value = process.env[key]
  if (!value && process.env.NODE_ENV === 'production') {
    throw new Error(`Missing required environment variable in production: ${key}`)
  }
  return value || ''
}

// MODIFIED FOR BOOKING/FORM FIX - Contact details updated
// Site Metadata
export const siteConfig = {
  name: 'Penrith Exercise Physiology',
  tagline: 'Evidence‑based exercise physiology for chronic conditions, rehabilitation & athletic performance.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://penrithexercisephysiology.com.au',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '123@gmail.com',
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+61 412 847 593',
  locale: 'en_AU',
  
  // Contact Information - using direct values to avoid circular reference
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '123@gmail.com',
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+61 412 847 593',
  },
  
  // Locations
  locations: {
    cranebrook: {
      name: 'Cranebrook',
      address: '111 Andrews Rd (inside SnapFitness)',
      suburb: 'Cranebrook',
      state: 'NSW',
      postcode: '2749',
      // MODIFIED FOR BOOKING/FORM FIX - Updated phone number
      phone: process.env.NEXT_PUBLIC_SITE_PHONE || '+61 412 847 593',
      hours: {
        weekday: '7:00am – 7:00pm',
        saturday: '8:00am – 1:00pm',
        sunday: 'Closed',
      },
      geo: {
        lat: -33.7307951,
        lng: 150.7061868,
      },
    },
    kingswood: {
      name: 'Kingswood',
      address: 'Level 3 Suite 5 (Wellshare), Cnr Parker St & Barber Avenue',
      suburb: 'Kingswood',
      state: 'NSW',
      postcode: '2747',
      venue: 'Nepean Health Hub',
      status: 'opening_soon' as const,
    },
  },
  
  // Social Links
  social: {
    facebook: 'https://www.facebook.com/penrithexercisephysiology/',
    instagram: 'https://www.instagram.com/penrithexercisephysiology/',
  },
  
  // Accreditation
  accreditation: {
    essa: true,
    ndis: true,
    medicare: true,
  },
  
  // Opening Special
  openingSpecial: {
    discount: 20,
    offerText: '20% off your initial consultation',
  },
  
  // Business Hours (for schema.org)
  openingHours: ['Mo-Fr 07:00-19:00', 'Sa 08:00-13:00'],
  priceRange: '$$',
} as const

// Admin Configuration
export const adminConfig = {
  // These MUST be set in production - no fallbacks
  jwtSecret: () => requireEnvProd('JWT_SECRET'),
  adminPassword: () => requireEnvProd('ADMIN_PASSWORD'),
  cronSecret: () => requireEnvProd('CRON_SECRET'),
  adminEmail: () => requireEnv('ADMIN_EMAIL', siteConfig.email),
  
  // Cookie settings
  cookie: {
    name: 'admin_jwt',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    maxAge: 60 * 60 * 24, // 24 hours
  },
}

// Email Configuration
export const emailConfig = {
  fromName: siteConfig.name,
  fromEmail: () => requireEnv('RESEND_FROM_EMAIL', siteConfig.email),
  replyTo: siteConfig.email,
  
  // Test mode - when true, emails route to admin instead of intended recipients
  isTestMode: () => {
    const envMode = process.env.TEST_MODE === 'true'
    return envMode
  },
  
  // Fallback email when in test mode
  testModeRecipient: () => adminConfig.adminEmail(),
}

// SMS Configuration
export const smsConfig = {
  testModeRecipient: () => adminConfig.adminEmail().replace(/@.+$/, '') || siteConfig.phone,
}

// Rate Limiting Configuration
export const rateLimitConfig = {
  leads: { limit: 5, window: '1 m' as const },
  waitlist: { limit: 3, window: '1 m' as const },
  aiChat: { limit: 10, window: '1 m' as const },
  admin: { limit: 20, window: '1 m' as const },
  generic: { limit: 60, window: '1 m' as const },
}

// Security Headers
export const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
}

// Export helper for team data (can be overridden via env for real data)
export const teamConfig = {
  // TODO: Replace with real team data when available
  // Set NEXT_PUBLIC_TEAM_JSON to override with real profiles
  members: (() => {
    try {
      const envTeam = process.env.NEXT_PUBLIC_TEAM_JSON
      if (envTeam) {
        return JSON.parse(envTeam)
      }
    } catch {
      console.warn('Failed to parse NEXT_PUBLIC_TEAM_JSON')
    }
    
    // Default placeholder profiles with clear TODO markers
    return [
      {
        id: 'ep-001',
        name: '[TODO: Add Real Name]',
        title: 'Senior Exercise Physiologist',
        credentials: 'AEP, ESSA Accredited, BSc, MSc Clinical EP',
        bio: '[TODO: Add real bio - 8+ years clinical experience in musculoskeletal rehabilitation and chronic disease management]',
        image: null,
        placeholder: true,
      },
      {
        id: 'ep-002',
        name: '[TODO: Add Real Name]',
        title: 'Exercise Physiologist',
        credentials: 'AEP, ESSA Accredited, BSc Exercise & Sports Science',
        bio: '[TODO: Add real bio - Specialises in sports rehabilitation, NDIS support]',
        image: null,
        placeholder: true,
      },
      {
        id: 'ep-003',
        name: '[TODO: Add Real Name]',
        title: 'Exercise Physiologist',
        credentials: 'AEP, ESSA Accredited, BExSc',
        bio: '[TODO: Add real bio - Research background in pain science]',
        image: null,
        placeholder: true,
      },
    ]
  })(),
}

// Google Analytics
export const analyticsConfig = {
  gtagId: process.env.NEXT_PUBLIC_GTAG_ID || 'G-CYN9M42VSC',
}
