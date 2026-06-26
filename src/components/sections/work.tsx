import {
  Accessibility,
  MapPin,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { featuredProject, projects } from "@/content/projects";
import { SectionHeading } from "@/components/section-heading";
import { FeaturedProject } from "@/components/featured-project";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";

const projectIcons: Record<string, LucideIcon> = {
  maxtreme: Server,
  parkwise: MapPin,
  signsaya: Accessibility,
  freeimageupscale: Sparkles,
};

export function Work() {
  const others = projects.filter((p) => !p.featured);

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:py-28"
    >
      <SectionHeading
        eyebrow="Selected work"
        title="Things I've built and shipped"
        description="One flagship SaaS in production with a paying client, plus mobile, embedded, and client products — depth and range, not tutorial clones."
      />

      <div className="mt-10">
        <Reveal>
          <FeaturedProject
            project={featuredProject}
            icon={projectIcons[featuredProject.slug] ?? Server}
          />
        </Reveal>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06} className="h-full">
            <ProjectCard project={p} icon={projectIcons[p.slug] ?? Server} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
