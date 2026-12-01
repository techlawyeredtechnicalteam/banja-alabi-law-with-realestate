import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getInsight, insights } from "@/lib/insights";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsight(slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) notFound();

  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">
          {post.category}, {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
        </p>
        <h1 className="h1" style={{ maxWidth: "14em", fontSize: "clamp(2.6rem,6vw,4.6rem)" }}>{post.title}</h1>
      </div>
      <article className="wrap" style={{ paddingBottom: 110 }}>
        <div className="prose muted">
          {post.body.map((p, i) => (<p key={i}>{p}</p>))}
        </div>
        <div className="row" style={{ marginTop: 40 }}>
          <Link href="/contact" className="btn fill">Ask us about your matter</Link>
          <Link href="/articles" className="link">All articles</Link>
        </div>
      </article>
    </>
  );
}
