# LivinOnWheels

A photo-forward vanlife journal for [livinonwheels.com](https://livinonwheels.com), built with Next.js App Router, Tailwind CSS, and Supabase.

## Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS 4
- Supabase Postgres, Auth, and Storage
- Ready for Vercel

## Local setup

```bash
npm install
cp .env.example .env.local
```

Set these values in `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://edxuqilfcwrbivwntrns.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

Then run:

```bash
npm run dev
```

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript

## Content model

Public pages read published rows from the existing Supabase schema:

- `/` home
- `/trips` and `/trips/[slug]`
- `/stops` and `/stops/[slug]`
- `/gear`, `/gear/[slug]`, and `/gearlists/[slug]`
- `/rigs` and `/rigs/[slug]` (`/vehicles` redirects to `/rigs`)
- `/guide`
- `/journal` and `/journal/[slug]`

## Admin CMS

`/admin` is protected by Supabase Auth email + password. There is no public sign-up form.

Editors can create, update, publish, and delete trips, stops, rigs, gear, gearlists, expenses, sources, and posts. Trip and gearlist editors also manage relationships, and photo fields upload directly to the public `media` storage bucket.

## Deploy on Vercel

1. Import this repository into Vercel.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Deploy.

The Next.js image config already allows `edxuqilfcwrbivwntrns.supabase.co`.
