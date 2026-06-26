import Link from "next/link";
import {
  ArrowRight,
  Code,
  ExternalLink,
  FileText,
  Play,
  type LucideIcon,
} from "lucide-react";
import type { LinkKind, ProjectLink } from "@/content/types";

const iconFor: Record<LinkKind, LucideIcon> = {
  live: ExternalLink,
  template: Code,
  code: Code,
  case: ArrowRight,
  video: Play,
};

const cls =
  "inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-opacity hover:opacity-80";

export function ProjectLinks({ links }: { links: ProjectLink[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {links.map((l) => {
        const Icon = iconFor[l.kind] ?? FileText;
        if (l.kind === "case") {
          return (
            <Link key={l.href} href={l.href} className={cls}>
              {l.label}
              <Icon className="size-3.5" />
            </Link>
          );
        }
        return (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className={cls}
          >
            <Icon className="size-3.5" />
            {l.label}
          </a>
        );
      })}
    </div>
  );
}
