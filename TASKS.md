# Tasks

Source of truth for development progress.

Statuses:

- `[ ]` Pending
- `[x]` Completed
- `[!]` Blocked

A task is completed only after implementation and acceptance criteria are verified.

Current next task: `SETUP-002`

---

## Phase 0 — Planning docs

### PLAN-001 — Write project documentation

- **Status:** `[x]` Completed
- **Description:** Create the planning, architecture, schema, security, task, and README documents before application code.
- **Dependencies:** None
- **Implementation requirements:**
  - Write `PROJECT_PLAN.md`, `TASKS.md`, `ARCHITECTURE.md`, `DATABASE_SCHEMA.md`, `SECURITY.md`, and `README.md`.
  - Break the full product into independently testable tasks with IDs, dependencies, and acceptance criteria.
  - Use placeholder owner content only.
- **Acceptance criteria:**
  - All six documents exist.
  - Every later task ID in the roadmap appears in this file with the required fields.
  - README no longer contains secrets.
- **Testing requirements:**
  - Review documents for missing routes, tables, and security rules from the project brief.

---

## Phase 1 — Foundation

### SETUP-001 — Scaffold Next.js application

- **Status:** `[x]` Completed
- **Description:** Initialize the latest stable Next.js App Router project with TypeScript and Tailwind CSS.
- **Dependencies:** PLAN-001
- **Implementation requirements:**
  - Create the Next.js app in the existing repository without deleting planning docs.
  - Add `.gitignore` so `.env` is never committed.
  - Add `.env.example` with required keys and no secret values.
  - Replace README secrets with setup documentation.
- **Acceptance criteria:**
  - `package.json` exists with Next.js, React, TypeScript, and Tailwind.
  - App Router files exist.
  - `.env` is gitignored.
  - Dev server starts.
- **Testing requirements:**
  - Run the TypeScript check.
  - Start the dev server and confirm the homepage responds.

### SETUP-002 — Tooling, aliases, and env validation

- **Status:** `[ ]` Pending
- **Description:** Add ESLint, Prettier, path aliases, and typed environment validation.
- **Dependencies:** SETUP-001
- **Implementation requirements:**
  - Configure ESLint and Prettier.
  - Confirm `@/` imports.
  - Validate required public env vars without requiring secrets during docs-only work if the app can still boot with placeholders.
- **Acceptance criteria:**
  - Lint script runs.
  - Invalid env shape is rejected by the validator module.
- **Testing requirements:**
  - Run ESLint.
  - Unit-test the env helper if present.

### SETUP-003 — Folder structure and base layouts

- **Status:** `[ ]` Pending
- **Description:** Create the agreed application folders and root layouts.
- **Dependencies:** SETUP-001
- **Implementation requirements:**
  - Add `app/(public)`, `app/(auth)`, `app/admin`, `app/student`, `app/api`.
  - Add `components`, `lib`, `hooks`, `types`, `supabase`, and `tests` directories.
  - Root layout includes metadata placeholders.
- **Acceptance criteria:**
  - Folder structure matches `ARCHITECTURE.md`.
  - Placeholder pages exist for the main route groups without claiming LMS features are complete.
- **Testing requirements:**
  - TypeScript check.
  - Confirm route groups resolve.

### SETUP-004 — UI and form libraries

- **Status:** `[ ]` Pending
- **Description:** Install shadcn/ui, Lucide React, date-fns, React Hook Form, Zod, and Recharts.
- **Dependencies:** SETUP-001
- **Implementation requirements:**
  - Initialize shadcn/ui.
  - Add base utilities such as `cn`.
- **Acceptance criteria:**
  - Packages are installed.
  - A sample shadcn button renders.
- **Testing requirements:**
  - TypeScript check and production compile of the sample component.

### SETUP-005 — Test scaffolding

- **Status:** `[ ]` Pending
- **Description:** Add Vitest and Playwright project configuration.
- **Dependencies:** SETUP-001
- **Implementation requirements:**
  - Add unit test runner and one smoke test.
  - Add Playwright config and one public homepage smoke test.
- **Acceptance criteria:**
  - `npm test` and Playwright smoke test can run.
- **Testing requirements:**
  - Execute the smoke tests.

### SETUP-006 — Supabase client helpers

- **Status:** `[ ]` Pending
- **Description:** Add browser and server Supabase clients.
- **Dependencies:** SETUP-002
- **Implementation requirements:**
  - Use `@supabase/ssr`.
  - Keep the service role client in a server-only module.
  - Do not import the service role key into Client Components.
