import Link from "next/link";
import LocalMailNotice from "../../components/LocalMailNotice/LocalMailNotice";

export const instant = false;

export default async function CheckEmailPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const nextQuery = next === "/climbs/new" ? "?next=%2Fclimbs%2Fnew" : "";
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#f7f7f4] px-4 py-12">
      <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">One more step</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Check your email</h1>
        <p className="mt-3 text-sm leading-6 text-stone-600">If this address can be registered, we&apos;ll send a verification link. Open it to confirm your email, then sign in.</p>
        <LocalMailNotice />
        <p className="mt-5 text-sm leading-6 text-stone-500">Can&apos;t find the message? Check your spam folder or request another link. If you already have an account, try signing in.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/verify-email${nextQuery}`} className="rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700">Resend verification</Link>
          <Link href={`/sign-in${nextQuery}`} className="rounded-xl border border-stone-200 px-4 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-50">Go to sign in</Link>
        </div>
      </div>
    </main>
  );
}
