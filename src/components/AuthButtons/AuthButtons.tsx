"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "../../lib/auth-client";
import FormField, { formControlClassName } from "../FormField/FormField";
import { validateAuthField, type AuthField } from "../../lib/auth-form-validation";

export function AuthForm({ callbackURL = "/", creatingAccount = false }: { callbackURL?: string; creatingAccount?: boolean }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<AuthField, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<AuthField, boolean>>>({});
  const requestVersions = useRef<Record<AuthField, number>>({ name: 0, email: 0, password: 0 });
  const router = useRouter();

  function updateError(field: AuthField, value: string) {
    const result = validateAuthField(field, value);
    setFieldErrors((previous) => ({ ...previous, [field]: result ?? undefined }));
  }

  function handleChange(field: AuthField, value: string) {
    requestVersions.current[field]++;
    if (touched[field]) updateError(field, value);
  }

  async function handleBlur(field: AuthField, value: string) {
    setTouched((previous) => ({ ...previous, [field]: true }));
    updateError(field, value);
    // Password requirements can be checked locally; don't send passwords in
    // extra requests. Sign-in and sign-up already submit them securely.
    if (field === "password") return;
    const version = ++requestVersions.current[field];
    try {
      const response = await fetch("/api/form-validation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field, value }),
      });
      if (!response.ok) return;
      const result: { error: string | null } = await response.json();
      if (requestVersions.current[field] === version) {
        setFieldErrors((previous) => ({ ...previous, [field]: result.error ?? undefined }));
      }
    } catch {
      // The local check remains available when the validation request fails.
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const name = String(data.get("name") ?? "").trim();
    const fields: AuthField[] = creatingAccount ? ["name", "email", "password"] : ["email", "password"];
    const values = { name, email, password };
    for (const field of fields) requestVersions.current[field]++;
    const errors = Object.fromEntries(fields.map((field) => [field, validateAuthField(field, values[field]) ?? undefined])) as Partial<Record<AuthField, string>>;
    setFieldErrors(errors);
    setTouched(Object.fromEntries(fields.map((field) => [field, true])));
    if (fields.some((field) => errors[field])) {
      setError("Please check the highlighted fields.");
      return;
    }
    setPending(true);
    setError("");
    try {
      const verificationCallback = `/sign-in?verified=1${callbackURL === "/climbs/new" ? "&next=%2Fclimbs%2Fnew" : ""}`;
      const result = creatingAccount
        ? await authClient.signUp.email({ name, email, password, callbackURL: verificationCallback })
        : await authClient.signIn.email({ email, password });
      if (result.error) {
        setError(creatingAccount ? "Could not create your account. Check your details and try again." : "Could not sign in. Check your credentials and verify your email.");
        return;
      }
      if (creatingAccount) {
        router.push(`/check-email${callbackURL === "/climbs/new" ? "?next=%2Fclimbs%2Fnew" : ""}`);
        return;
      }
      router.push(callbackURL);
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {creatingAccount && <FormField id="auth-name" label="Display name"><input id="auth-name" name="name" required maxLength={80} autoComplete="name" className={formControlClassName} onChange={(event) => handleChange("name", event.currentTarget.value)} onBlur={(event) => void handleBlur("name", event.currentTarget.value)} aria-invalid={!!fieldErrors.name} aria-describedby={fieldErrors.name ? "auth-name-error" : undefined} />{fieldErrors.name && <p id="auth-name-error" className="mt-2 text-sm text-red-700">{fieldErrors.name}</p>}</FormField>}
      <FormField id="auth-email" label="Email"><input id="auth-email" name="email" type="email" required maxLength={320} autoComplete="email" className={formControlClassName} onChange={(event) => handleChange("email", event.currentTarget.value)} onBlur={(event) => void handleBlur("email", event.currentTarget.value)} aria-invalid={!!fieldErrors.email} aria-describedby={fieldErrors.email ? "auth-email-error" : undefined} />{fieldErrors.email && <p id="auth-email-error" className="mt-2 text-sm text-red-700">{fieldErrors.email}</p>}</FormField>
      <FormField id="auth-password" label="Password" hint={creatingAccount ? "Use at least 8 characters." : undefined}><input id="auth-password" name="password" type="password" required minLength={8} maxLength={128} autoComplete={creatingAccount ? "new-password" : "current-password"} onChange={(event) => handleChange("password", event.currentTarget.value)} onBlur={(event) => void handleBlur("password", event.currentTarget.value)} aria-invalid={!!fieldErrors.password} aria-describedby={[creatingAccount && "auth-password-hint", fieldErrors.password && "auth-password-error"].filter(Boolean).join(" ") || undefined} className={formControlClassName} />{fieldErrors.password && <p id="auth-password-error" className="mt-2 text-sm text-red-700">{fieldErrors.password}</p>}</FormField>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button type="submit" disabled={pending} className="rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50">
        {pending ? "Please wait..." : creatingAccount ? "Create account" : "Sign in"}
      </button>
      <p className="text-sm text-stone-600">
        {creatingAccount ? "Already have an account? " : "New to Crux? "}
        <Link href={`${creatingAccount ? "/sign-in" : "/sign-up"}${callbackURL === "/climbs/new" ? "?next=%2Fclimbs%2Fnew" : ""}`} className="font-semibold text-orange-700 hover:text-orange-800">{creatingAccount ? "Sign in" : "Create an account"}</Link>
      </p>
      {!creatingAccount && <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm"><Link href="/forgot-password" className="font-semibold text-orange-700">Forgot password?</Link><Link href="/verify-email" className="font-semibold text-orange-700">Resend verification</Link></div>}
    </form>
  );
}

export function SignOutButton() {
  const [error, setError] = useState("");
  const router = useRouter();

  async function signOut() {
    try {
      const result = await authClient.signOut();
      if (result.error) throw result.error;
      router.push("/");
      router.refresh();
    } catch {
      setError("Could not sign out. Please try again.");
    }
  }

  return (
    <div>
      <button type="button" onClick={signOut} className="rounded-lg px-2 py-2 text-sm font-semibold text-stone-600 hover:bg-stone-100">Sign out</button>
      {error && <p role="alert" className="text-xs text-red-700">{error}</p>}
    </div>
  );
}