- **Acceptance criteria:**
  - Client helpers compile.
  - Service role module is server-only.
- **Testing requirements:**
  - TypeScript check.
  - Confirm no client bundle import of the service role helper.

---

## Phase 2 — Design system

### DESIGN-001 — Design tokens

- **Status:** `[ ]` Pending
- **Description:** Define navy, white, gray, and blue tokens plus typography and spacing.
- **Dependencies:** SETUP-004
- **Implementation requirements:**
  - CSS variables and Tailwind theme extension.
  - Distinct accent treatment hooks for German and veterinary sections.
- **Acceptance criteria:**
  - Tokens are documented in code and used by the root layout.
- **Testing requirements:**
  - Visual check of the homepage on desktop and mobile widths.

### DESIGN-002 — Public header, footer, and mobile nav

- **Status:** `[ ]` Pending
- **Description:** Build accessible public navigation and footer.
- **Dependencies:** DESIGN-001, SETUP-003
- **Implementation requirements:**
  - Links for all public routes.
  - Keyboard-accessible mobile menu.
- **Acceptance criteria:**
  - Every public route is reachable from the header or footer.
- **Testing requirements:**
  - Playwright navigation smoke test.
  - Keyboard check of the mobile menu.

### DESIGN-003 — Shared UI primitives

- **Status:** `[ ]` Pending
- **Description:** Buttons, cards, forms, loading states, and empty states.
- **Dependencies:** DESIGN-001, SETUP-004
- **Implementation requirements:**
  - Reusable components used by public and dashboard pages.
- **Acceptance criteria:**
  - Loading and empty states exist and are used by at least one page.
- **Testing requirements:**
  - Component render tests for empty and loading states.

### DESIGN-004 — Dashboard shells

- **Status:** `[ ]` Pending
- **Description:** Admin and student dashboard layouts.
- **Dependencies:** DESIGN-003
- **Implementation requirements:**
  - Sidebar or equivalent navigation for required dashboard routes.
  - Distinct from the public marketing layout.
- **Acceptance criteria:**
  - `/admin` and `/student` layouts render their nav items.
- **Testing requirements:**
  - Responsive check of both shells.

---

## Phase 3 — Database

### DB-001 — Core SQL migrations

- **Status:** `[x]` Completed
- **Description:** Create normalized tables from `DATABASE_SCHEMA.md`.
- **Dependencies:** SETUP-006
- **Implementation requirements:**
  - UUID keys, foreign keys, timestamps, enums.
  - Include supporting CMS and assignment tables.
- **Acceptance criteria:**
  - Migration files apply cleanly on a Supabase project.
- **Testing requirements:**
  - Apply migrations and inspect tables.

### DB-002 — Indexes, constraints, and triggers

- **Status:** `[ ]` Pending
- **Description:** Add indexes, unique constraints, `updated_at` triggers, and profile-on-signup.
- **Dependencies:** DB-001
- **Implementation requirements:**
  - New users receive `role = student` and `status = pending`.
- **Acceptance criteria:**
  - Signup creates a pending student profile.
  - Users cannot be created as admin by the trigger.
- **Testing requirements:**
  - SQL or integration test of the signup trigger.

### DB-003 — Row Level Security policies

- **Status:** `[ ]` Pending
- **Description:** Enable RLS and add policies for public, student, and admin access.
- **Dependencies:** DB-002
- **Implementation requirements:**
  - Follow `SECURITY.md`.
  - Block self-promotion to admin.
- **Acceptance criteria:**
  - Anonymous users cannot read LMS tables.
  - Students cannot read another student's submissions.
- **Testing requirements:**
  - Policy tests with student and admin sessions.

### DB-004 — Storage buckets and policies

- **Status:** `[ ]` Pending
- **Description:** Create private buckets and storage policies.
- **Dependencies:** DB-003
- **Implementation requirements:**
  - Private materials and submission buckets.
  - Signed URL access only after authorization.
- **Acceptance criteria:**
  - Unauthenticated download of a private object fails.
- **Testing requirements:**
  - Upload and signed URL checks.

### DB-005 — Placeholder seed data

- **Status:** `[x]` Completed
- **Description:** Seed development placeholder content and A1–B2 courses.
- **Dependencies:** DB-001
- **Implementation requirements:**
  - Label all biography content as placeholder.
  - Do not seed real passwords.
- **Acceptance criteria:**
  - Public placeholder content can be queried after seed.
- **Testing requirements:**
  - Run seed on a development database.

