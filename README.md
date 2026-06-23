# OpenQ Landing Page

Marketing and waitlist site for [openqapp.xyz](https://openqapp.xyz).

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Required environment variables:

- `NEXT_PUBLIC_SUPABASE_URL`: Existing OpenQ Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY`: Server-only Supabase service role key.
- `OPENQ_BOOKING_ORIGIN`: Existing Expo web deployment origin used to preserve `/{agent-slug}` booking pages.

Never expose `SUPABASE_SERVICE_ROLE_KEY` through a `NEXT_PUBLIC_` variable.

## Database

Run [`supabase/migrations/20260614000000_create_marketing_waitlist.sql`](supabase/migrations/20260614000000_create_marketing_waitlist.sql) against the existing OpenQ Supabase project before enabling signups.

The table has RLS enabled with no public policies. Signup writes happen only through the server-side `/api/waitlist` route.

## Domain routing

The Next.js site owns `/` and `/api/*`. When `OPENQ_BOOKING_ORIGIN` is set, Next.js proxies:

- `/{agent-slug}` to the existing Expo web app.
- `/_expo/*` and `/assets/*` to the Expo deployment for its generated assets.

Set `OPENQ_BOOKING_ORIGIN` to the current Vercel deployment URL for the `openq` Expo project, not to `https://openqapp.xyz`, to avoid a rewrite loop.

## Verification

```bash
npm test
npm run lint
npm run type-check
npm run build
```
