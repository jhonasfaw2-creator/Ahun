import { count } from "drizzle-orm";
import { closeDb } from "@/db/client";
import { readyDb } from "@/db/ready";
import { sources, topics } from "@/db/schema";

// Usage: npm run db:migrate
// Applies migrations and loads the built-in topic packs.
const db = await readyDb();
const [t] = await db.select({ n: count() }).from(topics);
const [s] = await db.select({ n: count() }).from(sources);
console.log(`Database ready: ${t.n} topics, ${s.n} sources.`);
await closeDb();
