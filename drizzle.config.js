/* Drizzle Kit settings: where the schema is, where migrations go, which database.
   @next/env loads .env.local the same way Next.js does, so DATABASE_URL works here too. */
import { loadEnvConfig } from "@next/env";
import { defineConfig } from "drizzle-kit";

loadEnvConfig(process.cwd());

export default defineConfig({
  dialect: "postgresql",
  schema: "./db/schema.js",
  out: "./db/migrations",
  dbCredentials: { url: process.env.DATABASE_URL },
});
