import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import pg from "pg";
import { getDatabaseUrl } from "./load-env.mjs";

const { Client } = pg;

async function runSql(client, label, sql) {
  process.stdout.write(`Applying ${label}...\n`);
  await client.query(sql);
}

async function main() {
  const client = new Client({
    connectionString: getDatabaseUrl().replace(/[?&]sslmode=[^&]+/g, ""),
    ssl: { rejectUnauthorized: false },
  });

  await client.connect();

  try {
    const migrationsDir = resolve(process.cwd(), "supabase/migrations");
    const files = readdirSync(migrationsDir)
      .filter((file) => file.endsWith(".sql"))
      .sort();

    for (const file of files) {
      const sql = readFileSync(resolve(migrationsDir, file), "utf8");
      await runSql(client, file, sql);
    }

    const seed = readFileSync(resolve(process.cwd(), "supabase/seed.sql"), "utf8");
    await runSql(client, "seed.sql", seed);
    process.stdout.write("Database schema and placeholder seed are ready.\n");
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
