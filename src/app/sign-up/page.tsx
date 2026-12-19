import Link from "next/link";
import { AuthForm } from "../../components/AuthButtons/AuthButtons";

export const instant = false;

export default async function SignUpPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const callbackURL = next === "/climbs/new" ? next : "/";
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#f7f7f4] px-4 py-12">
      <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
        <Link href="/" className="text-sm font-semibold text-orange-700">&larr; Back to your feed</Link>
        <h1 className="mt-6 text-3xl font-bold tracking-tight">Create your account</h1>
        <p className="mt-3 text-sm leading-6 text-stone-600">Join Crux to share climbs with your community.</p>
        <div className="mt-6"><AuthForm callbackURL={callbackURL} creatingAccount /></div>
      </div>
    </main>
  );
}
