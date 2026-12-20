import type { Db } from "@/db/client";
import { users } from "@/db/schema";

/**
 * Pick the user for a command-line script: `--user <id>` / `--user=<id>`, or the only account in
 * the database. Throws a clear message when there is no account or the choice is ambiguous.
 */
export async function resolveUserId(db: Db, argv = process.argv): Promise<string> {
  const i = argv.indexOf("--user");
  const want = i > -1 ? argv[i + 1] : argv.find((a) => a.startsWith("--user="))?.slice("--user=".length);
  if (want) return want;

  const rows = await db.select({ id: users.id }).from(users).limit(2);
  if (rows.length === 0) throw new Error("No account exists yet. Create one in Ahun, or pass --user <id>.");
  if (rows.length > 1) throw new Error(`More than one account exists. Pass --user <id>, for example: --user ${rows[0].id}`);
  return rows[0].id;
}
