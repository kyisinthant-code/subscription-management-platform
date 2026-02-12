# SubscriptIQ - B2B SaaS Subscription Management Dashboard

A Nuxt 3 + Vue 3 (Composition API) subscription management dashboard with SSR/SSG, role-based access, mock REST API, and bilingual UI (EN/JA).

## Features
- Login flow with validation and error handling
- Role-based access (admin/user)
- Dashboard with charts and activity feed
- Subscription management with form validation
- Loading states + retry UX
- SSR/SSG-ready Nuxt 3 setup
- SEO config via Nuxt head
- Language toggle (English/Japanese)
- Tailwind CSS design system
- Advanced charting via ApexCharts
- Persisted seed data (JSON file)
- Mobile-friendly navigation and layouts

## Tech Stack
- Nuxt 3, Vue 3 (Composition API), TypeScript
- Pinia for state management
- Tailwind CSS
- Mock REST API via Nitro server routes
- ApexCharts (client-only)

## Getting Started
```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Tests
```bash
npm run test
```

## Demo Accounts
- Admin: use any email containing `admin` (ex: `admin@acme.com`)
- User: use any other email
- Password: any 6+ characters

## Folder Highlights
- `pages/` routes
- `server/api/` mock REST endpoints
- `stores/` Pinia stores (auth + language)
- `components/` UI + charts
- `layouts/` default + auth layouts

## Project Flow
1. User hits `/` and is redirected to `/login` or `/dashboard` based on auth cookie.
2. Login form validates input, calls `/api/auth/login`, and stores auth cookies.
3. Auth middleware protects `/dashboard`, `/subscriptions`, and `/admin`.
4. Role middleware allows only admins into `/admin`.
5. Dashboard loads analytics and activity data from mock REST endpoints.
6. Subscriptions page reads/writes persisted JSON data via server routes.
7. Language toggle updates locale and persists choice to cookies.

## Notes
- Subscription data persists in `server/data/subscriptions.json`.
- Advanced charts render on the client only (SSR-safe).
# subscription-management-platform
