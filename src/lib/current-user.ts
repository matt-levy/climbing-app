import "server-only";
import { headers } from "next/headers";
import { auth } from "./auth";
import pool from "./db";

type CurrentUser = { id: string; displayName: string; username: string };

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user.emailVerified) return null;

  // Link by the library's authenticated identity, never by email alone. Existing
  // seed users remain separate and are not automatically claimed.
  const result = await pool.query<CurrentUser>(
    `INSERT INTO public.users (auth_user_id, username, email, display_name)
     VALUES ($1, 'climber_' || left(replace(gen_random_uuid()::text, '-', ''), 20), $2, left($3, 80))
     ON CONFLICT (auth_user_id) WHERE auth_user_id IS NOT NULL
     DO UPDATE SET auth_user_id = EXCLUDED.auth_user_id
     RETURNING id, display_name AS "displayName", username`,
    [session.user.id, session.user.email, session.user.name || "Climber"],
  );
  return result.rows[0];
}
