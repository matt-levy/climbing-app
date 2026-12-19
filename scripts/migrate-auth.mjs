import nextEnv from "@next/env";
import pg from "pg";
import { betterAuth } from "better-auth";
import { getMigrations } from "better-auth/db/migration";

nextEnv.loadEnvConfig(process.cwd());
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
try {
  const auth = betterAuth({ database: pool, secret: process.env.BETTER_AUTH_SECRET });
  const { runMigrations } = await getMigrations(auth.options);
  await runMigrations();
  await pool.query(`
    ALTER TABLE public.users ADD COLUMN IF NOT EXISTS auth_user_id TEXT REFERENCES public."user"(id);
    CREATE UNIQUE INDEX IF NOT EXISTS users_auth_user_id_idx ON public.users(auth_user_id) WHERE auth_user_id IS NOT NULL;
  `);
  console.log("Authentication tables and user link are ready.");
} finally {
  await pool.end();
}
