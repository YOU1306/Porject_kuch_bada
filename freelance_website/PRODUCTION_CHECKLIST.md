# Production Readiness Checklist

## Critical Issues

### 1. Node.js Version (BLOCKING)
**Status:** ❌ FAILED  
**Error:** `Prisma only supports Node.js versions 20.19+, 22.12+, 24.0+`

**Fix:**
```bash
# Check current version
node --version

# If below 20.x, download and install Node.js 20 LTS from:
# https://nodejs.org/en/download/

# Or use nvm (recommended)
nvm install 20
nvm use 20
```

---

## Environment Variables Required

Create `.env` file from template:
```bash
cp env.example.template .env
```

### Required for Production:
- [ ] `DATABASE_URL` - PostgreSQL connection string
- [ ] `JWT_SECRET` - Min 32 character random string
- [ ] `ADMIN_PASSWORD` - Secure admin password
- [ ] `CRON_SECRET` - Secret for cron authentication
- [ ] `RESEND_API_KEY` - Resend email API key
- [ ] `RESEND_FROM_EMAIL` - Verified sender email
- [ ] `UPSTASH_REDIS_REST_URL` - Redis URL for rate limiting
- [ ] `UPSTASH_REDIS_REST_TOKEN` - Redis token

### Optional:
- [ ] `TEST_MODE=true` - Routes all emails/SMS to admin (recommended for testing)
- [ ] `LOG_LEVEL=info` - Logging level

---

## Post-Install Steps

After fixing Node.js version:

```bash
# 1. Clean install
rm -rf node_modules package-lock.json
npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Run database migrations
npx prisma migrate dev

# 4. Start development server
npm run dev
```

---

## Verification Commands

```bash
# TypeScript check
npx tsc --noEmit

# ESLint check
npm run lint

# Build test
npm run build
```

---

## Files Changed in Productionization

### Core Configuration:
- ✅ `package.json` - Prisma alignment, missing deps
- ✅ `src/lib/config.ts` - NEW: Centralized configuration
- ✅ `env.example.template` - NEW: Environment template
- ✅ `next.config.ts` - Turbopack root, security headers
- ✅ `prisma.config.ts` - Prisma 7 compatibility
- ✅ `src/proxy.ts` - NEW: Next 16 proxy (replaced middleware)
- ❌ `src/middleware.ts` - DELETED (migrated to proxy)

### Security & API:
- ✅ `src/app/api/auth/login/route.ts` - Removed fallback passwords
- ✅ `src/app/api/cron/maintenance/route.ts` - Added auth protection
- ✅ `src/app/api/cron/weekly-digest/route.ts` - Config-based email
- ✅ `src/app/api/cron/nurture/route.ts` - Fixed error types
- ✅ `src/app/api/leads/route.ts` - Duplicate detection, honeypot
- ✅ `src/app/api/ai-chat/route.ts` - Validation, timeout, moderation
- ✅ `src/app/api/jobs/process/route.ts` - Config-based email, logging

### Components & UI:
- ✅ `src/components/ui/button.tsx` - Fixed imports
- ✅ `src/components/ui/CountdownTimer.tsx` - Fixed ESLint warning
- ✅ `src/app/book/BookingForm.tsx` - Honeypot, consent, error handling

### Utilities:
- ✅ `src/lib/email.ts` - Config-based from address
- ✅ `src/lib/sms.ts` - Config-based test recipient, proper imports
- ✅ `src/lib/api-error.ts` - Removed explicit `any`
- ✅ `src/lib/logger.ts` - Fixed context type

### Content & SEO:
- ✅ `src/app/sitemap.ts` - Config-based URL
- ✅ `src/app/privacy/page.tsx` - NEW: Privacy policy
- ✅ `src/app/terms/page.tsx` - NEW: Terms of service
- ✅ `README.md` - Complete production documentation

---

## Remaining Hardcoded Values (Non-Critical)

These are in UI components and use the phone/email from config. They're acceptable as fallback values:

- `Header.tsx` - Phone number in CTA
- `Footer.tsx` - Contact information
- `ChatWidget.tsx` - Phone for chat fallback
- `FinalCta.tsx` - Phone in call-to-action
- `utils.ts` - SITE_PHONE constant
- `faqs.ts` - Email in FAQ answers

These should be updated to use `siteConfig.phone` and `siteConfig.email` when possible, but won't break the build.

---

## Testing Checklist

### Forms:
- [ ] Booking form submits successfully
- [ ] Waitlist form submits successfully
- [ ] Honeypot field is hidden from users
- [ ] Consent checkbox is required
- [ ] Duplicate submission prevention works

### Admin:
- [ ] Login requires ADMIN_PASSWORD env var
- [ ] JWT cookie is secure
- [ ] Rate limiting works on auth endpoint

### API:
- [ ] `/api/health` returns 200
- [ ] `/api/ai-chat` responds with timeout protection
- [ ] `/api/leads` enforces rate limiting

### Cron (via curl/Postman):
- [ ] `/api/cron/maintenance` requires Authorization header
- [ ] `/api/cron/weekly-digest` requires Authorization header

---

## Deployment

### Vercel:
1. Set all environment variables in dashboard
2. Ensure Node.js version is 20+ in project settings
3. Deploy

### Self-hosted:
```bash
npm run build
npm start
```

---

## Support

For issues:
1. Check Node.js version: `node --version` (must be 20+)
2. Verify all env vars are set
3. Check logs: `npm run dev` output
4. Review this checklist
