type MonogramProps = {
  name: string;
  size?: number; // px
  className?: string;
};

/**
 * Initials avatar used while real headshots are not supplied.
 * Designed to look intentional — not a generic gray circle.
 */
export default function Monogram({ name, size = 120, className = "" }: MonogramProps) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={`monogram ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.46),
      }}
      aria-hidden
    >
      {initials}
    </div>
  );
}
