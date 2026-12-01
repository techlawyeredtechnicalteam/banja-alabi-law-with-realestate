import { firstExisting } from "@/lib/assets";

export default function Portrait({ file, name }: { file?: string; name: string }) {
  const base = file ?? "";
  const src = base
    ? firstExisting([`images/${base}.jpg`, `images/${base}.jpeg`, `images/${base}.png`, `images/${base}.webp`])
    : null;

  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={`Portrait of ${name}`} className="portrait" />;
  }
  return (
    <div className="pplace" role="img" aria-label={`Portrait of ${name}, to be added`}>
      Portrait to be added
    </div>
  );
}
