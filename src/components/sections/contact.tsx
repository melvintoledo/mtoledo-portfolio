import { Mail } from "lucide-react";
import { profile, socials } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:py-28"
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card px-6 py-14 text-center sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:44px_44px] opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_50%,transparent_100%)]"
          />
          <div className="relative">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand">
              Contact
            </p>
            <h2 className="mx-auto mt-3 max-w-xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s build something that ships.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-pretty text-muted-foreground">
              {profile.availabilityLine}. {profile.responsePromise}
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className={cn(buttonVariants({ size: "lg" }), "h-11 gap-2 px-6")}
              >
                <Mail className="size-4" />
                Email me
              </a>
              <a
                href={profile.resumeHref}
                download
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 gap-2 px-6",
                )}
              >
                Download résumé
              </a>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {s.handle}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
