# Crux

Crux is a climbing community app built with Next.js and PostgreSQL. The feed reads posts from the database, and signed-in users can share a climb. Other community features are still placeholders.

## Local setup

1. Install Node.js and PostgreSQL. Create a PostgreSQL database named `climbing_app`.
2. Run `database/schema.sql` against that database. Optionally run `database/seed.sql` to add demo posts. You can use pgAdmin's Query Tool to run both files.
3. Install dependencies with `npm install` (or `npm.cmd install` in PowerShell if scripts are blocked).
4. Create `.env.local` in the project root:

   ```env
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/climbing_app
   BETTER_AUTH_URL=http://localhost:3000
   BETTER_AUTH_SECRET=YOUR_RANDOM_SECRET
   ```

   Generate a secret with `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"`. Keep it and the other credentials private. URL-encode any special characters in the database password. For production, use the deployed HTTPS URL and a separate strong secret.
5. Run `npm run db:migrate-auth`. This creates Better Auth's user, account, session, and verification tables and adds an authentication identity link to the existing Crux `users` table. Existing users and posts are preserved. Run the migration after the base schema for each new database.
6. Run `npm run dev` and open http://localhost:3000. Restart the server after changing environment variables.

## How sign-in and posting work

Better Auth handles email-and-password accounts and stores sessions in PostgreSQL. Passwords are hashed by the library. On first use, an authenticated identity gets a separate Crux profile with a generated username. Posts reference the Crux user's ID, and the server obtains that ID from the session when a climb is submitted. Existing seed accounts are not automatically linked to authentication accounts by email. If a new account has the same email as an existing Crux user, linking requires a deliberate migration rather than automatically claiming that profile.

New accounts must verify their email before signing in. Existing unverified accounts can request a new link from the sign-in page. Password reset links expire, and resetting a password signs out existing sessions.

In development, if no SMTP server is configured, messages are saved as text files in `.next/dev-mail/`. Open the newest file and follow the link to test verification or password recovery. These files contain private, temporary sign-in links; don't share them. They are local test messages and are not delivered to an inbox.

To deliver real email, configure an SMTP provider and add these values to `.env.local` (or your deployment's secret configuration):

```env
SMTP_URL=smtps://USERNAME:PASSWORD@smtp.example.com:465
EMAIL_FROM=Crux <noreply@example.com>
```

Use the SMTP URL supplied by your provider, URL-encoding credentials when needed. The app refuses to send email without SMTP outside development. Configure a verified sender and a production HTTPS `BETTER_AUTH_URL` before deploying. Review deployment security and email delivery before opening sign-up to real users.

## Project scripts

- `npm run dev` - start the development server
- `npm run lint` - check code style
- `npm run build` - create a production build
- `npm run db:migrate-auth` - create or update authentication tables and the Crux user link
