import { count } from "drizzle-orm";
import { closeDb, DbUnreachableError, getDb, migrateDb } from "@/db/client";
import { sources, topics } from "@/db/schema";
import { syncPacks } from "@/packs/sync";

// Usage: npm run db:migrate
// Applies migrations and loads the built-in topic packs.
try {
  const db = getDb();
  await migrateDb(db);
  await syncPacks(db);
  const [t] = await db.select({ n: count() }).from(topics);
  const [s] = await db.select({ n: count() }).from(sources);
  console.log(`Database ready: ${t.n} topics, ${s.n} sources.`);
} catch (err) {
  if (err instanceof DbUnreachableError) {
    console.error(err.message);
    process.exitCode = 1;
  } else throw err;
} finally {
  await closeDb();
}
