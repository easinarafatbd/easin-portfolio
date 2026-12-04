import type { SimpleIcon } from "simple-icons";

// A real brand mark from simple-icons, in its own colour.
// `onDark` lightens marks whose brand colour is near-black.
export function Logo({ icon, size = 22, onDark = false }: { icon: SimpleIcon; size?: number; onDark?: boolean }) {
  const dark = ["000000", "0A0A0A", "181717"].includes(icon.hex.toUpperCase());
  const fill = dark ? (onDark ? "#f8eee6" : "#2f2119") : `#${icon.hex}`;
  return (
    <svg role="img" aria-label={icon.title} viewBox="0 0 24 24" width={size} height={size} fill={fill}>
      <path d={icon.path} />
    </svg>
  );
}
