import { afterEach, describe, expect, it } from "vitest";
import { cfg } from "@/lib/env";

describe("databaseUrl", () => {
  const saved = process.env.AHUN_DATABASE_URL;
  afterEach(() => {
    if (saved === undefined) delete process.env.AHUN_DATABASE_URL;
    else process.env.AHUN_DATABASE_URL = saved;
  });

  it("databaseUrl defaults to local Postgres", () => {
    delete process.env.AHUN_DATABASE_URL;
    expect(cfg().databaseUrl).toBe("postgres://ahun:ahun@localhost:5433/ahun");
  });
  it("databaseUrl reads AHUN_DATABASE_URL", () => {
    process.env.AHUN_DATABASE_URL = "memory://";
    expect(cfg().databaseUrl).toBe("memory://");
  });
});