### DB-006 — Generated TypeScript types

- **Status:** `[ ]` Pending
- **Description:** Generate database types for the Supabase client.
- **Dependencies:** DB-001
- **Implementation requirements:**
  - Commit generated types or a documented generation script.
- **Acceptance criteria:**
  - App queries can use generated table types.
- **Testing requirements:**
  - TypeScript check.

---

## Phase 4 — Authentication

### AUTH-001 — Login, logout, and password reset

- **Status:** `[ ]` Pending
- **Description:** Implement secure email/password auth screens and actions.
- **Dependencies:** SETUP-006, DESIGN-003
- **Implementation requirements:**
  - Login, logout, forgot password, reset password.
  - Server-side session handling.
- **Acceptance criteria:**
  - Valid admin or approved student can log in and log out.
  - Invalid credentials show an error.
- **Testing requirements:**
  - E2E login and logout.

### AUTH-002 — Student registration

- **Status:** `[ ]` Pending
- **Description:** Registration form with pending approval.
- **Dependencies:** AUTH-001, DB-002
- **Implementation requirements:**
  - Fields: full name, email, phone, password, German level, learning goals, optional message.
  - New accounts remain pending.
- **Acceptance criteria:**
  - Successful registration lands on the pending screen.
  - Pending students cannot open `/student`.
- **Testing requirements:**
  - E2E registration and pending redirect.

### AUTH-003 — Middleware and protected routes

- **Status:** `[ ]` Pending
- **Description:** Protect admin and student route groups.
- **Dependencies:** AUTH-001, DB-003
- **Implementation requirements:**
  - Unauthenticated users redirect to login.
  - Students cannot open `/admin`.
  - Admins cannot be treated as students for LMS student pages unless intended.
- **Acceptance criteria:**
  - Direct URL access is blocked without the correct role and status.
- **Testing requirements:**
  - E2E permission checks.

### AUTH-004 — Admin bootstrap

- **Status:** `[ ]` Pending
- **Description:** Trusted server-side initial admin setup.
- **Dependencies:** DB-002, SETUP-006
- **Implementation requirements:**
  - Script or documented dashboard procedure using the service role.
  - No client path to create an admin.
- **Acceptance criteria:**
  - An admin can be created without exposing the service role key to the browser.
- **Testing requirements:**
  - Dry-run or local execution against a development project.

### AUTH-005 — Authorization helpers

- **Status:** `[ ]` Pending
- **Description:** Reusable server helpers for role and status checks.
- **Dependencies:** AUTH-003
- **Implementation requirements:**
  - Helpers used by Server Actions.
  - Unit tests for allow and deny cases.
- **Acceptance criteria:**
  - Mutations call the helpers rather than trusting form input.
- **Testing requirements:**
  - Unit tests for role helpers.

---

## Phase 5 — Public portfolio

### PORT-001 — Homepage

- **Status:** `[ ]` Pending
- **Description:** Premium homepage introducing both professional identities.
- **Dependencies:** DESIGN-002, DB-005
- **Implementation requirements:**
  - Placeholder name and titles.
  - Links to German and veterinary sections.
- **Acceptance criteria:**
  - Homepage is responsive and uses published or fallback placeholder content.
- **Testing requirements:**
  - Playwright homepage test.
  - Mobile viewport check.

### PORT-002 — About, experience, education, projects

- **Status:** `[ ]` Pending
- **Description:** Public biography pages.
- **Dependencies:** PORT-001
- **Implementation requirements:**
  - Read published CMS rows.
  - Empty states when no published items exist.
- **Acceptance criteria:**
  - Routes `/about`, `/experience`, `/education`, and `/projects` render.
- **Testing requirements:**
  - Navigation tests for these routes.

### PORT-003 — German tutoring landing

- **Status:** `[ ]` Pending
- **Description:** Public German course landing page with registration call to action.
- **Dependencies:** PORT-001, CLASS-001 or seed courses
- **Implementation requirements:**
  - Show A1–B2 offerings from published or seeded course data.
- **Acceptance criteria:**
  - `/german` lists levels and links to registration.
- **Testing requirements:**
  - Page render and registration link test.

### PORT-004 — Veterinary portfolio

- **Status:** `[ ]` Pending
- **Description:** Veterinary Medicine professional section.
- **Dependencies:** PORT-001
- **Implementation requirements:**
  - Intro, qualifications placeholders, expertise, pet care, livestock awareness, contact.
  - No clinic booking or diagnosis claims.
