import { experience } from "@/content/experience";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:py-28"
    >
      <SectionHeading eyebrow="Experience" title="Where I've shipped" />

      <ol className="relative mt-10 border-l border-border">
        {experience.map((item) => (
          <li key={`${item.role}-${item.org}`} className="relative pb-10 pl-6 last:pb-0">
            <span className="absolute left-0 top-1 size-3 -translate-x-1/2 rounded-full border-2 border-brand bg-background" />
            <Reveal>
              <p className="font-mono text-xs text-muted-foreground">
                {item.period} · {item.location}
              </p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight">
                {item.role}{" "}
                <span className="font-normal text-muted-foreground">
                  · {item.org}
                </span>
              </h3>
              {item.tag && (
                <span className="mt-2 inline-block rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                  {item.tag}
                </span>
              )}
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                {item.bullets.map((b) => (
                  <li
                    key={b.slice(0, 24)}
                    className="relative pl-4 before:absolute before:left-0 before:top-[0.6rem] before:size-1 before:rounded-full before:bg-muted-foreground/50"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
