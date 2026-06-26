"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowRight, Award, Download, Rocket, Server } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const chipIcons = [Award, Rocket, Server];

export function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] },
    },
  };

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden px-6 pb-20 pt-28 sm:pt-32"
    >
      {/* Subtle grid that fades from the top — texture without decoration */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_55%_45%_at_50%_0%,#000_55%,transparent_100%)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:46px_46px] opacity-60" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-3xl"
      >
        {profile.available && (
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-sm text-muted-foreground"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availabilityLine}
          </motion.div>
        )}

        <motion.h1
          variants={item}
          className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
        >
          {profile.headline}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground"
        >
          {profile.subheadline}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
          <Link
            href="#work"
            className={cn(buttonVariants({ size: "lg" }), "h-11 gap-2 px-6 text-[0.95rem]")}
          >
            View my work
            <ArrowRight className="size-4" />
          </Link>
          <a
            href={profile.resumeHref}
            download
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "h-11 gap-2 px-6 text-[0.95rem]",
            )}
          >
            <Download className="size-4" />
            Download résumé
          </a>
        </motion.div>

        <motion.ul
          variants={item}
          className="mt-10 flex flex-wrap gap-x-6 gap-y-3"
        >
          {profile.proofChips.map((chip, i) => {
            const Icon = chipIcons[i % chipIcons.length];
            return (
              <li
                key={chip}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground"
              >
                <Icon className="size-4 text-brand" />
                {chip}
              </li>
            );
          })}
        </motion.ul>
      </motion.div>
    </section>
  );
}
