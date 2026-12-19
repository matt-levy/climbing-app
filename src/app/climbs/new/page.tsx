import Link from "next/link";
import FormField, {
  formControlClassName,
} from "../../../components/FormField/FormField";
import { shareClimb } from "./actions";
import { getCurrentUser } from "../../../lib/current-user";
import { redirect } from "next/navigation";

export const instant = false;

export default async function NewClimbPage() {
  if (!await getCurrentUser()) redirect("/sign-in?next=%2Fclimbs%2Fnew");
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#f7f7f4] px-4 py-8 text-stone-900 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="text-sm font-semibold text-orange-700 hover:text-orange-800"
        >
          &larr; Back to your feed
        </Link>

        <div className="mt-6 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
            Share the stoke
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Share a climb
          </h1>
          <p className="mt-2 text-sm leading-6 text-stone-500">
            Tell your climbing circle about a send, a project, or a good day
            out.
          </p>

          <form action={shareClimb} className="mt-8 space-y-6">
            <FormField
              id="caption"
              label="Your story"
              hint="Tell us about your climb. This field is required."
            >
              <textarea
                id="caption"
                name="caption"
                rows={5}
                required
                aria-describedby="caption-hint"
                placeholder="How did it go?"
                className={`${formControlClassName} resize-y`}
              />
            </FormField>

            <div className="border-t border-stone-100 pt-6">
              <h2 className="text-base font-bold">Climb details</h2>
              <p className="mt-1 text-sm text-stone-500">
                Add any details you want to share. These are optional.
              </p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <FormField id="climbName" label="Climb name">
                  <input
                    id="climbName"
                    name="climbName"
                    type="text"
                    maxLength={120}
                    placeholder="e.g. High Exposure"
                    className={formControlClassName}
                  />
                </FormField>
                <FormField id="grade" label="Grade">
                  <input
                    id="grade"
                    name="grade"
                    type="text"
                    maxLength={20}
                    placeholder="e.g. 5.6 or V5"
                    className={formControlClassName}
                  />
                </FormField>
                <FormField id="climbingStyle" label="Climbing style">
                  <select
                    id="climbingStyle"
                    name="climbingStyle"
                    defaultValue=""
                    className={formControlClassName}
                  >
                    <option value="">Select a style</option>
                    <option value="Bouldering">Bouldering</option>
                    <option value="Sport">Sport</option>
                    <option value="Trad">Trad</option>
                    <option value="Top rope">Top rope</option>
                    <option value="Other">Other</option>
                  </select>
                </FormField>
                <FormField id="location" label="Location">
                  <input
                    id="location"
                    name="location"
                    type="text"
                    maxLength={160}
                    placeholder="e.g. The Gunks, New York"
                    className={formControlClassName}
                  />
                </FormField>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-6">
              <div className="flex items-center gap-3">
                <Link
                  href="/"
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-stone-600 hover:bg-stone-100"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  className="rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Share climb
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
