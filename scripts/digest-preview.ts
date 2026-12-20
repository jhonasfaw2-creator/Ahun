import fs from "node:fs";
import { closeDb } from "@/db/client";
import { readyDb } from "@/db/ready";
import { buildDigest } from "@/digest/build";
import { cfg } from "@/lib/env";
import { resolveUserId } from "./user-arg";

// Usage: npm run digest:preview [-- --user <id>]   (writes digest-preview.html you can open in a browser)
const db = await readyDb();
try {
  const userId = await resolveUserId(db);
  const d = await buildDigest(db, userId, { tz: cfg().tz, publicUrl: cfg().publicUrl });
  fs.writeFileSync("digest-preview.html", d.html);
  console.log(`${d.subject}\nWrote digest-preview.html (${d.count} stories) for user ${userId}.`);
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
} finally {
  await closeDb();
}
