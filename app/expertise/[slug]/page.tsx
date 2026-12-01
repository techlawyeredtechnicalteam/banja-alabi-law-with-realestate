import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Tile from "@/components/Tile";
import { areas, getArea, tiles } from "@/lib/expertise";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArea(slug);
  return a ? { title: a.title, description: a.summary } : {};
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const here = `/expertise/${slug}`;
  const others = tiles.filter((t) => t.href !== here);
  const idx = areas.findIndex((a) => a.slug === slug);
  const picks = [0, 3, 6].map((o) => others[(idx + o) % others.length]);

  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow"><Link href="/expertise" style={{ textDecoration: "none" }}>Our expertise</Link></p>
        <h1 className="h1" style={{ maxWidth: "12em" }}>{area.title}</h1>
        <p className="lead">{area.summary}</p>
      </div>

      <div className="wrap sect split" style={{ paddingTop: 24 }}>
        <div>
          <h2 className="h3">Overview.</h2>
          <p className="muted reading" style={{ marginTop: 20 }}>{area.intro}</p>
          <p style={{ marginTop: 36 }}>
            <Link className="btn fill" href={`/contact?area=${area.slug}`}>Enquire about this area</Link>
          </p>
        </div>
        <div>
          <h2 className="h3">What we handle.</h2>
          <ul className="list" style={{ marginTop: 20 }}>
            {area.services.map((s) => (<li key={s}><h3>{s}</h3></li>))}
          </ul>
        </div>
      </div>

      <div className="alt">
        <div className="wrap sect">
          <h2 className="h3">More expertise.</h2>
          <ul className="tiles" style={{ marginTop: 36 }}>
            {picks.map((t) => (<Tile key={t.href} tile={t} index={tiles.indexOf(t)} />))}
          </ul>
        </div>
      </div>
    </>
  );
}
