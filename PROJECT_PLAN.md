# Project Plan

Personal brand website and German language LMS for the site owner. This repository does not use the developer's personal identity, experience, or links.

## Vision

Build a production-quality Next.js application with two professional identities:

1. **German Language Tutor** — public tutoring pages plus a full student management LMS (admin and student dashboards).
2. **Veterinary Medicine professional** — public portfolio and educational content. This is not a clinic system and does not offer diagnoses.

Until the owner provides real biography, qualifications, and contact details, all public copy uses clearly labeled placeholders such as `Owner Name`.

## Scope

In scope:

- Public portfolio routes listed in `ARCHITECTURE.md`
- Student registration with admin approval
- Admin and student dashboards
- Courses (A1, A2, B1, B2), batches, classes, Google Meet URLs
- Learning materials with private storage and signed URLs
- Assignments, submissions, grades, and feedback
- In-app notifications and announcements
- Admin CMS for public content
- Auth, RLS, tests, and Vercel/Supabase deployment docs

Out of scope for MVP:

- Google Calendar API
- Email and WhatsApp delivery (architecture only)
- Veterinary hospital operations
- Invented credentials, licenses, or work history

## Defaults

| Decision | Default |
| --- | --- |
| Public language | English, with German course names |
| Class timezone | Display `Asia/Karachi`, store UTC |
| Auth | Email and password |
| Email verification | Enabled when Supabase SMTP is configured |
| Meet links | Manual URL field |
| Notifications | In-app first |
| CMS | Admin-only, draft and published |
| Tests | Vitest and Playwright |
| Hosting | Vercel and Supabase |

## Phases

Work proceeds in dependency order. `TASKS.md` is the source of truth for status.

| Phase | Name | Task IDs |
| --- | --- | --- |
| 0 | Planning docs | PLAN-001 |
| 1 | Foundation | SETUP-001 to SETUP-006 |
| 2 | Design system | DESIGN-001 to DESIGN-004 |
| 3 | Database | DB-001 to DB-006 |
| 4 | Authentication | AUTH-001 to AUTH-005 |
| 5 | Public portfolio | PORT-001 to PORT-007 |
| 6 | Admin CMS | ADMIN-001 to ADMIN-004 |
| 7 | Students | STUDENT-001 to STUDENT-004 |
| 8 | Courses, batches, classes | CLASS-001 to CLASS-004 |
| 9 | Materials | MATERIAL-001 to MATERIAL-002 |
| 10 | Assignments | ASSIGN-001 to ASSIGN-003 |
| 11 | Notifications | NOTIFY-001 to NOTIFY-003 |
| 12 | Testing | TEST-001 to TEST-004 |
| 13 | Deployment | DEPLOY-001 to DEPLOY-002 |

## Execution rules

1. Implement one dependency-ready task at a time.
2. Do not mark a task completed until implementation and acceptance criteria are verified.
3. After each task: update `TASKS.md`, update related docs, run relevant tests and TypeScript checks, fix issues, then report the completed task and the next available task.
4. Do not replace real functionality with mock data.
5. Do not leave non-functional buttons.
6. Never trust client-side roles. Never expose the Supabase service role key.

## Risks and blockers

- Database and auth tasks need a Supabase project with URL, anon key, and service role key.
- Any password or token that appeared in README or `.env` should be rotated.
- Real owner biography and qualifications are unknown; placeholders remain until provided.
- Email verification and password reset need Supabase Auth email settings.

## Related documents

- [TASKS.md](TASKS.md)
- [ARCHITECTURE.md](ARCHITECTURE.md)
- [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md)
- [SECURITY.md](SECURITY.md)
- [README.md](README.md)
