"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, Linkedin } from "lucide-react";
import Section, { Eyebrow } from "@/components/Section";
import Reveal from "@/components/Reveal";
import Monogram from "@/components/Monogram";
import { team, type TeamMember } from "@/content/team";

export default function Team() {
  const [active, setActive] = useState<TeamMember | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (active) {
      document.body.classList.add("is-modal-open");
    } else {
      document.body.classList.remove("is-modal-open");
    }
    return () => document.body.classList.remove("is-modal-open");
  }, [active]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Section id="team">
      <div className="grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-8">
          <Eyebrow>Our People</Eyebrow>
          <h2 className="mt-5 text-display-lg h-display text-ink leading-[1.02]">
            Meet the{" "}
            <span className="font-display italic">Team</span>
          </h2>
        </div>
        <Reveal delay={0.1} className="lg:col-span-4">
          <p className="lede max-w-prose2 lg:border-l lg:border-ink/15 lg:pl-6">
            Senior practitioners on every account. Each member of the team carries 10+ years in their core competency.
          </p>
        </Reveal>
      </div>

      <ul className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {team.map((m, i) => (
          <Reveal key={m.slug} delay={(i % 3) * 0.06} as="li">
            <button
              type="button"
              onClick={() => setActive(m)}
              className="editorial-card rounded-md p-6 w-full text-left group h-full flex flex-col"
            >
              <div className="flex items-start gap-5">
                <Monogram name={m.name} size={88} className="rounded-md shrink-0" />
                <div className="min-w-0">
                  <h3 className="h-display text-2xl text-ink leading-[1.1]">
                    {m.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink/65">{m.title}</p>
                </div>
              </div>

              <p className="mt-5 text-ink/75 leading-relaxed text-[0.95rem] flex-1">
                {m.blurb}
              </p>

              <div className="mt-6 flex items-center justify-between">
                <span className="font-sans text-xs tracking-eyebrow uppercase text-ink/60 group-hover:text-ink transition-colors">
                  Read more
                </span>
                <span
                  className="h-px w-10 bg-ink/30 group-hover:w-16 group-hover:bg-ink transition-all duration-300"
                  aria-hidden
                />
              </div>
            </button>
          </Reveal>
        ))}
      </ul>

      <AnimatePresence>
        {active && (
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="team-modal-name"
          >
            <button
              type="button"
              aria-label="Close"
              className="absolute inset-0 bg-ink/55 backdrop-blur-[2px]"
              onClick={() => setActive(null)}
            />
            <motion.div
              className="relative bg-bone w-full sm:max-w-2xl sm:rounded-lg shadow-xl max-h-[90vh] overflow-y-auto"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 30 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.35, ease: [0.2, 0.65, 0.2, 1] }}
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full border border-ink/20 hover:bg-ink hover:text-bone transition-colors flex items-center justify-center"
                aria-label="Close bio"
              >
                <X size={18} />
              </button>

              <div className="p-7 sm:p-10">
                <div className="flex items-start gap-5">
                  <Monogram name={active.name} size={96} className="rounded-md shrink-0" />
                  <div className="min-w-0 pt-1">
                    <h3 id="team-modal-name" className="h-display text-3xl text-ink leading-[1.05]">
                      {active.name}
                    </h3>
                    <p className="mt-2 text-sm text-ink/70">{active.title}</p>
                  </div>
                </div>

                <div className="mt-7 rule" />

                <p className="mt-7 text-ink/80 leading-relaxed whitespace-pre-line">
                  {active.bio}
                </p>

                {active.linkedin && (
                  <a
                    href={active.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 text-sm text-ink hover:text-accent transition-colors"
                  >
                    <Linkedin size={16} /> LinkedIn profile
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
