import type { LucideIcon } from "lucide-react";
import type { Project } from "@/content/types";
import { ProjectLinks } from "@/components/project-links";

export function ProjectCard({
  project,
  icon: Icon,
}: {
  project: Project;
  icon: LucideIcon;
}) {
  const stack = project.stack.slice(0, 4);
  const extra = project.stack.length - stack.length;
  const headline = project.metrics[0];

  return (
    <article className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-brand/40">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-secondary/50">
          <Icon className="size-4 text-brand" />
        </span>
        <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
          {project.category}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold tracking-tight">
        {project.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {project.tagline}
      </p>

      {headline && (
        <p className="mt-4 text-sm">
          <span className="tnum font-semibold">{headline.value}</span>{" "}
          <span className="text-muted-foreground">{headline.label}</span>
        </p>
      )}

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {stack.map((s) => (
          <li
            key={s}
            className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground"
          >
            {s}
          </li>
        ))}
        {extra > 0 && (
          <li className="rounded-md px-2 py-0.5 font-mono text-xs text-muted-foreground">
            +{extra}
          </li>
        )}
      </ul>

      <div className="mt-5 border-t border-border pt-4">
        <ProjectLinks links={project.links} />
      </div>
    </article>
  );
}
