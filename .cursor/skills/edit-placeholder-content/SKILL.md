---
name: edit-placeholder-content
description: Update dummy or real owner content for the portfolio, German tutoring pages, and veterinary section. Use when changing names, biography, contact details, courses, articles, or any public copy.
---

# Edit placeholder content

## When to use

Use this when the user wants to change website text, dummy data, owner identity, courses, or articles.

## Instructions

1. Edit files in `content/`, not page components.
2. Keep unknown real-world facts as placeholders.
3. If database seed content exists, update `supabase/seed.sql` to match.
4. Do not invent licenses, jobs, or degrees.
5. Reload the public page and confirm the new copy appears.

## Content map

- `content/site.ts` — name, titles, biography, contact, social links
- `content/german.ts` — tutoring landing copy and A1–B2 courses
- `content/veterinary.ts` — veterinary intro, expertise, awareness articles
- `content/blog.ts` — educational posts
- `content/navigation.ts` — public nav labels and routes
