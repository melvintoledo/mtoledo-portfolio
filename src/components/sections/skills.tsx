import { skills } from "@/content/skills";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 sm:pb-28">
      <SectionHeading
        eyebrow="Toolkit"
        title="Skills, honestly tiered"
        description="No progress bars — just what I reach for, grouped by how often I actually use it."
      />

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {skills.map((group, gi) => (
          <Reveal key={group.tier} delay={gi * 0.06} className="h-full">
            <div className="flex h-full flex-col rounded-xl border border-border bg-card p-6">
              <div className="flex items-baseline justify-between">
                <h3 className="font-semibold">{group.label}</h3>
                <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                  {group.tier}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{group.hint}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-sm",
                      group.tier === "core"
                        ? "border border-brand/20 bg-brand/10 text-brand"
                        : "border border-border text-muted-foreground",
                    )}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
