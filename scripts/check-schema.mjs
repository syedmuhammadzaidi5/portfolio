import pg from "pg";
import { getDatabaseUrl } from "./load-env.mjs";

const { Client } = pg;

const expectedTables = [
  "profiles",
  "student_enrollments",
  "courses",
  "batches",
  "batch_students",
  "classes",
  "class_students",
  "learning_materials",
  "material_students",
  "material_batches",
  "material_levels",
  "assignments",
  "assignment_students",
  "assignment_batches",
  "assignment_attachments",
  "assignment_submissions",
  "announcements",
  "announcement_students",
  "notifications",
  "portfolio_content",
  "experience",
  "education",
  "certifications",
  "projects",
  "testimonials",
  "blog_posts",
  "veterinary_content",
];

async function main() {
  const client = new Client({
    connectionString: getDatabaseUrl().replace(/[?&]sslmode=[^&]+/g, ""),
    ssl: { rejectUnauthorized: false },
  });

  await client.connect();

  try {
    const { rows } = await client.query(
      `select table_name
       from information_schema.tables
       where table_schema = 'public'
       order by table_name`,
    );
    const existing = new Set(rows.map((row) => row.table_name));
    const missing = expectedTables.filter((table) => !existing.has(table));

    if (missing.length > 0) {
      throw new Error(`Missing tables: ${missing.join(", ")}`);
    }

    const counts = await client.query(`
      select
        (select count(*) from public.courses) as courses,
        (select count(*) from public.portfolio_content) as portfolio_content,
        (select count(*) from public.blog_posts) as blog_posts
    `);

    process.stdout.write(`Found ${expectedTables.length} application tables.\n`);
    process.stdout.write(
      `Seed counts: courses=${counts.rows[0].courses}, portfolio_content=${counts.rows[0].portfolio_content}, blog_posts=${counts.rows[0].blog_posts}\n`,
    );
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
