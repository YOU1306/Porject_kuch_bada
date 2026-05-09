import type { Metadata } from 'next'
import Script from 'next/script'
import { Playfair_Display, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ChatWidget } from '@/components/chat/ChatWidget'

const playfairDisplay = Playfair_Display({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
})

const dmSans = DM_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://penrithexercisephysiology.com.au'),
  title: {
    default: 'Penrith Exercise Physiology | Move Better. Feel Stronger.',
    template: '%s | Penrith Exercise Physiology',
  },
  description: 'Penrith\'s accredited Exercise Physiologists in Cranebrook & Kingswood NSW. Back pain, injury rehab, NDIS, Medicare, chronic disease. 20% off initial consultations. Book online today.',
  keywords: ['exercise physiologist penrith', 'exercise physiology cranebrook', 'back pain treatment penrith', 'NDIS exercise physiology penrith', 'exercise physiology near me penrith nsw'],
  authors: [{ name: 'Penrith Exercise Physiology' }],
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    siteName: 'Penrith Exercise Physiology',
    title: 'Penrith Exercise Physiology | Move Better. Feel Stronger.',
    description: 'Penrith\'s accredited Exercise Physiologists — helping locals recover, move, and live better. Medicare, NDIS & private health accepted.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Penrith Exercise Physiology' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Penrith Exercise Physiology | Move Better. Feel Stronger.',
    description: 'Penrith\'s accredited Exercise Physiologists — helping locals recover, move, and live better.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Google tag (gtag.js) */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-CYN9M42VSC" />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-CYN9M42VSC');
          `}
        </Script>
      </head>
      {/* MODIFIED FOR BOOKING/FORM FIX - suppressHydrationWarning prevents browser extension attribute warnings */}
      <body
        className="min-h-screen flex flex-col bg-light-bg text-dark antialiased"
        style={{ fontFamily: 'var(--font-body)' }}
        suppressHydrationWarning
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <ChatWidget />

        {/* LocalBusiness JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'MedicalBusiness',
              name: 'Penrith Exercise Physiology',
              url: 'https://penrithexercisephysiology.com.au',
              telephone: '7827160351',
              email: 'moitraaryak@gmail.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '111 Andrews Rd',
                addressLocality: 'Cranebrook',
                addressRegion: 'NSW',
                postalCode: '2749',
                addressCountry: 'AU',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: -33.7307951,
                longitude: 150.7061868,
              },
              openingHours: ['Mo-Fr 07:00-19:00', 'Sa 08:00-13:00'],
              priceRange: '$$',
              medicalSpecialty: 'Exercise Physiology',
              hasMap: 'https://maps.google.com/?q=111+Andrews+Rd+Cranebrook+NSW+2749',
              sameAs: [
                'https://www.facebook.com/penrithexercisephysiology/',
                'https://www.instagram.com/penrithexercisephysiology/',
              ],
            }).replace(/</g, '\\u003c'),
          }}
        />
      </body>
    </html>
  )
}
