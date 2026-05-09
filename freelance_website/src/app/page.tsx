import { HeroSection } from '@/components/home/HeroSection'
import { StatsBar } from '@/components/home/StatsBar'
import { ServicesGrid } from '@/components/home/ServicesGrid'
import { HowItWorks } from '@/components/home/HowItWorks'
import { OfferBanner } from '@/components/home/OfferBanner'
import { TestimonialsCarousel } from '@/components/home/TestimonialsCarousel'
import { TeamSection } from '@/components/home/TeamSection'
import { LocationsSection } from '@/components/home/LocationsSection'
import { FaqPreview } from '@/components/home/FaqPreview'
import { BlogPreview } from '@/components/home/BlogPreview'
import { FinalCta } from '@/components/home/FinalCta'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ServicesGrid />
      <HowItWorks />
      <OfferBanner />
      <TestimonialsCarousel />
      <TeamSection />
      <LocationsSection />
      <FaqPreview />
      <BlogPreview />
      <FinalCta />
    </>
  )
}