- **Acceptance criteria:**
  - `/veterinary` renders educational portfolio content.
- **Testing requirements:**
  - Content and disclaimer check.

### PORT-005 — Blog

- **Status:** `[ ]` Pending
- **Description:** Educational article list and detail pages.
- **Dependencies:** PORT-001
- **Implementation requirements:**
  - Published posts only.
  - Draft posts are hidden from the public.
- **Acceptance criteria:**
  - `/blog` and `/blog/[slug]` work for published posts.
- **Testing requirements:**
  - Draft vs published visibility test.

### PORT-006 — Contact page

- **Status:** `[ ]` Pending
- **Description:** Public contact page using placeholder contact details.
- **Dependencies:** PORT-001
- **Implementation requirements:**
  - Display CMS contact fields.
  - Optional contact form stores or sends only if a backend is configured; otherwise show contact details without a fake success path.
- **Acceptance criteria:**
  - `/contact` renders and does not invent an email address.
- **Testing requirements:**
  - Page render test.

### PORT-007 — SEO and accessibility

- **Status:** `[ ]` Pending
- **Description:** Metadata, sitemap, robots, and accessibility pass.
- **Dependencies:** PORT-002, PORT-003, PORT-004, PORT-005, PORT-006
- **Implementation requirements:**
  - Unique titles and descriptions.
  - `sitemap.xml` and `robots.txt`.
- **Acceptance criteria:**
  - Public pages have metadata.
  - Landmark and heading structure is sensible.
- **Testing requirements:**
  - Lighthouse or equivalent spot check on homepage.

---

## Phase 6 — Admin CMS and settings

### ADMIN-001 — Admin dashboard statistics

- **Status:** `[ ]` Pending
- **Description:** Admin home with real counts.
- **Dependencies:** AUTH-003, DESIGN-004, DB-003
- **Implementation requirements:**
  - Counts for pending students, upcoming classes, assignments, and announcements.
  - Recharts for at least one real series.
- **Acceptance criteria:**
  - Numbers match database counts.
- **Testing requirements:**
  - Admin-only access test.

### ADMIN-002 — CMS CRUD

- **Status:** `[ ]` Pending
- **Description:** Admin editing for profile, education, experience, projects, certifications, testimonials, blog, German, and veterinary content.
- **Dependencies:** ADMIN-001, PORT-007
- **Implementation requirements:**
  - Create, edit, and delete where appropriate.
  - No code changes required to update public copy.
- **Acceptance criteria:**
  - An admin can update placeholder biography and see it on the public page after publish.
- **Testing requirements:**
  - CRUD integration test for one CMS entity and a smoke test for the rest.

### ADMIN-003 — Draft and publish workflow

- **Status:** `[ ]` Pending
- **Description:** Draft and published statuses for CMS records.
- **Dependencies:** ADMIN-002
- **Implementation requirements:**
  - Public site shows published records only.
- **Acceptance criteria:**
  - Draft blog posts are not publicly visible.
- **Testing requirements:**
  - Publish/unpublish test.

### ADMIN-004 — Admin settings

- **Status:** `[ ]` Pending
- **Description:** Site settings such as contact details, social links, and timezone display.
- **Dependencies:** ADMIN-002
- **Implementation requirements:**
  - Persist settings in `portfolio_content` or equivalent.
- **Acceptance criteria:**
  - Saved settings appear on public pages.
- **Testing requirements:**
  - Settings update test.

---

## Phase 7 — Students

### STUDENT-001 — Admin student list and approval

- **Status:** `[ ]` Pending
- **Description:** List registrations and approve or reject students.
- **Dependencies:** AUTH-002, ADMIN-001
- **Implementation requirements:**
  - Filter by status.
  - Approval sets `profiles.status = approved` and notifies the student.
- **Acceptance criteria:**
  - Approved students can enter `/student`.
  - Rejected students cannot.
- **Testing requirements:**
  - E2E approval flow.

### STUDENT-002 — Admin student detail

- **Status:** `[ ]` Pending
- **Description:** View and edit a student profile, including German level.
- **Dependencies:** STUDENT-001
- **Implementation requirements:**
  - `/admin/students/[id]` shows enrollment, batches, and progress summary.
- **Acceptance criteria:**
  - Admin can assign a German level.
- **Testing requirements:**
  - Detail page access and update test.

### STUDENT-003 — Student dashboard and profile

- **Status:** `[ ]` Pending
- **Description:** Student home and profile page.
- **Dependencies:** AUTH-003, DESIGN-004, STUDENT-001
- **Implementation requirements:**
  - Upcoming class, homework, and announcement summaries from real data.
  - Profile edit for allowed fields only.
