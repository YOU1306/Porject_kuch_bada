// MODIFIED FOR BOOKING/FORM FIX - Added blog images with Unsplash placeholders
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Health Tips & Blog',
  description: 'Read expert health tips and insights from Penrith Exercise Physiology. Articles on back pain, Medicare, NDIS, sports recovery, and more.',
}

// Blog post data with Unsplash placeholder images
// Replace these with your own images in /public/images/blog/
const blogPosts = [
  {
    slug: '5-exercises-chronic-lower-back-pain',
    title: '5 Exercises for Chronic Lower Back Pain (That Actually Work)',
    excerpt: 'Discover evidence-based exercises recommended by Exercise Physiologists to manage and reduce chronic lower back pain effectively. These simple movements can be done at home.',
    category: 'Pain Management',
    date: 'April 10, 2026',
    // Unsplash: person doing back stretching exercise
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=400&fit=crop',
    // Fallback gradient if image fails to load
    gradient: 'from-blue-500/20 to-teal-500/20',
  },
  {
    slug: 'exercise-physiology-vs-physiotherapy',
    title: 'How Exercise Physiology Differs from Physiotherapy',
    excerpt: 'Understanding the key differences between these two allied health professions and when to see each one for optimal results. A guide for patients in Penrith.',
    category: 'Education',
    date: 'April 5, 2026',
    // Unsplash: medical/educational setting with equipment
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop',
    gradient: 'from-purple-500/20 to-pink-500/20',
  },
  {
    slug: 'ndis-exercise-physiology-what-youre-entitled-to',
    title: "NDIS and Exercise Physiology: What You're Entitled To",
    excerpt: 'A comprehensive guide to accessing Exercise Physiology services through the NDIS, including funding categories, eligibility criteria, and how to get started.',
    category: 'NDIS',
    date: 'March 28, 2026',
    // Unsplash: inclusive fitness/community support
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=400&fit=crop',
    gradient: 'from-green-500/20 to-emerald-500/20',
  },
]

export default function BlogPage() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Health Tips & Insights
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Expert advice from our team of accredited Exercise Physiologists in Penrith.
          </p>
        </div>
      </section>

      <section className="section-pad bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block bg-white rounded-xl overflow-hidden border border-gray-100 card-hover"
              >
                {/* MODIFIED FOR BOOKING/FORM FIX - Added blog post images with Next.js Image */}
                <div className={`h-48 bg-gradient-to-br ${post.gradient} relative overflow-hidden`}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={post.slug === '5-exercises-chronic-lower-back-pain'}
                  />
                  {/* Gradient overlay for better text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
                    {post.category}
                  </span>
                  <h2 className="font-bold text-dark mb-2 group-hover:text-primary transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed mb-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted">{post.date}</span>
                    <span className="text-sm font-semibold text-primary inline-flex items-center gap-1">
                      Read More <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
