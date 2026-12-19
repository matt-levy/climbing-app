"use client";

import { useState, type FormEvent } from "react";
import { authClient } from "../../lib/auth-client";
import FormField, { formControlClassName } from "../FormField/FormField";

export default function EmailLinkForm({ purpose, next }: { purpose: "reset" | "verify"; next?: string }) {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    setPending(true);
    try {
      const result = purpose === "reset"
        ? await authClient.requestPasswordReset({ email, redirectTo: "/reset-password" })
        : await authClient.sendVerificationEmail({ email, callbackURL: `/sign-in?verified=1${next === "/climbs/new" ? "&next=%2Fclimbs%2Fnew" : ""}` });
      if (result.error && result.error.status !== 400 && result.error.status !== 404 && result.error.status !== 422) {
        setMessage("Could not send the request. Please try again later.");
      } else {
        setMessage(purpose === "reset" ? "If an account exists for that address, a reset link has been sent." : "If the account needs verification, a link has been sent.");
      }
    } catch {
      setMessage("Could not send the request. Please try again later.");
    } finally {
      setPending(false);
    }
  }

  return <form onSubmit={submit} className="mt-6 space-y-4">
    <FormField id="email" label="Email"><input id="email" name="email" type="email" required maxLength={320} autoComplete="email" className={formControlClassName} /></FormField>
    {message && <p role="status" className="text-sm text-stone-700">{message}</p>}
    <button disabled={pending} className="rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">{pending ? "Please wait..." : "Send link"}</button>
  </form>;
}