- **Acceptance criteria:**
  - Student sees only their own data.
- **Testing requirements:**
  - Isolation test with two student accounts.

### STUDENT-004 — Progress tracking

- **Status:** `[ ]` Pending
- **Description:** Show level, completed classes, and assignment status.
- **Dependencies:** STUDENT-003, CLASS-004, ASSIGN-003
- **Implementation requirements:**
  - Progress derived from classes and submissions, not hard-coded percentages.
- **Acceptance criteria:**
  - Completing a class or receiving a grade updates the student view.
- **Testing requirements:**
  - Progress calculation unit test.

---

## Phase 8 — Courses, batches, classes

### CLASS-001 — Course management

- **Status:** `[ ]` Pending
- **Description:** Admin CRUD for A1–B2 courses.
- **Dependencies:** ADMIN-001, DB-005
- **Implementation requirements:**
  - `/admin/courses` lists and edits courses.
- **Acceptance criteria:**
  - Admin can create and deactivate a course.
- **Testing requirements:**
  - Course CRUD test.

### CLASS-002 — Batches and membership

- **Status:** `[ ]` Pending
- **Description:** Create batches and assign students.
- **Dependencies:** CLASS-001, STUDENT-001
- **Implementation requirements:**
  - `/admin/batches` supports membership changes.
- **Acceptance criteria:**
  - A student added to a batch can later see batch classes.
- **Testing requirements:**
  - Membership assignment test.

### CLASS-003 — Admin class scheduling

- **Status:** `[ ]` Pending
- **Description:** Schedule, edit, cancel, and complete classes with Meet URLs.
- **Dependencies:** CLASS-002
- **Implementation requirements:**
  - Fields from the project brief, including individual student assignment.
  - Manual Meet URL only.
- **Acceptance criteria:**
  - Admin can create a class assigned to a batch or student.
  - Cancelled classes are marked cancelled.
- **Testing requirements:**
  - Scheduling and cancel tests.

### CLASS-004 — Student class views

- **Status:** `[ ]` Pending
- **Description:** Upcoming classes, history, and Meet join.
- **Dependencies:** CLASS-003, STUDENT-003
- **Implementation requirements:**
  - Students see only assigned classes.
  - Meet button opens the stored URL.
- **Acceptance criteria:**
  - Unassigned students do not see the class.
- **Testing requirements:**
  - Isolation and Meet link tests.

---

## Phase 9 — Materials

### MATERIAL-001 — Admin materials

- **Status:** `[ ]` Pending
- **Description:** Upload or link materials and assign them.
- **Dependencies:** CLASS-003, DB-004
- **Implementation requirements:**
  - Support listed file types, categories, and assignment targets.
- **Acceptance criteria:**
  - Admin can upload a PDF and assign it to a batch.
- **Testing requirements:**
  - Upload and assignment test.

### MATERIAL-002 — Student material access

- **Status:** `[ ]` Pending
- **Description:** Students view and download assigned materials through signed URLs.
- **Dependencies:** MATERIAL-001, STUDENT-003
- **Implementation requirements:**
  - `/student/materials` lists authorized items only.
- **Acceptance criteria:**
  - Unauthorized students cannot obtain a signed URL.
- **Testing requirements:**
  - Signed URL access test.

---

## Phase 10 — Assignments

### ASSIGN-001 — Admin homework creation

- **Status:** `[ ]` Pending
- **Description:** Create homework with instructions, deadlines, attachments, and assignment targets.
- **Dependencies:** CLASS-002, DB-004
- **Implementation requirements:**
  - `/admin/assignments` create flow.
- **Acceptance criteria:**
  - Assigned students receive the homework and a notification.
- **Testing requirements:**
  - Create and assign test.

### ASSIGN-002 — Student submissions

- **Status:** `[ ]` Pending
- **Description:** Students submit text answers and documents.
- **Dependencies:** ASSIGN-001, STUDENT-003
- **Implementation requirements:**
  - Upload to the private submissions bucket.
  - Show submission history for the current assignment.
- **Acceptance criteria:**
  - A student can submit and later view their submission.
- **Testing requirements:**
  - Submission upload test.

### ASSIGN-003 — Review, grades, and feedback

- **Status:** `[ ]` Pending
- **Description:** Admin reviews submissions and students read feedback.
- **Dependencies:** ASSIGN-002
- **Implementation requirements:**
  - Grade and feedback fields.
  - Notification on feedback.
