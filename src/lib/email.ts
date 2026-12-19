import "server-only";
import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import nodemailer from "nodemailer";

type Email = { to: string; subject: string; text: string };

export async function sendEmail(message: Email) {
  const smtpUrl = process.env.SMTP_URL;
  if (smtpUrl) {
    const from = process.env.EMAIL_FROM;
    if (!from) throw new Error("EMAIL_FROM is required when using SMTP.");
    await nodemailer.createTransport(smtpUrl).sendMail({ ...message, from });
    return;
  }

  if (process.env.NODE_ENV !== "development") {
    throw new Error("SMTP_URL and EMAIL_FROM are required to send email.");
  }

  // Local messages contain one-time links: never expose this folder over HTTP.
  const directory = path.join(process.cwd(), ".next", "dev-mail");
  await mkdir(directory, { recursive: true, mode: 0o700 });
  await writeFile(path.join(directory, `${Date.now()}-${randomUUID()}.txt`),
    `To: ${message.to}\nSubject: ${message.subject}\n\n${message.text}\n`, { mode: 0o600 });
}
