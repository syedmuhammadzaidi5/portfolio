-- Initial schema for the owner portfolio and German LMS.
-- Safe to re-run: objects are created only when missing.

create extension if not exists "pgcrypto";

do $$ begin
  create type public.user_role as enum ('admin', 'student');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.account_status as enum ('pending', 'approved', 'rejected', 'suspended');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.german_level as enum ('A1', 'A2', 'B1', 'B2');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.class_status as enum ('scheduled', 'completed', 'cancelled');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.publish_status as enum ('draft', 'published');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.material_type as enum ('pdf', 'doc', 'ppt', 'image', 'audio', 'external', 'drive', 'youtube');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.material_category as enum (
    'grammar', 'vocabulary', 'reading', 'listening', 'speaking',
    'writing', 'homework', 'class_notes', 'exam_preparation'
  );
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.submission_status as enum ('submitted', 'reviewed', 'returned');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.notification_type as enum (
    'registration_approved', 'class_created', 'class_rescheduled', 'class_cancelled',
    'material_added', 'assignment_added', 'deadline_upcoming', 'announcement',
    'assignment_feedback'
  );
exception when duplicate_object then null;
end $$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text not null,
  phone text,
  role public.user_role not null default 'student',
  status public.account_status not null default 'pending',
  avatar_url text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  german_level public.german_level not null,
  description text not null default '',
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.student_enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  course_id uuid references public.courses (id) on delete set null,
  german_level public.german_level not null,
  learning_goals text not null default '',
  message text,
  status text not null default 'pending',
  enrolled_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create unique index if not exists student_enrollments_student_course_uidx
  on public.student_enrollments (student_id, course_id)
  where course_id is not null;

create table if not exists public.batches (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  name text not null,
  german_level public.german_level not null,
  start_date date,
  end_date date,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.batch_students (
  batch_id uuid not null references public.batches (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  assigned_at timestamptz not null default timezone('utc', now()),
  primary key (batch_id, student_id)
);

create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  german_level public.german_level not null,
  batch_id uuid references public.batches (id) on delete set null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  meet_url text,
  recording_url text,
  status public.class_status not null default 'scheduled',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.class_students (
  class_id uuid not null references public.classes (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  primary key (class_id, student_id)
);

create table if not exists public.learning_materials (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category public.material_category not null,
  material_type public.material_type not null,
  storage_path text,
  external_url text,
  class_id uuid references public.classes (id) on delete set null,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.material_students (
  material_id uuid not null references public.learning_materials (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  primary key (material_id, student_id)
);

create table if not exists public.material_batches (
  material_id uuid not null references public.learning_materials (id) on delete cascade,
  batch_id uuid not null references public.batches (id) on delete cascade,
  primary key (material_id, batch_id)
);

create table if not exists public.material_levels (
  material_id uuid not null references public.learning_materials (id) on delete cascade,
  german_level public.german_level not null,
  primary key (material_id, german_level)
);

create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  instructions text not null default '',
  due_at timestamptz,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.assignment_students (
  assignment_id uuid not null references public.assignments (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  primary key (assignment_id, student_id)
);

create table if not exists public.assignment_batches (
  assignment_id uuid not null references public.assignments (id) on delete cascade,
  batch_id uuid not null references public.batches (id) on delete cascade,
  primary key (assignment_id, batch_id)
);

create table if not exists public.assignment_attachments (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments (id) on delete cascade,
  storage_path text not null,
  file_name text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.assignment_submissions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  text_answer text,
  storage_path text,
  status public.submission_status not null default 'submitted',
  grade text,
  feedback text,
  submitted_at timestamptz not null default timezone('utc', now()),
  reviewed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (assignment_id, student_id)
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  audience text not null default 'all',
  german_level public.german_level,
  batch_id uuid references public.batches (id) on delete set null,
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.announcement_students (
  announcement_id uuid not null references public.announcements (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  primary key (announcement_id, student_id)
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  type public.notification_type not null,
  title text not null,
  body text not null default '',
  link text,
  read_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.portfolio_content (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value jsonb not null default '{}'::jsonb,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.experience (
  id uuid primary key default gen_random_uuid(),
  identity text not null default 'general',
  title text not null,
  organization text not null,
  location text,
  start_date date,
  end_date date,
  description text not null default '',
  sort_order integer not null default 0,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  identity text not null default 'general',
  title text not null,
  organization text not null,
  credential text,
  location text,
  start_date date,
  end_date date,
  description text not null default '',
  sort_order integer not null default 0,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  identity text not null default 'general',
  name text not null,
  issuer text not null,
  issued_on date,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text not null default '',
  url text,
  status public.publish_status not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  attribution text not null,
  identity text not null default 'general',
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  body text not null default '',
  category text not null default 'general',
  status public.publish_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.veterinary_content (
  id uuid primary key default gen_random_uuid(),
  section text not null,
  title text not null,
  body text not null default '',
  status public.publish_status not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists profiles_role_idx on public.profiles (role);
create index if not exists profiles_status_idx on public.profiles (status);
create index if not exists classes_starts_at_idx on public.classes (starts_at);
create index if not exists classes_batch_id_idx on public.classes (batch_id);
create index if not exists classes_status_idx on public.classes (status);
create index if not exists notifications_user_read_idx on public.notifications (user_id, read_at);
create index if not exists blog_posts_status_idx on public.blog_posts (status);
create index if not exists veterinary_content_section_idx on public.veterinary_content (section);

do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'profiles', 'courses', 'student_enrollments', 'batches', 'classes',
    'learning_materials', 'assignments', 'assignment_attachments',
    'assignment_submissions', 'announcements', 'notifications',
    'portfolio_content', 'experience', 'education', 'certifications',
    'projects', 'testimonials', 'blog_posts', 'veterinary_content'
  ]
  loop
    execute format('drop trigger if exists set_updated_at on public.%I', tbl);
    execute format(
      'create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()',
      tbl
    );
  end loop;
end $$;

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.student_enrollments enable row level security;
alter table public.batches enable row level security;
alter table public.batch_students enable row level security;
alter table public.classes enable row level security;
alter table public.class_students enable row level security;
alter table public.learning_materials enable row level security;
alter table public.material_students enable row level security;
alter table public.material_batches enable row level security;
alter table public.material_levels enable row level security;
alter table public.assignments enable row level security;
alter table public.assignment_students enable row level security;
alter table public.assignment_batches enable row level security;
alter table public.assignment_attachments enable row level security;
alter table public.assignment_submissions enable row level security;
alter table public.announcements enable row level security;
alter table public.announcement_students enable row level security;
alter table public.notifications enable row level security;
alter table public.portfolio_content enable row level security;
alter table public.experience enable row level security;
alter table public.education enable row level security;
alter table public.certifications enable row level security;
alter table public.projects enable row level security;
alter table public.testimonials enable row level security;
alter table public.blog_posts enable row level security;
alter table public.veterinary_content enable row level security;
