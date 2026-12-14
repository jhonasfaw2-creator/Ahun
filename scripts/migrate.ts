import { cfg } from "@/lib/env";
import { getDb, closeDb } from "@/db/client";
import { topics } from "@/db/schema";
import { sources } from "@/db/schema";
import { count } from "drizzle-orm";

const db = getDb();
const t = db.select({ n: count() }).from(topics).get()?.n ?? 0;
const s = db.select({ n: count() }).from(sources).get()?.n ?? 0;
console.log(`Database ready at ${cfg().dbPath}: ${t} topics, ${s} sources.`);
closeDb();
