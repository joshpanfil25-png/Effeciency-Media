import Section, { Eyebrow } from "@/components/Section";
import Reveal from "@/components/Reveal";
import { about } from "@/content/about";

export default function About() {
  return (
    <Section id="about">
      <div className="grid lg:grid-cols-12 gap-12">
        {/* Left: heading + body */}
        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow>{about.eyebrow}</Eyebrow>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="mt-5 text-display-md h-display text-ink">
              {about.heading}{" "}
              <span className="font-display italic">— {about.italicTail}</span>
            </h2>
          </Reveal>

          <div className="mt-8 space-y-6 max-w-prose3">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08} as="p">
                <span className="lede block">{p}</span>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right: story + female-owned callout */}
        <div className="lg:col-span-5 lg:pl-6 lg:border-l lg:border-ink/10">
          <Reveal delay={0.15}>
            <div className="rounded-md bg-bone-50 border border-ink/[0.06] p-7">
              <div className="flex items-center gap-3">
                <Eyebrow>{about.story.eyebrow}</Eyebrow>
                <span className="h-px w-8 bg-ink/30" aria-hidden />
                <span className="text-xs text-ink/50">{about.story.year}</span>
              </div>
              <h3 className="mt-4 h-display text-2xl text-ink leading-snug">
                {about.story.title}
              </h3>
              <p className="mt-4 text-ink/75 leading-relaxed text-[0.97rem]">
                {about.story.body}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-6 rounded-md bg-ink text-bone p-7">
              <Eyebrow tone="bone" className="!text-accent">
                {about.femaleOwnedCallout.eyebrow}
              </Eyebrow>
              <p className="mt-4 h-display italic text-2xl leading-snug text-bone">
                &ldquo;{about.femaleOwnedCallout.body}&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Stat row */}
      <Reveal delay={0.1}>
        <dl className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-px bg-ink/10 border-y border-ink/10 overflow-hidden">
          {about.stats.map((s) => (
            <div key={s.label} className="bg-bone py-8 px-5">
              <dt className="eyebrow text-ink/60">{s.label}</dt>
              <dd className="mt-3 h-display text-[clamp(2rem,1.5rem+2vw,3rem)] text-ink leading-none">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
