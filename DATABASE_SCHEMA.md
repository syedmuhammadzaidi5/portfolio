# Database Schema

PostgreSQL on Supabase. All primary keys are UUIDs. Tables include `created_at` and `updated_at` unless noted. Seed data must be labeled as placeholder content.

Migrations live in `supabase/migrations/`. Placeholder rows live in `supabase/seed.sql`. Apply both with `npm run db:apply`.

## Enums

- `user_role`: `admin`, `student`
- `account_status`: `pending`, `approved`, `rejected`, `suspended`
- `german_level`: `A1`, `A2`, `B1`, `B2`
- `class_status`: `scheduled`, `completed`, `cancelled`
- `publish_status`: `draft`, `published`
- `material_type`: `pdf`, `doc`, `ppt`, `image`, `audio`, `external`, `drive`, `youtube`
- `material_category`: `grammar`, `vocabulary`, `reading`, `listening`, `speaking`, `writing`, `homework`, `class_notes`, `exam_preparation`
- `submission_status`: `submitted`, `reviewed`, `returned`
- `notification_type`: `registration_approved`, `class_created`, `class_rescheduled`, `class_cancelled`, `material_added`, `assignment_added`, `deadline_upcoming`, `announcement`, `assignment_feedback`

## Identity

### profiles

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | References `auth.users(id)` |
| email | text unique | |
| full_name | text | |
| phone | text | nullable |
| role | user_role | Default `student` |
| status | account_status | Students start `pending`; admin is `approved` |
| avatar_url | text | nullable |
| created_at | timestamptz | |
| updated_at | timestamptz | |

Indexes: `role`, `status`.

A trigger creates a profile on signup. Role cannot be updated by the user through RLS.

### student_enrollments

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| student_id | uuid FK profiles | |
| course_id | uuid FK courses | nullable until assigned |
| german_level | german_level | Requested or assigned level |
| learning_goals | text | |
| message | text | optional registration message |
| status | text | `pending`, `active`, `completed`, `withdrawn` |
| enrolled_at | timestamptz | nullable |

Unique: `(student_id, course_id)` where `course_id` is not null.

## LMS catalog

### courses

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| title | text | |
| slug | text unique | |
| german_level | german_level | |
| description | text | |
| is_active | boolean | |

### batches

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| course_id | uuid FK courses | |
| name | text | |
| german_level | german_level | |
| start_date | date | |
| end_date | date | nullable |
| is_active | boolean | |

### batch_students

| Column | Type | Notes |
| --- | --- | --- |
| batch_id | uuid FK batches | |
| student_id | uuid FK profiles | |
| assigned_at | timestamptz | |

Primary key: `(batch_id, student_id)`.

## Classes

### classes

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| title | text | |
| description | text | |
| german_level | german_level | |
| batch_id | uuid FK batches | nullable |
| starts_at | timestamptz | UTC |
| ends_at | timestamptz | UTC |
| meet_url | text | nullable, manual |
| recording_url | text | nullable |
| status | class_status | |

Indexes: `starts_at`, `batch_id`, `status`.

### class_students

Individual assignment in addition to batch membership.

| Column | Type | Notes |
| --- | --- | --- |
| class_id | uuid FK classes | |
| student_id | uuid FK profiles | |

Primary key: `(class_id, student_id)`.

A student sees a class if they are in `class_students` or in the class batch via `batch_students`.

## Materials

### learning_materials

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| title | text | |
| description | text | |
| category | material_category | |
| material_type | material_type | |
| storage_path | text | nullable for links |
| external_url | text | nullable |
| class_id | uuid FK classes | nullable |
| created_by | uuid FK profiles | |

### material_students

`(material_id, student_id)` primary key.

### material_batches

`(material_id, batch_id)` primary key.

### material_levels

`(material_id, german_level)` primary key.

A student can access a material if it is assigned to them, their batch, their level, or a class they can see.

## Assignments

### assignments

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| title | text | |
| instructions | text | |
| due_at | timestamptz | |
| created_by | uuid FK profiles | |

### assignment_students

`(assignment_id, student_id)` primary key.

