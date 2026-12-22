# Owner Portfolio and German LMS

Personal brand website for the site owner, combining:

- A public professional portfolio
- A German language tutoring LMS with admin and student dashboards
- A Veterinary Medicine portfolio and educational section

This project uses placeholder identity content until the owner provides real biography, qualifications, and contact details. Do not invent licenses, jobs, or degrees.

## Documentation

- [PROJECT_PLAN.md](PROJECT_PLAN.md) — vision, phases, and risks
- [TASKS.md](TASKS.md) — task tracker and source of truth
- [ARCHITECTURE.md](ARCHITECTURE.md) — routes, folders, and data flow
- [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) — tables, relationships, and RLS intent
- [SECURITY.md](SECURITY.md) — auth, storage, and access control

## Current status

Planning documents are complete (`PLAN-001`). The Next.js application is scaffolded (`SETUP-001`). The public marketing site has a full layout, navigation, and pages under `app/(public)/`. Database tables and placeholder seed data are applied. Dummy public copy lives in `content/`.

## Prerequisites

- Node.js 20 or later
- npm
- A Supabase project (required from database and auth tasks onward)

## Environment variables

Copy `.env.example` to `.env` and fill in values. Never commit `.env`.

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=
```

`SUPABASE_SERVICE_ROLE_KEY` and `DATABASE_URL` are server-only.

If a database password was stored in local files, rotate it in the Supabase dashboard.

## Local setup

```bash
npm install
copy .env.example .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase setup

1. Create a Supabase project.
2. Add the URL and keys to `.env`.
3. Apply SQL migrations and placeholder seed data with `npm run db:apply`.
4. Configure Auth email settings for verification and password reset.
5. Create private storage buckets as described in `DATABASE_SCHEMA.md`.
6. Create the first admin with the trusted server-side procedure in `SECURITY.md`. Do not promote users from the browser.

## Scripts

Available after scaffolding:

- `npm run dev` — development server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run db:apply` — create tables and load placeholder seed data
- `npm run db:check` — verify application tables
- `npm test` — unit tests
- `npx playwright test` — end-to-end tests

## Editing dummy content

Change public placeholder copy in the `content/` folder:

- `content/site.ts` — owner name, biography, contact
- `content/german.ts` — German course copy
- `content/veterinary.ts` — veterinary section copy
- `content/blog.ts` — dummy articles
- `content/portfolio.ts` — experience, education, projects, testimonials

Database placeholder rows live in `supabase/seed.sql`. After editing that file, run `npm run db:apply` again.

## Deployment

Target: Vercel for the Next.js app and Supabase for data, auth, and storage.

1. Push the repository to GitHub.
2. Import the project in Vercel.
3. Set the environment variables in Vercel. Keep the service role key server-side.
4. Set Supabase Auth redirect URLs to the Vercel domain.
5. Apply migrations to the production database.
6. Complete the production checklist in [SECURITY.md](SECURITY.md).

Custom domain configuration is covered in `DEPLOY-002`.

## Content rules

- Public copy stays placeholder until the owner supplies real information.
- Veterinary pages are educational and professional. They are not a clinic and do not provide diagnoses.
- Google Meet links are entered manually in the MVP.
