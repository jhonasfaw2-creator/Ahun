import fs from "node:fs";
import { closeDb } from "@/db/client";
import { readyDb } from "@/db/ready";
import { buildDigest } from "@/digest/build";
import { cfg } from "@/lib/env";

// Usage: npm run digest:preview   (writes digest-preview.html you can open in a browser)
const db = await readyDb();
const d = await buildDigest(db, { tz: cfg().tz, publicUrl: cfg().publicUrl });
fs.writeFileSync("digest-preview.html", d.html);
console.log(`${d.subject}\nWrote digest-preview.html (${d.count} stories).`);
await closeDb();
