type LogoProps = {
  size?: "sm" | "md" | "lg";
  tone?: "dark" | "light";
  asLink?: boolean;
};

/**
 * Brand mark: ⟨ EFFICIENCY ⟩ Media
 * The angle brackets are a deliberate design element rendered in the
 * accent color and animated on hover (split outward).
 */
export default function Logo({ size = "md", tone = "dark" }: LogoProps) {
  const sizeClass =
    size === "lg"
      ? "text-[clamp(1.6rem,1.2rem+1vw,2.2rem)]"
      : size === "sm"
        ? "text-[1rem]"
        : "text-[1.25rem]";

  const inkColor = tone === "light" ? "#F2EDE4" : "#0E0E12";

  return (
    <span
      className={`brand-mark ${sizeClass} group`}
      aria-label="Efficiency Media"
      style={{ color: inkColor }}
    >
      <span aria-hidden className="brand-bracket brand-bracket--left">⟨</span>
      <span className="brand-word" style={{ color: inkColor }}>Efficiency</span>
      <span aria-hidden className="brand-bracket brand-bracket--right">⟩</span>
      <span className="brand-suffix" style={{ color: inkColor }}>Media</span>
    </span>
  );
}
