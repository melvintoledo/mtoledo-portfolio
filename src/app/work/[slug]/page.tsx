import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import type { Decision } from "@/content/types";
import { ProjectLinks } from "@/components/project-links";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Only projects with a written case study get a page.
const caseStudyProjects = projects.filter((p) =>
  p.links.some((l) => l.kind === "case"),
);

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudyProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${project.category}`,
    description: project.tagline,
    openGraph: {
      title: `${project.name} — ${project.category}`,
      description: project.tagline,
    },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
        {children}
      </p>
    </section>
  );
}

function BlockList({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <ul className="mt-3 space-y-2 text-pretty leading-relaxed text-muted-foreground">
        {items.map((item) => (
          <li
            key={item.slice(0, 28)}
            className="relative pl-5 before:absolute before:left-0 before:top-[0.65rem] before:size-1.5 before:rounded-full before:bg-brand/60"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Decisions({ decisions }: { decisions: Decision[] }) {
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight">
        Key decisions &amp; tradeoffs
      </h2>
      <div className="mt-4 space-y-3">
        {decisions.map((d) => (
          <div
            key={d.choice}
            className="rounded-xl border border-border bg-card p-5"
          >
            <p className="font-medium">{d.choice}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {d.rationale}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to work
      </Link>

      <header className="mt-8">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand">
          {project.category}
        </p>
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight">
          {project.name}
        </h1>
        {project.status && (
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            {project.status}
          </p>
        )}
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li
              key={s}
              className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground"
            >
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <ProjectLinks links={project.links.filter((l) => l.kind !== "case")} />
        </div>
      </header>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {project.metrics.map((m) => (
          <div key={m.label} className="rounded-lg bg-secondary/40 p-3">
            <div className="tnum text-lg font-semibold leading-tight">
              {m.value}
            </div>
            <div className="mt-0.5 text-xs text-muted-foreground">{m.label}</div>
          </div>
        ))}
      </div>

      {project.tldr && (
        <div className="mt-10 rounded-xl border border-border bg-card p-6">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            TL;DR
          </p>
          <p className="mt-2 text-pretty leading-relaxed">{project.tldr}</p>
        </div>
      )}

      <div className="mt-12 space-y-10">
        {project.problem && <Block title="The problem">{project.problem}</Block>}
        {project.role && <Block title="My role">{project.role}</Block>}
        {project.constraints && (
          <Block title="Constraints">{project.constraints}</Block>
        )}
        {project.architecture && (
          <BlockList title="Architecture" items={project.architecture} />
        )}
        {project.decisions && <Decisions decisions={project.decisions} />}
        {project.hardProblem && (
          <Block title="The hard problem">{project.hardProblem}</Block>
        )}
        {project.results && <Block title="Results">{project.results}</Block>}
        {project.reflection && (
          <Block title="Reflection">{project.reflection}</Block>
        )}
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to all work
        </Link>
        <Link href="/#contact" className={cn(buttonVariants(), "h-10 gap-1.5")}>
          Get in touch
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
