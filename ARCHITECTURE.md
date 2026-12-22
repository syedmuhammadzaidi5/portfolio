# Architecture

## Overview

A single Next.js App Router application serves the public portfolio, authentication pages, admin dashboard, and student dashboard. Supabase provides PostgreSQL, Auth, and Storage.

Server Components are the default. Client Components are used only for interactivity such as forms, charts, and mobile navigation. Mutations go through Server Actions or secure route handlers.

## Runtime diagram

```mermaid
flowchart TB
  subgraph publicSite [PublicSite]
    Home["/"]
    German["/german"]
    Vet["/veterinary"]
    Blog["/blog"]
  end
  subgraph authPages [Auth]
    Login["/login"]
    Register["/register"]
  end
  subgraph adminApp [Admin]
    AdminDash["/admin"]
    AdminLMS["LMS management"]
    AdminCMS["/admin/content"]
  end
  subgraph studentApp [Student]
    StudentDash["/student"]
    StudentLMS["classes materials assignments"]
  end
  publicSite --> Postgres[(Supabase Postgres)]
  authPages --> Auth[Supabase Auth]
  adminApp --> Auth
  studentApp --> Auth
  adminApp --> Storage[Private Storage]
  studentApp --> Storage
  Auth --> Profiles[profiles role and status]
  adminApp --> Postgres
  studentApp --> Postgres
```

## Folder structure

```
app/
  (public)/
  (auth)/
  admin/
  student/
  api/
components/
  ui/
  layout/
  portfolio/
  german/
  veterinary/
  admin/
  student/
lib/
  supabase/
  actions/
  validations/
  utils/
hooks/
types/
supabase/
  migrations/
  seed.sql
tests/
```

## Routes

### Public

- `/` Homepage
- `/about` Biography
- `/experience` Professional experience
- `/education` Education and qualifications
- `/projects` Projects and achievements
- `/german` German tutoring landing
- `/veterinary` Veterinary Medicine portfolio
- `/blog` Educational articles
- `/blog/[slug]` Article detail
- `/contact` Contact

### Auth

- `/login`
- `/register`
- `/forgot-password`
- `/reset-password`
- `/pending` Waiting for admin approval

### Admin

- `/admin`
- `/admin/students`
- `/admin/students/[id]`
- `/admin/courses`
- `/admin/batches`
- `/admin/classes`
- `/admin/materials`
- `/admin/assignments`
- `/admin/announcements`
- `/admin/content`
- `/admin/settings`

### Student

- `/student`
- `/student/classes`
- `/student/materials`
- `/student/assignments`
- `/student/announcements`
- `/student/profile`

## Auth and authorization

1. Supabase Auth issues the session.
2. Middleware refreshes the session and blocks unauthenticated access to `/admin` and `/student`.
3. Server helpers load `profiles.role` and `profiles.status`. Client claims are ignored.
4. Students with `pending` or `rejected` status cannot use the student dashboard.
5. Admin bootstrap is a trusted server-side process. Users cannot promote themselves.

## Data access

- Public pages read published CMS rows through the anon key and RLS.
- Dashboards use the user session and RLS.
- The service role key is used only in trusted server scripts such as admin bootstrap. It is never sent to the browser.

## File storage

Private buckets:

- `learning-materials`
- `assignment-submissions`
- `portfolio-media` (public read for published images only, or signed URLs if kept private)

Uploads are authorized on the server. Downloads use short-lived signed URLs after an access check.

## Notifications

In-app rows in `notifications`. A channel interface will allow later email and WhatsApp adapters without changing LMS event producers.

Events:

- Registration approval
- New, rescheduled, or cancelled class
- New learning materials
- New homework
- Upcoming deadlines
- New announcements
- Assignment feedback

## Design system

Shared brand: navy, white, soft gray, subtle blue accents, generous whitespace.

- German section: academic, structured, course-focused
- Veterinary section: calm, clinical, educational
- Dashboards: task-oriented, not generic card grids

## Content rules

Placeholder identity until the owner supplies real data:

- Display name: `Owner Name`
- No invented licenses, degrees, jobs, or social URLs
- Veterinary pages must not present the site as a clinic or offer automated diagnoses
