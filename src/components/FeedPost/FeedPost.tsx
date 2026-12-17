import Link from "next/link";
import Avatar from "../Avatar/Avatar";

type FeedPostProps = {
  displayName: string;
  username: string;
  createdAt: Date;
  location: string | null;
  caption: string;
  climbName: string | null;
  grade: string | null;
  climbingStyle: string | null;
};

export default function FeedPost({
  displayName,
  username,
  createdAt,
  location,
  caption,
  climbName,
  grade,
  climbingStyle,
}: FeedPostProps) {
  const dateLabel = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(createdAt);
  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm">
      <div className="flex items-center gap-3 px-4 py-4 sm:px-5">
        <Link
          href={`/people/${username}`}
          aria-label={`${displayName}'s profile`}
          className="rounded-full"
        >
          <Avatar
            name={displayName}
            size={40}
          />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-1.5 text-sm">
            <Link
              href={`/people/${username}`}
              className="font-bold text-stone-900 hover:text-orange-700"
            >
              {displayName}
            </Link>
            <span className="text-stone-400">·</span>
            <span className="text-xs text-stone-400">{dateLabel}</span>
          </div>
          {location && <Link
            href="/gyms"
            className="mt-0.5 flex items-center gap-1 text-xs text-stone-500 hover:text-orange-700"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="size-3"
              aria-hidden="true"
            >
              <path
                d="M8 14s5-4.1 5-8A5 5 0 0 0 3 6c0 3.9 5 8 5 8Z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <circle
                cx="8"
                cy="6"
                r="1.5"
                stroke="currentColor"
                strokeWidth="1.3"
              />
            </svg>
            {location}
          </Link>}
        </div>
        <button
          type="button"
          aria-label="More post options"
          className="rounded-lg px-2 py-1 text-xl leading-none text-stone-400 hover:bg-stone-100"
        >
          ···
        </button>
      </div>
      <p className="px-4 pb-4 text-sm leading-6 text-stone-700 sm:px-5">
        {caption}
      </p>
      {(climbName || climbingStyle || grade) && <div className="flex items-center gap-3 px-4 py-4 sm:px-5">
        <span className="flex size-10 items-center justify-center rounded-xl bg-orange-50 text-lg">
          🧗
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-stone-900">{climbName}</p>
          <p className="mt-0.5 text-xs text-stone-500">
            {climbingStyle} {climbingStyle && grade && <span className="mx-1 text-stone-300">{"\u00b7"}</span>}
            <span className="font-bold text-orange-700">{grade}</span>
          </p>
        </div>
        <Link
          href="/explore"
          className="rounded-lg border border-stone-200 px-3 py-2 text-xs font-bold text-stone-600 transition hover:border-orange-300 hover:text-orange-700"
        >
          View climb
        </Link>
      </div>}
      <div className="mx-4 border-t border-stone-100 sm:mx-5" />
      <div className="flex items-center justify-between px-3 py-2 sm:px-4">
        <div className="flex gap-1">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-stone-500 transition hover:bg-rose-50 hover:text-rose-600"
          >
            <span className="text-base">♡</span> Stoke
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-stone-500 transition hover:bg-stone-50"
          >
            <span className="text-base">☷</span> Comments
          </button>
        </div>
        <button
          type="button"
          aria-label="Share post"
          className="rounded-lg px-2.5 py-2 text-base text-stone-400 hover:bg-stone-50 hover:text-stone-700"
        >
          ↗
        </button>
      </div>
    </article>
  );
}
