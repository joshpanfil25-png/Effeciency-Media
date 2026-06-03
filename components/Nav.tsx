"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import Logo from "@/components/Logo";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.classList.add("is-modal-open");
    } else {
      document.body.classList.remove("is-modal-open");
    }
    return () => document.body.classList.remove("is-modal-open");
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-bone/85 backdrop-blur-md border-b border-ink/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="h-[68px] flex items-center justify-between">
          <Link href="#home" aria-label="Efficiency Media — Home" className="-ml-1">
            <Logo size="md" />
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {nav.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[0.92rem] font-medium text-ink/70 hover:text-ink transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link href="#contact" className="btn btn-primary text-sm">
              Get in Touch
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-ink/20 text-ink"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={`lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-bone z-30 transition-[opacity,transform] duration-300 ${
          open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div className="h-full overflow-y-auto px-6 pt-6 pb-12 flex flex-col">
          <nav aria-label="Mobile primary" className="flex flex-col">
            {nav.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-5 border-b border-ink/10 flex items-baseline justify-between group"
              >
                <span className="h-display text-3xl text-ink leading-none">
                  {item.label}
                </span>
                <span className="font-sans text-xs tracking-eyebrow text-ink/40">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-8 grid gap-3">
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary justify-center"
            >
              Get in Touch
            </Link>
            <a href={site.phoneHref} className="btn btn-ghost justify-center">
              Call {site.phone}
            </a>
          </div>

          <div className="mt-auto pt-10 text-sm text-ink/60">
            <div>{site.email}</div>
            <div>Chicago, IL</div>
          </div>
        </div>
      </div>
    </header>
  );
}
