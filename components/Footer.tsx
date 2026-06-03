import Link from "next/link";
import { Linkedin, ArrowUpRight } from "lucide-react";
import { site, nav } from "@/content/site";
import Logo from "@/components/Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-bone mt-32" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Site footer</h2>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-20 pb-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Lead */}
          <div className="lg:col-span-6">
            <Logo tone="light" size="lg" />
            <p className="mt-6 max-w-prose2 text-bone/70 leading-relaxed">
              An employee-owned, female-owned media planning and buying agency in {site.city}, {site.state}.
              We build integrated omnichannel strategies for clients placing real budgets across digital and traditional media.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="#contact" className="btn btn-accent">
                Get in Touch <ArrowUpRight size={16} />
              </Link>
              <a href={site.phoneHref} className="btn btn-ink-light">
                {site.phone}
              </a>
            </div>
          </div>

          {/* Nav */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-bone">Site</h3>
            <ul className="mt-5 space-y-2 text-bone/80">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-bone transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-bone">Reach Us</h3>
            <ul className="mt-5 space-y-2 text-bone/80">
              <li>
                <a href={site.phoneHref} className="hover:text-bone transition-colors">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="hover:text-bone transition-colors break-all">
                  {site.email}
                </a>
              </li>
              <li>Chicago, IL</li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-bone transition-colors"
                >
                  <Linkedin size={14} />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-bone/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-bone/60">
          {/* TODO: [FILL] confirm exact legal name in content/site.ts */}
          <div>© {year} {site.legalName}. Employee-Owned. Female-Owned.</div>
          <div>{site.city}, {site.state} · Strategic Media Planning &amp; Buying</div>
        </div>
      </div>
    </footer>
  );
}
