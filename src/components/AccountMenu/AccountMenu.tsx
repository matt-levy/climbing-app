import Link from "next/link";
import { getCurrentUser } from "../../lib/current-user";
import Avatar from "../Avatar/Avatar";
import { SignOutButton } from "../AuthButtons/AuthButtons";

export default async function AccountMenu() {
  const user = await getCurrentUser();
  if (!user) {
    return <Link href="/sign-in" className="rounded-lg px-2 py-2 text-sm font-semibold text-stone-600 hover:bg-stone-100">Sign in</Link>;
  }
  return (
    <div className="flex items-center gap-2">
      <span className="hidden text-sm font-semibold text-stone-700 sm:inline">{user.displayName}</span>
      <Avatar name={user.displayName} size={36} fallbackClassName="bg-stone-200 text-stone-700" />
      <SignOutButton />
    </div>
  );
}
