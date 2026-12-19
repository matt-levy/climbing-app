"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { authClient } from "../../lib/auth-client";
import FormField, { formControlClassName } from "../FormField/FormField";

export default function ResetPasswordForm({ token }: { token?: string }) {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password") ?? "");
    if (password !== data.get("confirm")) { setMessage("The passwords do not match."); return; }
    setPending(true);
    try {
      const result = await authClient.resetPassword({ newPassword: password, token });
      if (result.error) setMessage("This link may have expired. Request a new reset link.");
      else { setDone(true); setMessage("Your password has been updated. You can sign in now."); window.history.replaceState(null, "", "/reset-password"); }
    } catch {
      setMessage("Could not reset your password. Please try again.");
    } finally { setPending(false); }
  }

  if (!token || done) return <div className="mt-6 space-y-4 text-sm"><p role="status">{done ? message : "This reset link is missing or expired."}</p><Link href={done ? "/sign-in" : "/forgot-password"} className="font-semibold text-orange-700">{done ? "Sign in" : "Request a new link"}</Link></div>;
  return <form onSubmit={submit} className="mt-6 space-y-4">
    <FormField id="password" label="New password" hint="Use at least 8 characters."><input id="password" name="password" type="password" autoComplete="new-password" minLength={8} maxLength={128} required aria-describedby="password-hint" className={formControlClassName} /></FormField>
    <FormField id="confirm" label="Confirm password"><input id="confirm" name="confirm" type="password" autoComplete="new-password" minLength={8} maxLength={128} required className={formControlClassName} /></FormField>
    {message && <p role="alert" className="text-sm text-red-700">{message}</p>}
    <button disabled={pending} className="rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">{pending ? "Please wait..." : "Update password"}</button>
  </form>;
}
