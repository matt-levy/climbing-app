import { betterAuth } from "better-auth";
import pool from "./db";
import { sendEmail } from "./email";

export const auth = betterAuth({
  database: pool,
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      await sendEmail({ to: user.email, subject: "Reset your Crux password", text: `Use this link to reset your password:\n\n${url}\n\nIf you did not request this, you can ignore this email.` });
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendEmail({ to: user.email, subject: "Verify your Crux email", text: `Welcome to Crux! Verify your email using this link:\n\n${url}\n\nIf you did not create an account, you can ignore this email.` });
    },
  },
});
