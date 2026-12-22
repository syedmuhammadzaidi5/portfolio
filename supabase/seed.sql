-- Placeholder seed data. Edit these values when the owner provides real details.
-- Do not insert real passwords or invented credentials.

insert into public.portfolio_content (key, value, status)
values
  (
    'site_profile',
    '{
      "displayName": "Owner Name",
      "headline": "German Language Tutor and Veterinary Medicine Professional",
      "shortBio": "Placeholder biography. Replace this text with the owner''s real introduction.",
      "email": "",
      "phone": "",
      "location": "Placeholder city"
    }'::jsonb,
    'published'
  ),
  (
    'german_landing',
    '{
      "title": "German Language Tutoring",
      "intro": "Placeholder German tutoring page."
    }'::jsonb,
    'published'
  ),
  (
    'veterinary_intro',
    '{
      "title": "Veterinary Medicine",
      "intro": "Placeholder veterinary biography.",
      "disclaimer": "This section is not a veterinary clinic and does not provide diagnoses."
    }'::jsonb,
    'published'
  )
on conflict (key) do update
set value = excluded.value,
    status = excluded.status,
    updated_at = timezone('utc', now());

insert into public.courses (title, slug, german_level, description, is_active)
values
  ('German A1', 'german-a1', 'A1', 'Placeholder beginner course.', true),
  ('German A2', 'german-a2', 'A2', 'Placeholder elementary course.', true),
  ('German B1', 'german-b1', 'B1', 'Placeholder intermediate course.', true),
  ('German B2', 'german-b2', 'B2', 'Placeholder upper-intermediate course.', true)
on conflict (slug) do update
set title = excluded.title,
    description = excluded.description,
    is_active = excluded.is_active,
    updated_at = timezone('utc', now());

insert into public.experience (identity, title, organization, description, sort_order, status)
select * from (
  values
    ('german', 'Placeholder German teaching role', 'Placeholder organization', 'Replace with the owner''s real teaching experience.', 1, 'published'::public.publish_status),
    ('veterinary', 'Placeholder veterinary role', 'Placeholder organization', 'Replace with the owner''s real veterinary experience.', 2, 'published'::public.publish_status)
) as seed(identity, title, organization, description, sort_order, status)
where not exists (
  select 1 from public.experience e where e.title = seed.title
);

insert into public.education (identity, title, organization, credential, description, sort_order, status)
select * from (
  values
    ('german', 'Placeholder German language qualification', 'Placeholder institution', 'Placeholder credential', 'Replace with real education details.', 1, 'published'::public.publish_status),
    ('veterinary', 'Placeholder veterinary qualification', 'Placeholder institution', 'Placeholder credential', 'Replace with real education details.', 2, 'published'::public.publish_status)
) as seed(identity, title, organization, credential, description, sort_order, status)
where not exists (
  select 1 from public.education e where e.title = seed.title
);

insert into public.projects (title, summary, status, sort_order)
select 'Placeholder project', 'Dummy project entry. Replace with a real achievement if one is provided.', 'published'::public.publish_status, 1
where not exists (
  select 1 from public.projects where title = 'Placeholder project'
);

insert into public.testimonials (quote, attribution, identity, status)
select
  'Placeholder testimonial. Replace with a real quote only if the owner provides one.',
  'Placeholder student',
  'german',
  'published'::public.publish_status
where not exists (
  select 1 from public.testimonials where attribution = 'Placeholder student'
);

insert into public.blog_posts (slug, title, excerpt, body, category, status, published_at)
values
  (
    'placeholder-german-study-tips',
    'Placeholder German study tips',
    'Dummy article for German learners.',
    'This is placeholder article content. Edit it in the CMS or seed file.',
    'german',
    'published',
    timezone('utc', now())
  ),
  (
    'placeholder-animal-care-basics',
    'Placeholder animal care basics',
    'Dummy educational article for animal care awareness.',
    'This is placeholder veterinary education content. It is not a diagnosis or clinic service.',
    'veterinary',
    'published',
    timezone('utc', now())
  )
on conflict (slug) do update
set title = excluded.title,
    excerpt = excluded.excerpt,
    body = excluded.body,
    status = excluded.status,
    updated_at = timezone('utc', now());

insert into public.veterinary_content (section, title, body, status, sort_order)
select * from (
  values
    ('intro', 'Placeholder veterinary introduction', 'Replace with the owner''s real professional introduction.', 'published'::public.publish_status, 1),
    ('expertise', 'Placeholder expertise', 'Companion animal care awareness, livestock awareness, and preventive education.', 'published'::public.publish_status, 2),
    ('pet_care', 'Placeholder pet care awareness', 'Educational dummy content about routine pet care.', 'published'::public.publish_status, 3),
    ('livestock', 'Placeholder livestock awareness', 'Educational dummy content about livestock care.', 'published'::public.publish_status, 4)
) as seed(section, title, body, status, sort_order)
where not exists (
  select 1 from public.veterinary_content v where v.section = seed.section and v.title = seed.title
);
