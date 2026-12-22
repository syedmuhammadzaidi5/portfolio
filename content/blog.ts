export const blogPosts = [
  {
    slug: "placeholder-german-study-tips",
    title: "Placeholder German study tips",
    excerpt: "Dummy article for German learners. Edit this in content/blog.ts.",
    body:
      "This is placeholder article content for German learners. Replace it with a real educational post when the owner is ready. Focus on study habits, level goals, and classroom preparation—not invented credentials.",
    category: "german",
    status: "published",
  },
  {
    slug: "placeholder-animal-care-basics",
    title: "Placeholder animal care basics",
    excerpt: "Dummy educational article for animal care awareness.",
    body:
      "This is placeholder veterinary education content. It is meant for awareness and learning only. It is not a diagnosis, treatment plan, or clinic service.",
    category: "veterinary",
    status: "published",
  },
  {
    slug: "placeholder-livestock-awareness",
    title: "Placeholder livestock awareness",
    excerpt: "Educational dummy article about livestock care awareness.",
    body:
      "Placeholder content about livestock health awareness. Replace with owner-approved educational material. This is not veterinary treatment advice.",
    category: "veterinary",
    status: "published",
  },
] as const;

export function getPublishedPosts() {
  return blogPosts.filter((post) => post.status === "published");
}

export function getPostBySlug(slug: string) {
  return getPublishedPosts().find((post) => post.slug === slug);
}
