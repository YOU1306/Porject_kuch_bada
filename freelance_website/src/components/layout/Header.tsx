// MODIFIED FOR BOOKING/FORM FIX - Updated phone number and tel: link
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// Australian phone number - should match siteConfig
const CONTACT_PHONE = '+61 412 847 593'
const CONTACT_PHONE_HREF = 'tel:+61412847593'

const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/locations', label: 'Locations' },
  { href: '/blog', label: 'Blog' },
  { href: '/faq', label: 'FAQ' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" aria-label="Penrith Exercise Physiology Home">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-lg" style={{ fontFamily: 'var(--font-display)' }}>
              PEP
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-dark leading-tight">Penrith Exercise</p>
              <p className="text-sm font-bold text-primary leading-tight">Physiology</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-dark hover:text-primary transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side: Phone + CTA */}
          <div className="flex items-center gap-3">
            {/* MODIFIED FOR BOOKING/FORM FIX - Proper tel: link with Australian number */}
            <a
              href={CONTACT_PHONE_HREF}
              className="hidden md:flex items-center gap-1.5 text-sm text-muted hover:text-primary transition-colors"
              aria-label={`Call us at ${CONTACT_PHONE}`}
            >
              <Phone className="w-4 h-4" />
              <span>{CONTACT_PHONE}</span>
            </a>
            <Link
              href="/book"
              className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 btn-press shadow-md hover:shadow-lg"
            >
              Book Now
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2 text-dark hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 text-base font-medium text-dark hover:text-primary hover:bg-light-bg rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              {/* MODIFIED FOR BOOKING/FORM FIX - Mobile phone link with proper tel: format */}
              <a
                href={CONTACT_PHONE_HREF}
                className="flex items-center gap-2 px-4 py-3 text-base font-medium text-muted hover:text-primary transition-colors"
              >
                <Phone className="w-5 h-5" />
                {CONTACT_PHONE}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
