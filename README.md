# Digital Content Vault

> **QR-enabled digital publishing platform** — Connect physical publications to digital content with ownership verification and royalty tracking.

## Overview

Digital Content Vault is a platform that lets publishers embed unique QR codes in physical books, enabling readers to scan and unlock digital content while providing publishers with resale royalty tracking and piracy protection.

**Built on $0/mo free tiers:**
- **Vercel Hobby** — 100 GB bandwidth, 100 GB-hrs serverless
- **Supabase Free** — 500 MB DB, 1 GB storage, 50k MAU
- **Railway Hobby** — $5 credit/mo (~500 hrs), Redis included
- **Cloudflare R2 Free** — 10 GB storage overflow
- **Resend Free** — 3,000 emails/mo

## Features

### For Publishers
- 📚 **Book Management** — Create, edit, and organize publications
- 📄 **PDF Upload** — Secure presigned URLs with validation (≤100MB)
- 🔲 **QR Generation** — Unique 12-char base32 tokens per copy, Level H error correction
- 📱 **Vault Assets** — Attach images, notes, audio to specific pages
- 💰 **Royalty Dashboard** — Track transfers and earnings per book

### For Readers
- 📷 **Cover Preview QR** — Scan to see book preview (no auth required)
- 🔐 **Vault QR** — Magic link auth → ownership verification → digital vault access
- 📚 **Library** — View all owned copies
- 🔄 **Ownership Transfer** — Sell/gift books with seller confirmation

### For Platform
- 🛡️ **Admin Dashboard** — Monitor users, books, copies, transfers
- 🔥 **Burn Capability** — Revoke access for piracy response
- 📊 **Audit Logs** — Immutable activity trail

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 14 (App Router), React 18, TypeScript |
| **Styling** | Tailwind CSS, shadcn/ui components |
| **Auth** | Supabase Auth (magic links) |
| **Database** | Supabase PostgreSQL with RLS |
| **Storage** | Supabase Storage + Cloudflare R2 |
| **PDF Processing** | Railway Worker (pdf-lib + qrcode + BullMQ) |
| **Email** | Resend (magic links) |
| **Deployment** | Vercel (web) + Railway (worker) |

## Getting Started

### Prerequisites
- Node.js 18+
- Supabase account
- Vercel account
- Railway account
- Resend account

### Installation

```bash
# Clone the repository
git clone https://github.com/harsraj1/digital-content-vault.git
cd digital-content-vault

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Fill in your values in .env.local

# Set up local Supabase
supabase start

# Run database migrations
supabase db reset

# Start development server
npm run dev
```

### Environment Variables

See `.env.example` for all required variables:

```env
# Supabase (Required)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Resend (Required for magic links)
RESEND_API_KEY=re_your-api-key
EMAIL_FROM=noreply@yourdomain.com

# App Config
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Supabase Setup

1. Create a new Supabase project
2. Run the migration: `supabase db push` (applies `supabase/migrations/`)
3. Enable Email Auth in Supabase Dashboard
3. Configure email templates for magic links
4. Set up Storage buckets: `book-pdfs`, `book-assets`, `qr-pdfs`

### Railway Worker Setup

1. Create a new Railway project
2. Connect your GitHub repo
3. Set environment variables in Railway dashboard
4. Deploy the worker from the `/worker` directory (to be created)

## Project Structure

```
digital-content-vault/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/                # API routes
│   │   ├── auth/               # Auth pages (signin, signup, callback)
│   │   ├── dashboard/          # Publisher dashboard
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Landing page
│   │   └── globals.css         # Design system + Tailwind
│   ├── components/
│   │   ├── ui/                 # Base UI components (Button, Input, Card, etc.)
│   │   ├── layout/             # Layout components (Sidebar)
│   │   └── PublicationCard.tsx # Publication display card
│   ├── lib/
│   │   ├── supabase.ts         # Supabase client configuration
│   │   └── utils.ts            # Utility functions
│   ├── hooks/                  # Custom React hooks
│   └── types/                  # TypeScript types
├── supabase/
│   ├── migrations/             # Database migrations
│   └── config.jsonc            # Supabase config
├── worker/                     # Railway PDF worker (to be created)
├── .env.example                # Environment template
├── .env.local                  # Local environment (gitignored)
├── tailwind.config.ts          # Tailwind + design tokens
├── tsconfig.json               # TypeScript config
├── next.config.js              # Next.js config
└── package.json
```

## Development

```bash
# Start development server
npm run dev

# Run linting
npm run lint

# Type checking
npm run type-check

# Build for production
npm run build

# Run tests
npm run test
```

## Database Schema

Key tables (see `supabase/migrations/20261126000000_initial_schema.sql`):

- **books** — Publication metadata
- **copies** — Unique physical copies with QR tokens
- **transfers** — Ownership transfer history with royalties
- **assets** — Digital vault content (images, notes, audio)
- **audit_logs** — Immutable activity trail
- **admins** — Auditable admin access

## Deployment

### Vercel (Web App)
1. Connect GitHub repo to Vercel
2. Add environment variables
3. Deploy on merge to `main`

### Railway (PDF Worker)
1. Create Railway project from `/worker` directory
2. Set environment variables
3. Worker runs on Railway with BullMQ + Redis

## Free Tier Limits & Migration Triggers

| Service | Free Limit | Migration Trigger |
|---------|------------|-------------------|
| Supabase DB | 500 MB | >400 MB |
| Supabase Storage | 1 GB | >800 MB |
| Vercel Bandwidth | 100 GB | >80 GB/mo |
| Railway Hours | $5 credit (~500 hrs) | Consistent >$5/mo |
| Resend Emails | 3,000/mo | >2,500/mo |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run lint` and `npm run type-check`
5. Submit a pull request

