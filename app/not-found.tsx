import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/Section";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="bg-bone min-h-[70vh] flex items-center">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 py-32 text-center">
        <Eyebrow className="!text-accent justify-center">404 — Not Found</Eyebrow>
        <h1 className="mt-5 text-display-lg h-display text-ink leading-[1.02]">
          Off the media plan.
        </h1>
        <p className="lede mt-5 mx-auto max-w-prose">
          We couldn&rsquo;t find that page. Head back to the home page or jump straight to a section.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">Home <ArrowRight size={16} /></Link>
          <Link href="/#services" className="btn btn-ghost">Services</Link>
          <Link href="/#contact" className="btn btn-ghost">Contact</Link>
        </div>
      </div>
    </section>
  );
}
