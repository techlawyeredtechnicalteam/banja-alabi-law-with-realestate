import { listMedia } from "@/lib/assets";

export default function MediaGallery({ folder }: { folder: string }) {
  const items = listMedia(folder);

  if (items.length === 0) {
    return (
      <div className="locs" style={{ marginTop: 40 }}>
        <div className="ph">Property photograph</div>
        <div className="ph">Property photograph</div>
        <div className="ph">Property video</div>
      </div>
    );
  }

  return (
    <ul className="gallery" style={{ marginTop: 40 }}>
      {items.map((m) => (
        <li key={m.src}>
          {m.type === "image" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={m.src} alt="" loading="lazy" />
          ) : (
            <video src={m.src} controls preload="metadata" playsInline />
          )}
        </li>
      ))}
    </ul>
  );
}
