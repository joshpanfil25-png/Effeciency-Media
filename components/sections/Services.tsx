import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Section, { Eyebrow } from "@/components/Section";
import Reveal from "@/components/Reveal";
import { services } from "@/content/services";

export default function Services() {
  return (
    <Section id="services">
      <div className="grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow>{services.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-display-lg h-display text-ink leading-[1.02]">
              {services.heading}{" "}
              <span className="font-display italic">{services.italicTail}</span>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-5">
          <p className="lede max-w-prose2 lg:border-l lg:border-ink/15 lg:pl-6">
            {services.intro}
          </p>
        </Reveal>
      </div>

      {/* Service cards */}
      <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.cards.map((card, i) => (
          <Reveal key={card.number} delay={i * 0.08}>
            <article className="editorial-card rounded-md p-7 h-full flex flex-col">
              <div className="flex items-start justify-between">
                <span className="h-display text-3xl text-accent">{card.number}</span>
                <span className="h-px w-10 bg-ink/30 mt-5" aria-hidden />
              </div>
              <h3 className="mt-6 h-display text-2xl text-ink leading-[1.15]">
                {card.title}
              </h3>
              <p className="mt-4 text-ink/75 leading-relaxed text-[0.97rem] flex-1">
                {card.body}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Capabilities marquee */}
      <Reveal delay={0.1} className="mt-20 -mx-5 sm:-mx-8 overflow-hidden border-y border-ink/10">
        <div className="py-5">
          <div className="marquee whitespace-nowrap">
            {[...services.capabilities, ...services.capabilities].map((c, i) => (
              <span
                key={`${c}-${i}`}
                className="text-ink/55 font-display italic text-xl sm:text-2xl"
              >
                {c}
                <span className="text-accent ml-16" aria-hidden>·</span>
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      {/* The Result band */}
      <Reveal delay={0.05} className="mt-24">
        <div className="bg-ink text-bone rounded-lg p-8 sm:p-14 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <Eyebrow tone="accent">{services.result.eyebrow}</Eyebrow>
            <h3 className="mt-5 text-display-md h-display text-bone leading-[1.05]">
              {services.result.headlineLines.map((line, i) => (
                <span key={i} className="block">
                  {i === services.result.headlineLines.length - 1 ? (
                    <span className="font-display italic">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h3>
          </div>

          <div className="lg:col-span-4">
            <p className="text-bone/80 leading-relaxed text-[0.97rem]">
              {services.result.body}
            </p>
            <Link
              href={services.result.cta.href}
              className="mt-6 btn btn-accent"
            >
              {services.result.cta.label}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
