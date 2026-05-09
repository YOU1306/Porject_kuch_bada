# Penrith Exercise Physiology Website

A production-ready Next.js 16 website for an ESSA-accredited exercise physiology practice in Penrith, NSW.

## Tech Stack

- **Framework**: Next.js 16.2.6 with App Router
- **Language**: TypeScript 5 (strict mode)
- **Database**: PostgreSQL with Prisma ORM 7.7.0
- **Styling**: Tailwind CSS 4
- **UI**: React 19, Radix UI, Framer Motion
- **Auth**: JWT with Jose
- **Rate Limiting**: Upstash Redis
- **Background Jobs**: Upstash QStash
- **Email**: Resend
- **SMS**: Twilio
- **AI Chat**: Google Gemini
- **Logging**: Pino

## Prerequisites

- Node.js 18+ (LTS recommended)
- PostgreSQL 14+ (local or cloud)
- npm or yarn

## Environment Setup

1. Copy the environment template:
   ```bash
   cp env.example.template .env
   ```

2. Fill in all required environment variables:
   - `DATABASE_URL` - PostgreSQL connection string
   - `JWT_SECRET` - Random string for JWT signing (min 32 chars)
   - `ADMIN_PASSWORD` - Secure password for admin panel
   - `CRON_SECRET` - Secret for cron job authentication
   - `RESEND_API_KEY` - Resend API key for emails
   - `RESEND_FROM_EMAIL` - Verified sender email
   - `TWILIO_ACCOUNT_SID` - Twilio account SID
   - `TWILIO_AUTH_TOKEN` - Twilio auth token
   - `TWILIO_PHONE_NUMBER` - Twilio phone number
   - `UPSTASH_REDIS_REST_URL` - Upstash Redis URL
   - `UPSTASH_REDIS_REST_TOKEN` - Upstash Redis token
   - `QSTASH_TOKEN` - Upstash QStash token
   - `QSTASH_URL` - QStash endpoint URL
   - `GEMINI_API_KEY` - Google Gemini API key

3. Optional variables:
   - `TEST_MODE=true` - Routes all emails/SMS to admin
   - `LOG_LEVEL=info` - Set logging level
   - `NEXT_PUBLIC_GTAG_ID` - Google Analytics ID

## Installation

```bash
npm install
```

## Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed initial data (optional)
npx prisma db seed
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Production Build

```bash
# Type check
npm run type-check

# Lint
npm run lint

# Build
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── api/            # API Routes
│   ├── admin/          # Admin dashboard
│   ├── book/           # Booking page
│   ├── locations/      # Locations page
│   ├── privacy/        # Privacy policy
│   ├── terms/          # Terms of service
│   └── ...
├── components/         # React components
│   ├── home/          # Home page sections
│   ├── layout/        # Layout components
│   └── ui/            # Reusable UI components
├── lib/               # Utilities and configs
│   ├── config.ts      # Centralized site config
│   ├── prisma.ts      # Database client
│   ├── email.ts       # Email utilities
│   ├── sms.ts         # SMS utilities
│   ├── logger.ts      # Logging
│   └── ...
├── data/              # Static data
└── types/             # TypeScript types
```

## Key Features

- **Secure Admin Panel**: JWT-based authentication, rate limiting
- **Form Protection**: Honeypot fields, duplicate prevention, consent checkboxes
- **AI Chat**: Google Gemini integration with moderation and timeout
- **Email/SMS**: Automated confirmations, nurture sequences, weekly digests
- **Background Jobs**: QStash-powered async processing
- **Rate Limiting**: Redis-based protection against abuse
- **SEO**: Dynamic sitemap, OG images, structured data
- **Privacy Compliant**: GDPR-ready forms with consent tracking

## Security Hardening

- No hardcoded credentials (all env-based)
- JWT tokens with secure cookie settings
- Rate limiting on all API routes
- Honeypot protection on forms
- Input validation with Zod
- Security headers (CSP, HSTS, etc.)
- Protected cron endpoints

## Cron Jobs

Set up these cron jobs in your hosting platform:

- `/api/cron/weekly-digest` - Weekly admin report (Monday 9am)
- `/api/cron/nurture` - Lead nurture sequences (daily)
- `/api/cron/maintenance` - Cleanup old logs (weekly)

All cron endpoints require `CRON_SECRET` in Authorization header.

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repo to Vercel
2. Set all environment variables in Vercel dashboard
3. Deploy

### Self-Hosted

```bash
# Build
npm run build

# Start with PM2 or similar
npm start
```

## Customization

Site configuration is centralized in `src/lib/config.ts`:

- Business details (name, phone, email, address)
- Locations and hours
- Social media links
- Opening special details
- Team member data (set `NEXT_PUBLIC_TEAM_JSON` env var)

## Monitoring

- Logs use structured JSON format via Pino
- Health endpoint: `/api/health`
- Admin weekly digest emails
- Chat logging for AI analytics

## Support

For issues or questions:
- Email: admin@penrithexercisephysiology.com.au
- Phone: 7827160351

## License

Proprietary - All rights reserved by Penrith Exercise Physiology
