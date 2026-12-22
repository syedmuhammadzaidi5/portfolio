---
name: apply-database-schema
description: Create or update Supabase PostgreSQL tables, indexes, and placeholder seed data. Use when working with migrations, DATABASE_URL, schema changes, or dummy database records.
---

# Apply database schema

## Instructions

1. Read `DATABASE_SCHEMA.md` before changing tables.
2. Add SQL to `supabase/migrations/` using the next numeric prefix.
3. Keep seed data in `supabase/seed.sql` and label it as placeholder content.
4. Ensure `.env` contains `DATABASE_URL`. Never print the password.
5. Run `npm run db:apply`.
6. Verify tables with `npm run db:check`.
7. Update `DATABASE_SCHEMA.md` if the schema changed.

## Safety

- Do not drop production tables unless the user explicitly asks.
- Do not disable RLS to make queries easier.
- Do not commit `.env`.
