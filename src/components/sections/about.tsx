import { Compass, GraduationCap, MapPin } from "lucide-react";
import { education, profile } from "@/content/profile";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:py-28"
    >
      <SectionHeading eyebrow="About" title="Engineer who ships, end to end" />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <div className="space-y-4 text-pretty leading-relaxed text-muted-foreground">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <blockquote className="mt-6 border-l-2 border-brand pl-4">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-brand">
                Operating principle
              </span>
              <p className="mt-1 font-medium text-foreground">
                {profile.operatingPrinciple}
              </p>
            </blockquote>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <aside className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-start gap-3">
              <GraduationCap className="size-5 shrink-0 text-brand" />
              <div>
                <p className="font-medium">{education.degree}</p>
                <p className="text-sm text-brand">{education.honors}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {education.school}
                </p>
                <p className="text-xs text-muted-foreground">
                  {education.period}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {education.detail}
            </p>
            <dl className="mt-6 space-y-3 border-t border-border pt-4 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="size-4 shrink-0" />
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Compass className="size-4 shrink-0" />
                <span>{profile.availabilityLine}</span>
              </div>
            </dl>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
