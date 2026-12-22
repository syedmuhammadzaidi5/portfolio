# Security

## Principles

- Never trust client-side roles or status.
- Never allow a user to promote themselves to admin.
- Never expose `SUPABASE_SERVICE_ROLE_KEY` to the browser or commit it to git.
- Validate all mutation input with Zod on the server.
- Private files are served only through authorized signed URLs.

## Roles

| Role | Access |
| --- | --- |
| Anonymous | Published public pages only |
| Student `pending` | Auth session, pending screen, own registration record |
| Student `approved` | Own dashboard data and assigned LMS resources |
| Student `rejected` or `suspended` | No dashboard access |
| Admin | LMS, CMS, settings |

Role and status live in `profiles` and are loaded on the server for every protected action.

## Authentication

- Supabase Auth email and password
- Email verification when SMTP is configured
- Password reset through Supabase Auth
- Session refresh in Next.js middleware
- Protected route groups for `/admin` and `/student`

## Registration

1. Student signs up with the required fields.
2. Trigger creates `profiles` with `role = student` and `status = pending`.
3. Enrollment row stores level, goals, and optional message.
4. Admin approves or rejects. Approval writes a notification.

## Admin bootstrap

Initial admin creation is a trusted server-side procedure:

1. Create the auth user in the Supabase dashboard or with a local script that uses the service role key from the environment.
2. Set `profiles.role = admin` and `status = approved` with the service role, not from the browser.
3. Do not commit admin passwords.

A documented script will be added in `AUTH-004`. It must refuse to run without explicit environment confirmation.

## Row Level Security

RLS is enabled on every application table.

Minimum policy intent:

- Public: `SELECT` published CMS content
- Student: `SELECT` own rows and assigned LMS resources
- Student: `INSERT` own submissions; `UPDATE` own profile non-privilege fields
- Admin: full access through `profiles.role = admin` checks in SQL helper functions
- Privilege columns: no student `UPDATE` of `role` or `status`

Helper functions should be `SECURITY DEFINER` only when necessary, with a fixed `search_path`.

## Storage

- Buckets for materials and submissions are private.
- Upload paths include owner or assignment identifiers.
- Signed URLs expire quickly, for example 60 to 300 seconds.
- Authorization is checked before a signed URL is issued.
- File type and size limits are enforced.

## Application controls

- React Hook Form and Zod on forms; Zod again in Server Actions
- Rate limiting on login, registration, and password reset where practical
- CSRF protection through Next.js Server Actions
- Security headers on Vercel
- `.env` is gitignored; `.env.example` contains names only

## Secrets handling

Required variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server only)

If a database password or token was stored in README or an untracked `.env` comment, rotate it in the Supabase dashboard.

## Testing access control

Every private resource needs a test or checklist covering:

- Unauthenticated request denied
- Pending student denied dashboard data
- Approved student cannot read another student's submissions or files
- Student cannot open admin routes
- Student cannot change role
- Signed URL fails without authorization

## Production checklist

- RLS enabled and verified
- Service role key only on the server
- Storage buckets private
- Email templates and redirect URLs set
- Admin bootstrap completed once
- Placeholder content reviewed before launch
- Secrets rotated if they were ever committed