- **Acceptance criteria:**
  - Student sees grade and feedback after review.
  - Other students cannot see that submission.
- **Testing requirements:**
  - Feedback isolation test.

---

## Phase 11 — Notifications

### NOTIFY-001 — Announcements

- **Status:** `[ ]` Pending
- **Description:** Admin publishes announcements; students read assigned announcements.
- **Dependencies:** STUDENT-003, CLASS-002
- **Implementation requirements:**
  - Audience targeting: all, level, batch, or selected students.
- **Acceptance criteria:**
  - Targeted students see the announcement; others do not.
- **Testing requirements:**
  - Audience isolation test.

### NOTIFY-002 — In-app notifications

- **Status:** `[ ]` Pending
- **Description:** Create notifications for the LMS events listed in `ARCHITECTURE.md`.
- **Dependencies:** AUTH-002, CLASS-003, MATERIAL-001, ASSIGN-003, NOTIFY-001
- **Implementation requirements:**
  - Bell or list UI with read state.
- **Acceptance criteria:**
  - Approval, class, material, homework, announcement, and feedback events create notifications.
- **Testing requirements:**
  - Event-to-notification integration tests.

### NOTIFY-003 — Channel adapter interface

- **Status:** `[ ]` Pending
- **Description:** Keep notification delivery extensible for future email and WhatsApp.
- **Dependencies:** NOTIFY-002
- **Implementation requirements:**
  - In-app channel implemented.
  - Interface documented for later channels.
  - No fake email or WhatsApp sending.
- **Acceptance criteria:**
  - Adding a future channel does not require rewriting event producers.
- **Testing requirements:**
  - Unit test of the in-app channel.

---

## Phase 12 — Testing

### TEST-001 — Unit and integration coverage

- **Status:** `[ ]` Pending
- **Description:** Fill remaining unit and integration tests for validations, auth helpers, and progress.
- **Dependencies:** AUTH-005, STUDENT-004
- **Implementation requirements:**
  - Vitest suite for critical pure functions and server helpers.
- **Acceptance criteria:**
  - Unit tests pass.
- **Testing requirements:**
  - Run Vitest.

### TEST-002 — E2E auth and isolation

- **Status:** `[ ]` Pending
- **Description:** Playwright coverage for registration, login, approval, and role isolation.
- **Dependencies:** STUDENT-001, AUTH-003
- **Implementation requirements:**
  - Tests use development accounts, not production secrets in git.
- **Acceptance criteria:**
  - Auth E2E suite passes.
- **Testing requirements:**
  - Run Playwright auth specs.

### TEST-003 — E2E LMS flows

- **Status:** `[ ]` Pending
- **Description:** Classes, Meet links, materials, signed URLs, submissions, and feedback.
- **Dependencies:** CLASS-004, MATERIAL-002, ASSIGN-003
- **Implementation requirements:**
  - Cover student data isolation.
- **Acceptance criteria:**
  - LMS E2E suite passes.
- **Testing requirements:**
  - Run Playwright LMS specs.

### TEST-004 — Quality gates

- **Status:** `[ ]` Pending
- **Description:** Typecheck, ESLint, production build, and responsive checks.
- **Dependencies:** TEST-001, TEST-002, TEST-003, PORT-007
- **Implementation requirements:**
  - Fix all errors before marking complete.
- **Acceptance criteria:**
  - `tsc`, ESLint, unit tests, and `next build` succeed.
- **Testing requirements:**
  - Run the full quality gate locally.

---

## Phase 13 — Deployment

### DEPLOY-001 — Vercel and Supabase deployment docs

- **Status:** `[ ]` Pending
- **Description:** Document environment, migrations, storage, admin init, and Vercel deploy.
- **Dependencies:** TEST-004
- **Implementation requirements:**
  - Update README with production steps.
  - `.env.example` remains complete.
- **Acceptance criteria:**
  - A developer can follow README to configure Supabase and deploy to Vercel.
- **Testing requirements:**
  - Dry-run the documented local setup steps.

### DEPLOY-002 — Domain and production security checklist

- **Status:** `[ ]` Pending
- **Description:** Domain notes and production security checklist.
- **Dependencies:** DEPLOY-001
- **Implementation requirements:**
  - Complete the checklist in `SECURITY.md`.
- **Acceptance criteria:**
  - Checklist is filled with pass/fail notes for the production project.
- **Testing requirements:**
  - Verify HTTPS, auth redirects, and RLS on the deployed environment when credentials exist.
