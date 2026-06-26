import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "maxtreme",
    name: "MaxTreme",
    category: "Gym Management SaaS",
    tagline:
      "A multi-tenant SaaS for managing members, payments, and check-ins — built and operated solo, in production with a paying client.",
    status: "Live · used by a paying client",
    featured: true,
    stack: [
      "Next.js 16",
      "TypeScript",
      "Supabase / Postgres",
      "Row-Level Security",
      "Tailwind",
      "shadcn/ui",
    ],
    metrics: [
      { value: "In production", label: "used by a paying client" },
      { value: "~17 → ~4", label: "dashboard DB round-trips" },
      { value: "2N → 1", label: "per-row security lookups removed" },
      { value: "17", label: "schema migrations" },
    ],
    links: [
      { label: "Live demo", href: "https://maxtreme.vercel.app", kind: "live" },
      {
        label: "Open-source template",
        href: "https://github.com/melvintoledo/membership-saas-template",
        kind: "template",
      },
      { label: "Read case study", href: "/work/maxtreme", kind: "case" },
    ],
    tldr:
      "MaxTreme is a multi-tenant SaaS that lets a gym manage members, payments, check-ins, and inventory in one place — replacing spreadsheets. I designed, built, and operate it solo on Next.js and Supabase, and it's in production with a paying client. When the dashboard slowed under real data, I ran a full performance audit and traced it to un-indexed queries, per-row security checks, and ~17 redundant round-trips per load — then fixed each.",
    problem:
      "The gym tracked members, expirations, and payments in spreadsheets. Renewals were missed, revenue leaked, and there was no way to give staff limited access without handing over everything. They needed a real system — multi-role, secure, and fast enough to use at the front desk.",
    constraints:
      "Solo build on free-tier Supabase and Vercel, so efficiency mattered — no throwing hardware at problems. One database serving the client's data with strict isolation, reliable enough for daily commercial use, not a demo.",
    architecture: [
      "Next.js 16 App Router with server-side rendering for the dashboard.",
      "Supabase Postgres with Row-Level Security enforcing tenant and role isolation at the database, not just in app code.",
      "Role-based access control (owner / admin / staff) via Postgres policies.",
      "A background member-status cron that expires memberships automatically.",
      "An Excel import pipeline to migrate the client off spreadsheets on day one.",
      "Features: members, payments with date-range reporting, check-ins, inventory, membership packages, lifetime memberships, pagination.",
    ],
    decisions: [
      {
        choice: "Security at the database layer (RLS) over app-layer checks",
        rationale:
          "More upfront SQL, but a bug in the UI can't leak another tenant's data — the database refuses. For a product holding a client's customer records, that guarantee was worth the complexity.",
      },
      {
        choice: "Server-side rendering for the dashboard over client fetching",
        rationale:
          "Faster first paint and no flash of empty state at the front desk — at the cost of more server work, which set up the performance problem below.",
      },
      {
        choice: "Cron-driven member status over computing expiry on every read",
        rationale:
          "Keeps reads cheap and the roster always correct, instead of recomputing expiry on the hot path.",
      },
    ],
    hardProblem:
      "The dashboard got progressively slower as the client's data grew — the classic 'it was fine in testing' trap. I profiled it instead of guessing, and found a compounding chain: (1) no indexes on the columns every query filters and sorts by, so Postgres did full sequential scans; (2) RLS policies calling helper functions per row, triggering up to two extra profile lookups per scanned row (up to 2N sub-queries); (3) the overview firing ~17–19 separate round-trips, scanning the members table ~5 times per load. The fixes were targeted, not heroic: composite indexes, wrapping the RLS function calls in (select …) so Postgres evaluates them once per query instead of once per row, and collapsing the aggregates into a single Postgres RPC returning one small JSON row. I verified with EXPLAIN ANALYZE that scans became index scans.",
    results:
      "Round-trips dropped from ~17 to ~4, the per-row security overhead was eliminated, and the dashboard went from re-scanning the members and payments tables on every load to fast indexed lookups — so it feels near-instant where it used to lag as data grew. More importantly, the fix scales with the client's growth instead of degrading linearly. Because the app repo is private (it's a client product), I extracted its generic core into an open-source template you can read — same architecture, no client data.",
    reflection:
      "I'd add indexes from migration #1 and set a query-time budget on the dashboard early — the slowdown was invisible until real data exposed it. The deeper lesson: measure before optimizing. I almost rewrote the data-fetching layer before profiling showed the real cost was in the database, not the network.",
  },

  {
    slug: "parkwise",
    name: "Parkwise",
    category: "Mobile · Geospatial",
    tagline:
      "A React Native app that shows a green/yellow/red parking difficulty score for any destination — built privacy-first, so the server never sees your exact GPS.",
    status: "Mobile MVP · open source",
    stack: [
      "React Native (Expo)",
      "TypeScript",
      "Fastify",
      "Supabase",
      "H3 geospatial",
      "Zustand",
    ],
    metrics: [
      { value: "2,352 → 16", label: "queries in score recompute" },
      { value: "5–10 min → 5–15 s", label: "recompute runtime" },
      { value: "~175 m", label: "H3 cell — server never sees exact GPS" },
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/melvintoledo/parkwise",
        kind: "code",
      },
      { label: "Read case study", href: "/work/parkwise", kind: "case" },
    ],
    tldr:
      "Parkwise tells you how hard parking will be at your destination before you leave, as a simple green/yellow/red score. I built the full stack solo — an Expo/React Native app, a Fastify API, and a Postgres backend — and made two decisions I'm proud of: a privacy-first location model using H3 hex cells (the server never receives exact GPS), and a confidence-weighted scoring engine that blends a heuristic baseline with crowd reports as data accumulates.",
    problem:
      "In dense areas, the worst part of a trip is the last 500 meters — circling for parking. There's no quick way to know in advance whether a destination is a nightmare to park at. Parkwise answers that in one glance.",
    constraints:
      "Solo, mobile-first, and privacy-sensitive — a parking app that hoovers up users' exact location trails is a non-starter. The scoring also had to be useful on day one with zero crowd data, then get better as reports came in.",
    architecture: [
      "Expo / React Native (TypeScript) app with file-based routing, react-native-maps, and Zustand for state.",
      "Fastify API over Supabase Postgres, with rate limiting.",
      "H3 hexagonal spatial indexing (Uber's library) as the core spatial primitive.",
      "A background location task plus a parking-detection state machine.",
      "A background job that recomputes zone scores in batches.",
    ],
    decisions: [
      {
        choice: "Privacy by design with H3 hex cells",
        rationale:
          "Instead of sending raw coordinates, the device snaps its location to an H3 cell (~175m at resolution 9) before anything leaves the phone. The server only ever sees a cell ID — slightly coarser data, dramatically better privacy.",
      },
      {
        choice: "Blended scoring over pure crowd-sourcing",
        rationale:
          "A cold crowd-sourced app is useless on launch. I used a heuristic baseline and increased the crowd weight with confidence — final = heuristic × (1 − w) + crowd × w, where w climbs from 0 (no reports) to 0.9 (100+). Useful immediately, self-correcting over time.",
      },
      {
        choice: "Inferring 'you parked' from raw GPS via a state machine",
        rationale:
          "DRIVING → STOPPED → WALKING → PARKED with tuned thresholds (ignore stops under 30s to skip red lights; require 60s of walking to confirm the user got out). Captures real parking data without asking users to tap anything.",
      },
    ],
    hardProblem:
      "The first version of the score recompute job ran ~2,352 individual database queries and took 5–10 minutes — it queried per zone, per event, in a loop. I rewrote it to fetch all events and zones in 2 queries, do the blending in memory, and upsert results in batches — ~16 queries, 5–15 seconds. Same output, roughly 30–60× faster, and it actually scales as zones grow.",
    results:
      "A working MVP where you search a place and instantly see a parking score; automatic, tap-free parking detection feeding the model; and a recompute pipeline two orders of magnitude faster than the naive version.",
    reflection:
      "The state-machine thresholds are the fragile part — real-world GPS noise and edge cases (multi-storey car parks, drive-throughs) would need field tuning and probably device activity-recognition APIs. Next step would be validating detection accuracy against labeled real trips before fully trusting the crowd data.",
  },

  {
    slug: "signsaya",
    name: "SignSaya",
    category: "Thesis · Embedded ML · Accessibility",
    tagline:
      "A smart-glove and mobile system that interprets Filipino Sign Language in real time — translating gestures into text and speech for deaf Filipino travelers.",
    status: "CompE thesis · DOST-funded · team of 5",
    stack: [
      "Flutter / Dart",
      "ESP32 (C++)",
      "ICM-20948 IMU",
      "CNN-LSTM",
      "Custom PCB",
      "Bluetooth",
    ],
    metrics: [
      { value: "83.7%", label: "test accuracy (val 89.7% / train 99.9%)" },
      { value: "14", label: "FSL traveler questions recognized" },
      { value: "9-axis", label: "IMU + DIY sensor fusion" },
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/melvintoledo/SignSaya",
        kind: "code",
      },
      { label: "Read case study", href: "/work/signsaya", kind: "case" },
    ],
    tldr:
      "SignSaya is my Computer Engineering thesis: a wearable system that interprets Filipino Sign Language (FSL) in real time so deaf Filipino travelers can communicate common questions to hearing people. It pairs a custom smart glove (ESP32 + a 9-axis IMU + a DIY flex sensor) with a Flutter app that classifies gestures using a CNN-LSTM model and speaks the result aloud. We built it with — and validated it on — the Deaf Association of San Fernando, Pampanga, under a DOST scholarship.",
    problem:
      "The Philippines has over 1.5 million people with hearing difficulty, and FSL became the national sign language by law in 2018 — yet deaf travelers still hit a wall communicating basic questions with hearing strangers, and existing assistive tech wasn't FSL-specific or travel-oriented. We interviewed the Deaf Association of San Fernando to ground the design, which is how we landed on the 14 most common traveler questions as the target vocabulary.",
    role:
      "I led the mobile application end to end — its UX design, the Flutter build, and the Bluetooth integration that connects the app to the smart gloves. I owned how the device pairs, streams the IMU and sensor data, and surfaces interpreted signs as on-screen text and speech. (5-person DOST-funded thesis; I spearheaded the app-and-hardware-connection layer.)",
    constraints:
      "Student budget, DIY hardware, a small self-collected gesture dataset, and a real-time requirement on a microcontroller — the model and pipeline had to run fast enough to feel like conversation, not a lab demo.",
    architecture: [
      "Glove → ESP32: a custom DIY bend sensor (electric tape + conductive fabric + Velostat) and an ICM-20948 9-axis IMU feed the ESP32.",
      "On-device signal processing: the IMU's Digital Motion Processing produces clean motion data — gravity-removed linear acceleration with a low-pass filter, gyroscope-integrated quaternion orientation, magnetometer heading.",
      "ESP32 → phone over Bluetooth → Flutter app.",
      "Classification: a CNN-LSTM maps the processed sensor sequence to one of the 14 questions; the app renders it as text, speaks it via text-to-speech, and can translate to other languages.",
    ],
    decisions: [
      {
        choice: "CNN-LSTM over a simpler classifier",
        rationale:
          "Gestures are sequences, not snapshots — the LSTM captures motion over time while the CNN pulls spatial features, which mattered for distinguishing similar signs. The cost was a heavier, more data-hungry model.",
      },
      {
        choice: "A fabricated flex sensor over off-the-shelf",
        rationale:
          "After benchmarking Velcro, duct tape, woven fabric, and sensor fabric for consistency across 0–180° finger bends, the electric-tape-enclosed sensor gave the most stable readings within budget.",
      },
      {
        choice: "A fixed 14-question vocabulary over open-ended translation",
        rationale:
          "Scoped to what deaf travelers actually need most, which made the dataset and the model tractable for a thesis timeline.",
      },
    ],
    hardProblem:
      "Getting reliable readings out of cheap, hand-made sensors. The first PCB came back with a shorted power supply; a second vendor's board had bad pin connections; we iterated through fabrication runs before the hardware was trustworthy. On the ML side, the confusion matrix showed several questions had overlapping motion signatures and were hard to separate — the honest limitation behind the 83.7% test accuracy.",
    results:
      "A working glove-to-speech interpreter for 14 FSL questions at 83.7% test accuracy, validated against ISO 9126 usability and reliability criteria with real members of the Deaf community.",
    reflection:
      "The gap between validation (89.7%) and test (83.7%) accuracy points to overfitting on a small dataset — the highest-leverage next step is a larger, more diverse gesture dataset and per-user calibration. I'd also explore moving inference fully on-device for lower latency, and expanding beyond 14 fixed questions toward continuous signing.",
  },
  {
    slug: "freeimageupscale",
    name: "Free Image Upscale",
    category: "Client · AI Image Tool",
    tagline:
      "A free web app that upscales and enhances images with AI — built and shipped for a client, live in production.",
    status: "Live · client product",
    stack: ["TypeScript", "React", "AI image upscaling"],
    metrics: [{ value: "Live", label: "freeimageupscale.com" }],
    links: [
      {
        label: "Live site",
        href: "https://freeimageupscale.com/",
        kind: "live",
      },
    ],
  },
];

export const featuredProject = projects.find((p) => p.featured) ?? projects[0];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
