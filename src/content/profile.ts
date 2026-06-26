import type { EducationItem, SocialLink } from "./types";

export const profile = {
  name: "Melvin Andrew Toledo",
  shortName: "Melvin Toledo",
  initials: "MT",
  role: "Full-Stack Engineer",
  location: "Pampanga, Philippines",

  available: true,
  availabilityLine: "Open to full-time & contract — remote or relocation",

  // Hero
  headline: "Full-stack engineer who ships complete products.",
  subheadline:
    "I'm a cum laude Computer Engineer who builds and operates MaxTreme — a multi-tenant SaaS with auth, payments, and row-level security, used by a paying client — and I've spent 1.5 years shipping in a production Agile team.",
  proofChips: [
    "Cum laude — top of class",
    "1.5 yrs production experience",
    "Shipped a SaaS used by a client",
  ],

  // About — three short paragraphs + an operating principle
  about: [
    "I'm Melvin — a full-stack engineer based in Pampanga, Philippines. I graduated Cum Laude in Computer Engineering and spent the last year and a half shipping features to a production ERP in an Agile team.",
    "What I care about is building things that actually work in the real world — not demos. MaxTreme, my SaaS, runs on Next.js and Supabase with role-based access, payments, and row-level security, and it's in production with a paying gym client. When its dashboard got slow, I ran a full performance audit and traced the cost to un-indexed queries and per-row security checks — then fixed each. I think in tradeoffs: speed vs. correctness, simple vs. flexible.",
    "I'm looking for a team where I can own features end to end and keep leveling up alongside senior engineers. My thesis, SignSaya, was a smart-glove system that interprets Filipino Sign Language in real time — I built it because accessible technology should be the default, not an afterthought.",
  ],
  operatingPrinciple: "Measure before you optimize — then make the fix boring and obvious.",

  // Contact
  email: "melvinandrewtoledo26@gmail.com",
  resumeHref: "/Melvin-Toledo-Resume.pdf",
  responsePromise: "I usually reply within 24 hours.",
} as const;

export const education: EducationItem = {
  degree: "B.S. in Computer Engineering",
  honors: "Cum Laude · President's Lister",
  school: "Don Honorio Ventura State University",
  period: "2020 — 2024",
  detail:
    "Graduated Cum Laude (top of class). Thesis: SignSaya, a real-time Filipino Sign Language interpretation system. DOST scholar.",
};

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/melvintoledo",
    handle: "github.com/melvintoledo",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/melvin-andrew-toledo-30304830b/",
    handle: "linkedin.com/in/melvin-andrew-toledo",
  },
  {
    label: "Email",
    href: "mailto:melvinandrewtoledo26@gmail.com",
    handle: "melvinandrewtoledo26@gmail.com",
  },
];
