import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  // Vertical rhythm — sections default to generous spacing.
  spacing?: "default" | "tight" | "loose";
  // Background variant
  tone?: "bone" | "ink" | "paper";
};

export default function Section({
  id,
  children,
  className = "",
  spacing = "default",
  tone = "bone",
}: SectionProps) {
  const space =
    spacing === "tight" ? "py-16 sm:py-20" :
    spacing === "loose" ? "py-28 sm:py-40" :
    "py-24 sm:py-32";

  const bg =
    tone === "ink" ? "bg-ink text-bone" :
    tone === "paper" ? "bg-white" :
    "bg-bone";

  return (
    <section id={id} className={`${bg} ${space} ${className}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, className = "", tone = "ink" }: { children: ReactNode; className?: string; tone?: "ink" | "bone" | "accent" }) {
  const color =
    tone === "bone" ? "text-bone" :
    tone === "accent" ? "text-accent" :
    "text-ink";
  return (
    <div className={`eyebrow ${color} ${className}`}>{children}</div>
  );
}
