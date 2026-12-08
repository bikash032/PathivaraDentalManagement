import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx --env-file=.env prisma/seed.ts",
  },
  datasource: {
    // Not env(): that throws when unset, and `prisma generate` (run on every
    // build) does not need a database.
    url: process.env.DATABASE_URL ?? "",
  },
});