### assignment_batches

`(assignment_id, batch_id)` primary key.

### assignment_attachments

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| assignment_id | uuid FK assignments | |
| storage_path | text | |
| file_name | text | |

### assignment_submissions

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| assignment_id | uuid FK assignments | |
| student_id | uuid FK profiles | |
| text_answer | text | nullable |
| storage_path | text | nullable |
| status | submission_status | |
| grade | text | nullable |
| feedback | text | nullable |
| submitted_at | timestamptz | |
| reviewed_at | timestamptz | nullable |

Unique: `(assignment_id, student_id)` for the latest submission model. History can be added later with a version column if needed. MVP keeps one current submission per student per assignment and allows resubmission before review by updating the row, with `submitted_at` refreshed.

## Communication

### announcements

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| title | text | |
| body | text | |
| audience | text | `all`, `level`, `batch`, `students` |
| german_level | german_level | nullable |
| batch_id | uuid FK batches | nullable |
| published_at | timestamptz | nullable |

### announcement_students

`(announcement_id, student_id)` primary key.

### notifications

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| user_id | uuid FK profiles | |
| type | notification_type | |
| title | text | |
| body | text | |
| link | text | nullable |
| read_at | timestamptz | nullable |

Index: `(user_id, read_at)`.

## CMS

### portfolio_content

Singleton-style key/value or one-row profile document.

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| key | text unique | e.g. `site_profile`, `german_landing`, `veterinary_intro` |
| value | jsonb | Structured placeholder content |
| status | publish_status | |

### experience

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| identity | text | `german`, `veterinary`, `general` |
| title | text | |
| organization | text | placeholder until provided |
| location | text | nullable |
| start_date | date | nullable |
| end_date | date | nullable |
| description | text | |
| sort_order | int | |
| status | publish_status | |

### education

Same pattern as experience, plus `credential` text.

### certifications

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| identity | text | |
| name | text | |
| issuer | text | |
| issued_on | date | nullable |
| status | publish_status | |

### projects

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| title | text | |
| summary | text | |
| url | text | nullable |
| status | publish_status | |
| sort_order | int | |

### testimonials

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| quote | text | |
| attribution | text | placeholder |
| identity | text | |
| status | publish_status | |

### blog_posts

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| slug | text unique | |
| title | text | |
| excerpt | text | |
| body | text | |
| category | text | `german`, `veterinary`, `general` |
| status | publish_status | |
| published_at | timestamptz | nullable |

### veterinary_content

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| section | text | `intro`, `expertise`, `pet_care`, `livestock` |
| title | text | |
| body | text | |
| status | publish_status | |
| sort_order | int | |

## Relationships

```mermaid
erDiagram
  profiles ||--o{ student_enrollments : enrolls
  courses ||--o{ student_enrollments : has
  courses ||--o{ batches : has
  batches ||--o{ batch_students : contains
  profiles ||--o{ batch_students : joins
  batches ||--o{ classes : schedules
  classes ||--o{ class_students : assigns
  profiles ||--o{ class_students : attends
  learning_materials ||--o{ material_students : shares
  assignments ||--o{ assignment_submissions : receives
  profiles ||--o{ notifications : receives
```

## RLS intent

- Anonymous users read only `published` CMS and blog rows.
- Students read their own profile, enrollments, assigned classes, materials, assignments, submissions, announcements, and notifications.
- Students insert their own submissions and update their own profile fields except `role` and `status`.
- Admins have full access to LMS and CMS tables.
- No policy allows a user to set `role = admin`.

Detailed policies are implemented in `DB-003` and recorded in `SECURITY.md`.

## Storage

| Bucket | Public | Purpose |
| --- | --- | --- |
| learning-materials | no | Course files |
| assignment-submissions | no | Student uploads |
| assignment-attachments | no | Homework files |
| portfolio-media | limited | Profile and article images |

## Seed rules

- Use `Owner Name` and placeholder biography text.
- Do not invent licenses, employers, or degrees.
- Create A1–B2 placeholder courses.
- Do not seed a real admin password in SQL committed to git. Admin creation is documented in `SECURITY.md`.
