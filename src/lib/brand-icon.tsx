/**
 * MODULE: Brand icon renderer
 *
 * Purpose        Draw the EduTrack app icon at any size, in code.
 * Responsibility JSX for `next/og`'s ImageResponse. One drawing, every size.
 * Dependencies   none (rendered by Satori, so plain elements and inline SVG only).
 *
 * WHY CODE AND NOT PNG FILES
 *  The icon is needed at 32, 180, 192 and 512 pixels. Committed PNGs drift the
 *  moment the brand colour changes and nobody remembers to export four files.
 *  Rendering from one function keeps every size identical by construction.
 */

const BRAND = "#075e54";

/** The graduation cap from the in-app logo (lucide `graduation-cap`). */
function CapMark({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#ffffff"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M22 10v6" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </svg>
  );
}

/**
 * @param size     canvas size in pixels
 * @param maskable leave the safe-zone padding Android needs for adaptive
 *                 icons, which crop to a circle or squircle. Without it the cap
 *                 gets clipped on some launchers.
 */
export function BrandIcon({ size, maskable = false }: { size: number; maskable?: boolean }) {
  const markSize = Math.round(size * (maskable ? 0.5 : 0.62));

  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: BRAND,
        // Maskable icons must be full-bleed; the OS applies its own shape.
        borderRadius: maskable ? 0 : Math.round(size * 0.22),
      }}
    >
      <CapMark size={markSize} />
    </div>
  );
}
