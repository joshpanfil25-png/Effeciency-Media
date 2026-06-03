"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import Section, { Eyebrow } from "@/components/Section";
import { testimonials, testimonialsContent } from "@/content/testimonials";

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const total = testimonials.length;
  const wrapperRef = useRef<HTMLDivElement>(null);

  const go = useCallback((next: number) => {
    setIdx(((next % total) + total) % total);
  }, [total]);

  // Auto-advance every ~9s unless reduced-motion / paused / off-screen.
  useEffect(() => {
    if (reduce || paused) return;
    const el = wrapperRef.current;
    if (!el) return;

    let interval: ReturnType<typeof setInterval> | null = null;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          interval = setInterval(() => setIdx((i) => (i + 1) % total), 9000);
        } else if (interval) {
          clearInterval(interval);
          interval = null;
        }
      });
    }, { threshold: 0.3 });

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (interval) clearInterval(interval);
    };
  }, [paused, reduce, total]);

  // Keyboard nav when carousel is focused.
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
  };

  const t = testimonials[idx];

  return (
    <Section id="testimonials">
      <div className="grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-8">
          <Eyebrow>{testimonialsContent.eyebrow}</Eyebrow>
          <h2 className="mt-5 text-display-lg h-display text-ink leading-[1.02]">
            {testimonialsContent.heading}{" "}
            <span className="font-display italic">{testimonialsContent.italicTail}</span>
          </h2>
        </div>
        <div className="lg:col-span-4 flex lg:justify-end items-center gap-2">
          <button
            type="button"
            onClick={() => go(idx - 1)}
            className="w-11 h-11 rounded-full border border-ink/20 text-ink hover:bg-ink hover:text-bone transition-colors flex items-center justify-center"
            aria-label="Previous testimonial"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => go(idx + 1)}
            className="w-11 h-11 rounded-full border border-ink/20 text-ink hover:bg-ink hover:text-bone transition-colors flex items-center justify-center"
            aria-label="Next testimonial"
          >
            <ArrowRight size={18} />
          </button>
          <span className="ml-3 font-sans text-xs tracking-eyebrow text-ink/50 tabular-nums">
            {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div
        ref={wrapperRef}
        className="mt-16 grid lg:grid-cols-12 gap-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onKeyDown={onKey}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Client testimonials"
      >
        <div className="lg:col-span-9 relative min-h-[260px]">
          <Quote
            className="absolute -top-4 -left-1 text-accent/70"
            size={48}
            aria-hidden
          />
          <AnimatePresence mode="wait">
            <motion.figure
              key={idx}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: [0.2, 0.65, 0.2, 1] }}
              className="pt-8"
            >
              <blockquote className="h-display text-[clamp(1.4rem,1.1rem+1vw,2rem)] text-ink leading-[1.35]">
                <span className="font-display italic">&ldquo;{t.quote}&rdquo;</span>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <div className="w-px h-10 bg-ink/30" aria-hidden />
                <div>
                  <div className="text-ink font-medium">{t.name}</div>
                  <div className="text-sm text-ink/60">{t.title}</div>
                </div>
                {!t.approved && (
                  <span
                    title="Placeholder testimonial — to be replaced by client."
                    className="ml-auto text-[0.7rem] tracking-eyebrow uppercase text-accent border border-accent/40 rounded-full px-2.5 py-1"
                  >
                    Placeholder
                  </span>
                )}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="lg:col-span-3">
          <div className="lg:border-l lg:border-ink/15 lg:pl-6">
            <div className="eyebrow text-ink/60">Index</div>
            <ol className="mt-4 grid grid-cols-8 lg:grid-cols-1 gap-1 lg:gap-2">
              {testimonials.map((_, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    className={`w-full lg:flex lg:items-center lg:gap-3 group`}
                    aria-label={`Go to testimonial ${i + 1}`}
                    aria-current={i === idx}
                  >
                    <span
                      className={`block h-[3px] lg:w-8 transition-colors ${
                        i === idx ? "bg-ink" : "bg-ink/15 group-hover:bg-ink/40"
                      }`}
                    />
                    <span className={`hidden lg:inline text-xs tabular-nums transition-colors ${
                      i === idx ? "text-ink" : "text-ink/50"
                    }`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}
