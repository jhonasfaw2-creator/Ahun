import { existsSync } from "node:fs";
import { closeDb } from "@/db/client";
import { importV1 } from "@/db/import-v1";
import { readyDb } from "@/db/ready";

// Usage: npm run import-v1 -- ./data/ahun.db
// Copies a v1 SQLite database into the (empty) Postgres database in AHUN_DATABASE_URL.
const file = process.argv[2];
if (!file || !existsSync(file)) {
  console.error(file ? `No such file: ${file}` : "Usage: npm run import-v1 -- <path to v1 .db file>");
  process.exit(1);
}
const db = await readyDb();
try {
  const report = await importV1(file, db);
  console.log(`Imported ${file}:`);
  for (const [table, n] of Object.entries(report)) console.log(`  ${table.padEnd(13)} ${n.toLocaleString("en-US")}`);
} catch (err) {
  console.error(`Import failed: ${err instanceof Error ? err.message : String(err)}`);
  process.exitCode = 1;
} finally {
  await closeDb();
}
