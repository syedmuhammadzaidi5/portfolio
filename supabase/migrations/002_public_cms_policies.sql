-- Public read access for published CMS content.
-- Full student/admin policies are completed in later auth tasks.

drop policy if exists "Public can read published portfolio content" on public.portfolio_content;
create policy "Public can read published portfolio content"
  on public.portfolio_content for select
  using (status = 'published');

drop policy if exists "Public can read published experience" on public.experience;
create policy "Public can read published experience"
  on public.experience for select
  using (status = 'published');

drop policy if exists "Public can read published education" on public.education;
create policy "Public can read published education"
  on public.education for select
  using (status = 'published');

drop policy if exists "Public can read published certifications" on public.certifications;
create policy "Public can read published certifications"
  on public.certifications for select
  using (status = 'published');

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects for select
  using (status = 'published');

drop policy if exists "Public can read published testimonials" on public.testimonials;
create policy "Public can read published testimonials"
  on public.testimonials for select
  using (status = 'published');

drop policy if exists "Public can read published blog posts" on public.blog_posts;
create policy "Public can read published blog posts"
  on public.blog_posts for select
  using (status = 'published');

drop policy if exists "Public can read published veterinary content" on public.veterinary_content;
create policy "Public can read published veterinary content"
  on public.veterinary_content for select
  using (status = 'published');

drop policy if exists "Public can read active courses" on public.courses;
create policy "Public can read active courses"
  on public.courses for select
  using (is_active = true);
