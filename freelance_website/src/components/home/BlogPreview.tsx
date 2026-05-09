// MODIFIED FOR BOOKING/FORM FIX - Added real blog images
'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { SectionWrapper, StaggerContainer, StaggerItem } from '@/components/ui/SectionWrapper'

// Blog posts with Unsplash images
const blogPosts = [
  {
    slug: '5-exercises-chronic-lower-back-pain',
    title: '5 Exercises for Chronic Lower Back Pain (That Actually Work)',
    excerpt: 'Discover evidence-based exercises recommended by Exercise Physiologists to manage and reduce chronic lower back pain effectively.',
    category: 'Pain Management',
    date: 'April 10, 2026',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=400&fit=crop',
    gradient: 'from-blue-500/20 to-teal-500/20',
  },
  {
    slug: 'exercise-physiology-vs-physiotherapy',
    title: 'How Exercise Physiology Differs from Physiotherapy',
    excerpt: 'Understanding the key differences between these two allied health professions and when to see each one for optimal results.',
    category: 'Education',
    date: 'April 5, 2026',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop',
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
  {
    slug: 'ndis-exercise-physiology-what-youre-entitled-to',
    title: "NDIS and Exercise Physiology: What You're Entitled To",
    excerpt: 'A comprehensive guide to accessing Exercise Physiology services through the NDIS, including funding categories and eligibility.',
    category: 'NDIS',
    date: 'March 28, 2026',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=400&fit=crop',
    gradient: 'from-green-500/20 to-emerald-500/20',
  },
]

export function BlogPreview() {
  return (
    <SectionWrapper className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">
            Health Tips & Insights
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Expert advice and information from our team of Exercise Physiologists.
          </p>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <StaggerItem key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block bg-light-bg rounded-xl overflow-hidden border border-gray-100 card-hover"
              >
                {/* MODIFIED FOR BOOKING/FORM FIX - Added real blog images with Next.js Image */}
                <div className={`h-48 bg-gradient-to-br ${post.gradient} relative overflow-hidden`}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
                    {post.category}
                  </span>
                  <h3 className="font-bold text-dark mb-2 group-hover:text-primary transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-3 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted">{post.date}</span>
                    <span className="text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      Read More <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            View All Articles →
          </Link>
        </div>
      </div>
    </SectionWrapper>
  )
}
