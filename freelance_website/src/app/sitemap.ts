import { MetadataRoute } from 'next'
import { services } from '@/data/services'
import { siteConfig } from '@/lib/config'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url

  const staticPages: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/services',
    '/book',
    '/locations',
    '/blog',
    '/faq',
    '/kingswood-waitlist',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  }))

  const blogPages: MetadataRoute.Sitemap = [
    '5-exercises-chronic-lower-back-pain',
    'exercise-physiology-vs-physiotherapy',
    'ndis-exercise-physiology-what-youre-entitled-to',
  ].map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticPages, ...servicePages, ...blogPages]
}
