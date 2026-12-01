import type { Metadata } from "next";
import Link from "next/link";
import { insights } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Articles",
  description: "Practical writing on property, conveyancing and the law.",
};

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function Articles() {
  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">Articles</p>
        <h1 className="h1">Practical writing on property and the law.</h1>
      </div>
      <div className="wrap" style={{ paddingBottom: 110 }}>
        <ul className="alist">
          {insights.map((i) => (
            <li key={i.slug}>
              <Link href={`/articles/${i.slug}`}>
                <span className="muted">{i.category}<br />{fmt(i.date)}</span>
                <span>
                  <span className="t">{i.title}</span>
                  <span className="muted" style={{ display: "block", marginTop: 10, maxWidth: "56ch" }}>{i.excerpt}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
