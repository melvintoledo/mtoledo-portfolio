import type { SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  {
    tier: "core",
    label: "Core",
    hint: "Daily drivers — what I reach for first",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL / Supabase",
      "Tailwind CSS",
    ],
  },
  {
    tier: "working",
    label: "Working",
    hint: "Productive and shipping with these",
    items: [
      "C# / ASP.NET",
      "MS SQL Server",
      "React Native (Expo)",
      "AWS S3",
      "Git",
      "Jira / Agile",
      "Shopify Liquid",
    ],
  },
  {
    tier: "familiar",
    label: "Familiar",
    hint: "Hands-on exposure",
    items: ["Python", "PHP", "Flutter"],
  },
];
