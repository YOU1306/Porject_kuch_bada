# Blog Images

This folder is for blog post featured images.

## Current Setup

The blog is currently using **Unsplash** placeholder images:

| Blog Post | Current Image | Recommended Replacement |
|-----------|--------------|------------------------|
| 5 Exercises for Chronic Lower Back Pain | Woman stretching (Unsplash) | Person doing back exercises, yoga pose, or physiotherapy session |
| Exercise Physiology vs Physiotherapy | Gym equipment (Unsplash) | Clinic setting, exercise equipment, or professional consultation |
| NDIS and Exercise Physiology | Group fitness (Unsplash) | Inclusive fitness, community support, or NDIS-related imagery |

## How to Add Your Own Images

### Option 1: Local Images (Recommended for Production)

1. Add your images to this folder: `/public/images/blog/`
2. Update the blog posts in:
   - `src/app/blog/page.tsx`
   - `src/components/home/BlogPreview.tsx`

3. Change the image URLs from:
   ```typescript
   image: 'https://images.unsplash.com/photo-...'
   ```
   To:
   ```typescript
   image: '/images/blog/your-image-name.jpg'
   ```

### Option 2: Keep Using Unsplash

The current Unsplash images are production-ready and free to use. They're already configured in `next.config.ts`.

### Image Requirements

- **Size**: 800x400px minimum (16:9 ratio)
- **Format**: JPG or WebP
- **File size**: Under 200KB for fast loading
- **Alt text**: Descriptive for accessibility

### Suggested Image Sources

1. **Hire a photographer** - Take photos of your clinic, equipment, and staff
2. **Stock photos** - iStock, Shutterstock, Adobe Stock
3. **Free stock** - Unsplash, Pexels, Pixabay
4. **ESSA** - Exercise & Sports Science Australia may have approved imagery

## Next.js Image Optimization

The blog uses Next.js `<Image>` component with:
- Automatic WebP/AVIF format conversion
- Lazy loading
- Responsive sizing
- Gradient overlay for text readability
