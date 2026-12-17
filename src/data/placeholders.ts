// Demo content displayed until these features have real data sources.

export const placeholderCurrentUser = { name: "Morgan Levy" };

export const placeholderPosts = [
  {
    displayName: "Maya Chen",
    username: "mayaclimbs",
    initials: "MC",
    avatar: "bg-rose-100 text-rose-700",
    time: "24 min ago",
    location: "The Gunks, New York",
    caption:
      "Finally sent High Exposure today! This one has been living rent-free in my head for weeks. The views from the top made every hang worth it. 🧗‍♀️",
    climbName: "High Exposure",
    grade: "5.6",
    climbingStyle: "Trad · 5 pitches",
    scene: "sunset",
    likes: 42,
    comments: 8,
  },
  {
    displayName: "Jordan Rivera",
    username: "jordan.sends",
    initials: "JR",
    avatar: "bg-sky-100 text-sky-700",
    time: "2 hours ago",
    location: "Brooklyn Boulders, NY",
    caption:
      "A little Friday night project session with the crew. That orange V5 is a sneaky one—trust the feet and commit to the move!",
    climbName: "Orange Arete",
    grade: "V5",
    climbingStyle: "Bouldering",
    scene: "gym",
    likes: 27,
    comments: 4,
  },
] as const;

export const placeholderPeople = [
  {
    name: "Sam Patel",
    detail: "Bouldering · Brooklyn",
    initials: "SP",
    color: "bg-lime-100 text-lime-800",
  },
  {
    name: "Dexter Morgan",
    detail: "Sport · Queens",
    initials: "AM",
    color: "bg-sky-100 text-sky-800",
  },
  {
    name: "Nina Park",
    detail: "Trad · Manhattan",
    initials: "NP",
    color: "bg-fuchsia-100 text-fuchsia-800",
  },
];

export const placeholderCircles = [
  { name: "NYC Climbers", href: "/circles/brooklyn", icon: "\u{1F5FD}", color: "bg-violet-100" },
  { name: "Weekend Warriors", href: "/circles/outside", icon: "\u{1F332}", color: "bg-emerald-100" },
];

export const placeholderMeetup = { name: "Gunks fall sendfest", details: "Saturday \u00b7 New Paltz, NY" };

export const placeholderPopularClimbs = [
  { name: "The Narrows", details: "Gunks \u00b7 5.9 \u00b7 Trad" },
  { name: "Lost City", details: "Central Park \u00b7 V3 \u00b7 Boulder" },
  { name: "Welcome to the Gunks", details: "Gunks \u00b7 5.6 \u00b7 Trad" },
];
