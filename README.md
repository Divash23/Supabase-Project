# Ionic React + Supabase + Stripe SaaS

Production-style app with auth, profiles, avatars, and Stripe subscriptions.

## Stack

Ionic React · Vite · TypeScript · Supabase (Auth, DB, Storage, Edge Functions) · Stripe · Vercel

## Quick start (local frontend)

```bash
cp .env.example .env.local
# fill VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_APP_URL
npm install
npm run dev
```

## Deploy from scratch

### 1. Create Supabase project

Create a project at [supabase.com](https://supabase.com). Copy Project URL and anon key.

### 2. Link project

```bash
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
```

Set `SUPABASE_ACCESS_TOKEN` from [Account → Access Tokens](https://supabase.com/dashboard/account/tokens).

### 3. Push migrations

```bash
npm run supabase:db:push
```

Applies `profiles`, `subscriptions`, RLS, triggers, and `profile-images` bucket.

### 4. Deploy Edge Functions

```bash
npm run supabase:functions:deploy
```

Or individually:

```bash
npx supabase functions deploy create-checkout-session
npx supabase functions deploy create-portal-session
npx supabase functions deploy stripe-webhook --no-verify-jwt
```

### 5. Configure Stripe

1. Create a **Product** → recurring **monthly** Price → copy `price_...`
2. Developers → Webhooks → endpoint:
   `https://YOUR_PROJECT.supabase.co/functions/v1/stripe-webhook`
3. Events: `checkout.session.completed`, `customer.subscription.*`, `invoice.payment_failed`
4. Copy webhook signing secret `whsec_...`
5. Enable Customer Portal (Settings → Billing → Customer portal)

### 6. Configure secrets

```bash
npx supabase secrets set \
  STRIPE_SECRET_KEY=sk_live_or_test \
  STRIPE_WEBHOOK_SECRET=whsec_... \
  STRIPE_PRICE_ID=price_... \
  APP_URL=https://your-app.vercel.app
```

`SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` are injected automatically in hosted Edge Functions.

### 7. Configure Storage

Migration creates public bucket `profile-images` with RLS (users manage files under `{userId}/`). Confirm in Dashboard → Storage.

### 8. Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Root directory: project root. Build: `npm run build`. Output: `dist`.

### 9. Vercel environment variables

| Name | Value |
|------|--------|
| `VITE_SUPABASE_URL` | Project URL |
| `VITE_SUPABASE_ANON_KEY` | anon key |
| `VITE_APP_URL` | `https://your-app.vercel.app` |

Redeploy after saving env vars.

### 10. Test production

1. Supabase Auth → URL config: site URL + redirect URLs (`/login`, `/reset-password`)
2. Sign up → verify email → login
3. Profile → upload avatar
4. Premium → Checkout → return to Billing
5. Confirm `subscriptions` row updates via webhook
6. Billing portal → cancel / manage (incl. trial)

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview build |
| `npm run supabase:start` | Local Supabase (needs Docker) |
| `npm run supabase:stop` | Stop local stack |
| `npm run supabase:db:push` | Push migrations to linked project |
| `npm run supabase:db:reset` | Reset local DB + seed |
| `npm run supabase:functions:serve` | Serve functions locally |
| `npm run supabase:functions:deploy` | Deploy all functions |

Local Supabase is optional. Production uses hosted Supabase only (no Docker required).

## Auth flows

- Email/password signup + verification
- Login / logout + persisted session
- Forgot + reset password (`/reset-password`)
- Protected routes for app pages

## Demo seed (local DB only)

On `supabase db reset`: `demo@example.com` / `password123`
