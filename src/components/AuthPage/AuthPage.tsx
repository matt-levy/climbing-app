import Link from "next/link";
import type { ReactNode } from "react";

export default function AuthPage({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <main className="min-h-[calc(100vh-4rem)] bg-[#f7f7f4] px-4 py-12"><div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
    <Link href="/sign-in" className="text-sm font-semibold text-orange-700">&larr; Back to sign in</Link>
    <h1 className="mt-6 text-3xl font-bold tracking-tight">{title}</h1>
    <p className="mt-3 text-sm leading-6 text-stone-600">{description}</p>
    {children}
  </div></main>;
}
