# Constructor

A responsive, bilingual (English / Persian, RTL-aware) electronics store built with React and Supabase.
It covers the full shopping flow: browse, search, compare, bag, checkout and order history, with real accounts
and per-user data protected by Row Level Security.

**Live demo:** https://constructor.hossein-naseran.workers.dev


## Features

- **Catalog:** categories, search, sale and new-arrival pages, brand filter, sorting and pagination; real discounts from product data.
- **Product page:** gallery, specs, reviews, shipping and warranty info, questions and answers, wishlist, compare (up to 3), price-drop alerts.
- **Bag and checkout:** guest bag in `localStorage` merged into the account bag on login; saved addresses; atomic order placement (pay on delivery).
- **Accounts:** sign-up with an emailed one-time code (no password is stored before the email is verified), login with "remember me",
  password reset, change password, avatar upload, address book, order history, notifications, account deletion.
- **UX:** light/dark theme, English/Persian with RTL, skeleton loading, error boundary, per-route page titles, skip link and focus ring.

## Tech stack

React 19, Vite 7, React Router 7, Tailwind CSS 4, Supabase (Auth, Postgres with RLS, Storage, Edge Functions),
Axios, Vitest + Testing Library, ESLint, GitHub Actions, Cloudflare Workers (static assets).
Product data comes from the public [DummyJSON](https://dummyjson.com) API.

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local        # then fill in your Supabase URL and anon key
npm run dev
```

### Supabase setup

1. Create a project and run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor (safe to re-run).
2. **Authentication -> Emails -> Templates:** in both *Confirm signup* and *Magic Link*, replace the link with `{{ .Token }}`
   so users receive a 6-digit code.
3. **Authentication -> Providers -> Email:** enable *Confirm email*, set the OTP length to 6 with a short expiry, and the minimum password length to 8.
4. Configure a custom SMTP provider (the built-in sender has a very low rate limit).
5. **Authentication -> URL Configuration:** add `<your-origin>/reset-password` to the redirect URLs.
6. Account deletion calls an Edge Function named `delete-account` (not included in this repository).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` / `npm run preview` | Production build / preview it locally |
| `npm run lint` | ESLint |
| `npm test` | Unit tests (Vitest) |
| `node scripts/optimize-images.mjs` | Convert and resize images in `src/assets` to WebP |

CI (`.github/workflows/ci.yml`) runs lint, tests and build on every push and pull request.

## Project structure

```
src/
  api/          product API client with in-memory + sessionStorage cache
  components/   shared UI (ProductCard, PriceTag, PageLoader, EmptyState, ErrorBoundary, ...)
  constants/    navigation data, form fields, info-page content
  context/      auth, cart, wishlist, compare, toast, language
  hooks/        useAsync, useLocalStorage, useCountdown, useDocumentTitle
  pages/        routes (account pages under pages/Account)
  services/     Supabase access (auth, account, shop)
  utils/        price, password and time helpers
supabase/       database schema
```

## Engineering notes

- **Performance:** one request loads all catalog data (the rest is filtered client-side and cached), routes are lazy-loaded,
  vendor chunks are split, images are WebP, and hashed assets get long-lived cache headers.
- **Security:** every table has RLS; orders are created only through the `place_order` function; sign-up verifies email ownership before a password exists.
- **Maintainability:** shared hooks and components keep loading, empty and error states consistent.

## Known limitations

- Prices come from DummyJSON and are copied into the bag, so `place_order` trusts them. A production store would keep products in its own table and price orders on the server.
- Payment is pay-on-delivery only; order status is changed manually from the Supabase dashboard.
- Price alerts are stored but no email is sent when a price drops.
- Question answers are written from the Supabase dashboard.
