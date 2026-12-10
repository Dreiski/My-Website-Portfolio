export interface Screenshot {
  src: string;
  alt: string;
}

export interface Project {
  /** URL slug: the project's page lives at /projects/<slug>. */
  slug: string;
  name: string;
  description: string;
  tags: string[];
  /** Screenshots for the carousel on the project page; the first two also show on the card. */
  screenshots?: Screenshot[];
  /** Bullet points for the project page. */
  highlights?: string[];
  date?: string;
  /** Shown on the home page. */
  featured?: boolean;
  /** Has its own hand-written page in src/pages/projects/ instead of the generated one. */
  customPage?: boolean;
}

const shots = (slug: string, items: [file: string, alt: string][]): Screenshot[] =>
  items.map(([file, alt]) => ({ src: `/projects/${slug}/${file}.webp`, alt }));

export const projects: Project[] = [
  {
    slug: "mobilogic",
    name: "MobiLogic",
    description:
      "A multi-threaded PSO system in C++ that evolves logic-gate circuits in parallel to satisfy truth-table specs, with automatic Boolean expression synthesis.",
    tags: ["C++", "C", "Python", "Ubuntu"],
    featured: true,
    customPage: true,
  },
  {
    slug: "eims",
    name: "EIMS",
    description:
      "A multi-role exam scheduling platform for Admin, Faculty, and Students, with conflict detection for rooms, proctors, and student schedules.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM"],
    featured: true,
    customPage: true,
  },
  {
    slug: "expenses",
    name: "Expenses",
    description:
      "An iPhone PWA that turns wallet and bank alert emails in Gmail into a spending tracker, with budgets, recurring bills, account balances, and on-device receipt scanning. No backend: data stays on the phone.",
    tags: ["JavaScript", "PWA", "Gmail API", "IndexedDB", "Cloudflare Workers"],
    highlights: [
      "Reads wallet and bank alert emails from Gmail and turns each one into a transaction: amount, merchant, spent or received, and category.",
      "Monthly budgets with progress, per-day pace, and alerts.",
      "Detects recurring bills from past transactions and tracks which are paid, due, or overdue.",
      "Scans receipts with on-device OCR and matches them to the right transaction.",
      "PIN and Face ID app lock.",
      "No backend: everything runs and is stored on the phone. The email parser is tested against real bank and wallet email formats, and the tests run on every deploy.",
    ],
    screenshots: shots("expenses", [
      ["01-overview", "Overview: this month's spending and a six-month chart"],
      ["02-categories", "Spending by category and top merchants"],
      ["03-transactions", "Transactions grouped by day, with search and filters"],
    ]),
    featured: true,
  },
  {
    slug: "recipes",
    name: "Recipes",
    description:
      "An iPhone-first recipe PWA with scalable servings, metric/US unit conversion, a weekly meal plan, a shopping list, and cooking mode. Works offline; data stays on the device.",
    tags: ["JavaScript", "PWA", "IndexedDB", "Cloudflare Workers"],
    highlights: [
      "Scale any recipe by servings or by ½×, 2×, and 3×, and switch between original, metric, and US units.",
      "Step-by-step cooking mode with timers.",
      "Send a recipe's ingredients to a shopping list grouped by aisle, then share it.",
      "Weekly meal plan.",
      "Works offline. Recipes and photos stay on the device in IndexedDB, with backup export and import.",
    ],
    screenshots: shots("recipes", [
      ["01-detail", "Recipe page with servings scaler and unit switch"],
      ["02-ingredients", "Ingredients checklist"],
      ["03-steps", "Steps with built-in timers"],
      ["04-cooking", "Cooking mode, one step at a time"],
      ["05-shopping", "Shopping list grouped by aisle"],
    ]),
    featured: true,
  },
  {
    slug: "wayfarer",
    name: "Wayfarer",
    description:
      "A trip planner PWA for flights, hotels, and day-by-day itineraries, with drag-to-reschedule plans and spending tracked against a budget. Works offline.",
    tags: ["JavaScript", "PWA", "localStorage"],
    highlights: [
      "Upcoming and past trips with a countdown to each one.",
      "Flight and hotel details in one place: times, terminals, seats, booking references, and what you paid.",
      "A day-by-day itinerary that adds flights and hotel check-ins automatically. Drag a plan to move it to another day.",
      "Spending across flights, hotels, and plans, tracked against the trip budget.",
      "Works offline; trips are stored on the device.",
    ],
    screenshots: shots("wayfarer", [
      ["01-trips", "Upcoming trips"],
      ["02-overview", "Trip overview with days to go, spending, and budget"],
      ["03-flights", "Outbound and return flights"],
      ["04-hotel", "Hotel stays with check-in, check-out, and inclusions"],
      ["05-itinerary", "Day-by-day itinerary"],
    ]),
  },
  {
    slug: "rmtczd",
    name: "RMTCZD Artist Portfolio",
    description:
      "A portfolio website built for an artist to showcase their work and creative identity. Developed with Next.js and deployed on Vercel for a fast, responsive experience.",
    tags: ["TypeScript", "Next.js", "TailwindCSS", "Vercel"],
    highlights: [
      "Built for a photographer and videographer, with collections for photo highlights, video highlights, same-day edits, studio shoots, and films.",
      "Light and dark themes.",
      "Responsive layout, deployed on Vercel.",
    ],
    screenshots: shots("rmtczd", [
      ["01-home", "Home page with the photo and video collections"],
      ["02-collections", "Studio shoots and films collections"],
      ["03-photo-highlights", "Photo highlights collection"],
      ["04-video-highlights", "Video highlights collection"],
      ["05-same-day-edits", "Same-day edits collection"],
    ]),
  },
  {
    slug: "chugalot",
    name: "Chug-a-lot",
    description:
      "A hydration calculator web app with a personalized daily water intake formula based on age, sex, weight, activity level, and climate.",
    tags: ["React", "TypeScript", "Tailwind"],
    highlights: [
      "Calculates daily water intake from age, sex, weight, height, activity level, and climate.",
      "Shows the result in liters, cups, and glasses, with a hydration tip.",
      "The formula is based on published research, and the references are listed on the page.",
    ],
    screenshots: shots("chugalot", [
      ["01-home", "Calculator form"],
      ["02-result", "Daily water intake in liters, cups, and glasses"],
      ["03-references", "Research the formula is based on"],
    ]),
  },
];

export const projectHref = (p: Project) => `/projects/${p.slug}`;
export const isExternal = (href: string) => /^https?:\/\//.test(href);
