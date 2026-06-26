import type { LucideIcon } from "lucide-react";
import type { Project } from "@/content/types";
import { ProjectLinks } from "@/components/project-links";

export function FeaturedProject({
  project,
  icon: Icon,
}: {
  project: Project;
  icon: LucideIcon;
}) {
  const liveUrl = project.links.find((l) => l.kind === "live")?.href;
  const host = liveUrl ? liveUrl.replace(/^https?:\/\//, "") : project.name;

  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-brand/40">
      <div className="grid lg:grid-cols-2">
        {/* Visual — browser-frame placeholder. Replace the inner panel with
            <Image src="/projects/maxtreme.png" .../> once you have a screenshot. */}
        <div className="flex flex-col border-b border-border lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="ml-3 truncate rounded-md bg-secondary px-2 py-1 font-mono text-xs text-muted-foreground">
              {host}
            </span>
          </div>
          <div className="relative flex min-h-[240px] flex-1 items-center justify-center overflow-hidden p-8">
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:38px_38px] opacity-50 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_40%,transparent_100%)]"
            />
            <div className="relative text-center">
              <Icon className="mx-auto size-10 text-brand" />
              <p className="mt-3 text-lg font-semibold tracking-tight">
                {project.name}
              </p>
              <p className="text-sm text-muted-foreground">{project.category}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <Icon className="size-4 text-brand" />
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {project.category}
            </span>
            <span className="ml-auto rounded-full border border-brand/30 bg-brand/5 px-2.5 py-0.5 text-xs font-medium text-brand">
              Flagship
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight">
            {project.name}
          </h3>
          {project.status && (
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              {project.status}
            </p>
          )}
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            {project.tagline}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-lg bg-secondary/40 p-3"
              >
                <div className="tnum text-lg font-semibold leading-tight">
                  {m.value}
                </div>
                <div className="mt-0.5 text-xs text-muted-foreground">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li
                key={s}
                className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground"
              >
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-border pt-5">
            <ProjectLinks links={project.links} />
          </div>
        </div>
      </div>
    </div>
  );
}
