"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import { hero } from "@/content/hero";

export default function Hero() {
  const reduce = useReducedMotion();
  const ease: [number, number, number, number] = [0.2, 0.65, 0.2, 1];

  const item = (delay: number) =>
    reduce
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0, transition: { duration: 0.85, ease, delay } },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-bone"
      aria-labelledby="hero-heading"
    >
      {/* editorial column rails */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-8 top-32 bottom-12 w-px bg-ink/10 hidden lg:block" aria-hidden />
        <div className="absolute right-8 top-32 bottom-12 w-px bg-ink/10 hidden lg:block" aria-hidden />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-24 sm:pt-32 pb-20 sm:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-9">
            <motion.div {...item(0.05)} className="flex items-center gap-4">
              <span className="eyebrow">{hero.eyebrow}</span>
              <span className="h-px w-12 bg-ink/30" aria-hidden />
              <span className="text-xs text-ink/50">Chicago</span>
            </motion.div>

            <h1
              id="hero-heading"
              className="mt-6 text-display-xl h-display text-ink"
            >
              <motion.span {...item(0.15)} className="block">
                {hero.headlineLead}
              </motion.span>
              <motion.span {...item(0.3)} className="block font-display italic text-ink">
                {hero.headlineTail}
              </motion.span>
            </h1>

            <motion.p {...item(0.45)} className="lede mt-8 max-w-prose3">
              {hero.subhead}
            </motion.p>

            <motion.div {...item(0.6)} className="mt-10 flex flex-wrap gap-3">
              <Link href={hero.primaryCta.href} className="btn btn-primary">
                {hero.primaryCta.label}
                <ArrowRight size={16} />
              </Link>
              <Link href={hero.secondaryCta.href} className="btn btn-ghost">
                {hero.secondaryCta.label}
              </Link>
            </motion.div>
          </div>

          {/* Right meta rail */}
          <motion.aside
            {...item(0.75)}
            className="lg:col-span-3 lg:pl-6 lg:border-l lg:border-ink/15"
            aria-label="Agency at a glance"
          >
            <dl className="grid grid-cols-3 lg:grid-cols-1 gap-y-6 gap-x-4">
              {hero.meta.map((m) => (
                <div key={m.label}>
                  <dt className="eyebrow text-ink/60">{m.label}</dt>
                  <dd className="mt-2 h-display text-2xl text-ink leading-none">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href="#about"
              className="mt-10 hidden lg:inline-flex items-center gap-2 text-sm text-ink/70 hover:text-ink transition-colors"
              aria-label="Scroll to about"
            >
              <ArrowDownRight size={16} />
              Scroll
            </a>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
