import type { ExperienceItem } from "./types";

export const experience: ExperienceItem[] = [
  {
    role: "Full-Stack Developer",
    org: "Remote Philippines Inc.",
    location: "Remote",
    period: "Oct 2024 — May 2026",
    tag: "Production · Agile",
    bullets: [
      "Shipped frontend and backend features for a production ERP serving ~200 users, working within a 10-person engineering team in an Agile workflow tracked in Jira.",
      "Built a product-configurator feature end to end with ASP.NET and MS SQL Server, and resolved a wide range of bugs across the application.",
      "Helped build the cloud file-storage layer on AWS (S3 + Lambda) — my first hands-on exposure to serverless functions.",
      "Improved UI responsiveness and usability across the client-facing app with HTML, CSS, and JavaScript.",
    ],
  },
  {
    role: "Freelance Shopify Developer",
    org: "E-commerce brand clients",
    location: "Remote",
    period: "Aug 2025 — Sep 2025",
    tag: "Client work",
    bullets: [
      "Headed the front-end design and built custom Liquid theme sections — hero banner and a problem-solution narrative — collaborating directly with the client.",
      "Delivered the design through to handoff; the engagement was paused when the client put the project on hold due to budget constraints.",
    ],
  },
  {
    role: "IT Support Intern (OJT)",
    org: "Profitmaster Careers",
    location: "On-site",
    period: "Feb 2023 — Apr 2023",
    tag: "Internship",
    bullets: [
      "Provided first-line technical support for ~50 staff, resolving hardware, software, and connectivity issues to minimize downtime.",
      "Set up and maintained workstations, peripherals, and user accounts; logged and tracked support requests and escalated complex issues.",
    ],
  },
];
