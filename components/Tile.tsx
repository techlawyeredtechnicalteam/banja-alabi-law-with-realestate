import Link from "next/link";
import { firstExisting } from "@/lib/assets";
import type { TileData } from "@/lib/expertise";

const POOL = [
  "media/properties/01-villas.jpg",
  "media/properties/04-nigeria-building.jpg",
  "media/properties/06-gated-entrance.jpg",
  "media/properties/05-hillside-homes.jpg",
  "media/properties/02-villa-arches.jpg",
  "media/properties/03-mansion-pool.jpg",
  "images/estates/nicon-town-estate.jpg",
  "images/estates/victoria-island.jpg",
  "images/estates/ikoyi.jpg",
  "images/estates/metro-smart-city.jpg",
  "images/estates/admiralty-way.jpg",
];

export default function Tile({ tile, index }: { tile: TileData; index: number }) {
  const n = String(index + 1).padStart(2, "0");
  const img = firstExisting([POOL[index % POOL.length]]);
  return (
    <li>
      <Link href={tile.href} className="tile">
        <div className="plate">
          {img
            ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={img} alt="" loading="lazy" />
            : null}
        </div>
        <div className="head">
          <span className="num">{n}</span>
          <h3>{tile.title}</h3>
        </div>
        <p>{tile.summary}</p>
      </Link>
    </li>
  );
}
