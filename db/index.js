/* Luciole · the database connection, for SERVER code only
   (Route Handlers, Server Components). Never import it in a "use client" file:
   the password in DATABASE_URL must never reach the browser.

   In development, Next.js reloads files on every save; keeping the pool on
   globalThis avoids opening a new set of connections each time.          */
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const pool = globalThis.lucioleDbPool ?? new Pool({ connectionString: process.env.DATABASE_URL });
if (process.env.NODE_ENV !== "production") globalThis.lucioleDbPool = pool;

export const db = drizzle(pool, { schema });
