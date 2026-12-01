import { firstExisting } from "@/lib/assets";
import { site } from "@/lib/site";

/**
 * Uses the firm's own logo, untouched. Drop it in /public as logo.svg, logo.png or logo.webp.
 * Optional: logo-light.(svg|png|webp) is used on dark backgrounds if present.
 */
export default function Logo({ onDark = false, height = 44 }: { onDark?: boolean; height?: number }) {
  const main = firstExisting(["logo.svg", "logo.png", "logo.webp", "logo.jpg", "images/logo.svg", "images/logo.png"]);
  const light = firstExisting(["logo-light.svg", "logo-light.png", "logo-light.webp"]);

  if (main) {
    const src = onDark && light ? light : main;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={`${site.name} logo`}
        style={{ height, width: "auto", background: onDark && !light ? "#f7f4ed" : undefined, padding: onDark && !light ? 8 : undefined }}
      />
    );
  }

  // Temporary wordmark until the logo file is added.
  return (
    <span className="brand">
      <span className="brand-mark" style={onDark ? { background: "#1b4a33" } : undefined} aria-hidden="true">BA</span>
      <span className="brand-name">{site.name}</span>
    </span>
  );
}
