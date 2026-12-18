import Link from "next/link";
import { HeroContour } from "@/lib/contour";
import Tile from "@/components/Tile";
import EstatesShowcase from "@/components/EstatesShowcase";
import Portrait from "@/components/Portrait";
import VideoReel from "@/components/VideoReel";
import { videos } from "@/lib/videos";
import { tiles } from "@/lib/expertise";
import { principles } from "@/lib/realestate";
import { insights } from "@/lib/insights";
import { site, whatsappLink } from "@/lib/site";

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function Home() {
  return (
    <>
      <div className="green hero">
        <HeroContour />
        <div className="wrap">
          <p className="eyebrow">{site.tagline}</p>
          <h1 className="h1" style={{ marginTop: 18 }}>
            Your land, your property.<br />
            <em>Title secured.</em>
          </h1>
          <p className="lead">
            Banji Alabi &amp; Co is a law firm with a deep practice in real estate and conveyancing, and the breadth to advise on tax, oil and gas, litigation, maritime and finance.
          </p>
          <div className="row">
            <Link href="/contact" className="btn gold">Make an enquiry</Link>
            <a className="link" href={whatsappLink()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
        </div>
      </div>

      <div className="wrap sect split mid">
        <Portrait file="banji-alabi" name="Banji Alabi, Esq." />
        <div>
          <p className="eyebrow">Who we are</p>
          <h2 className="h2" style={{ marginTop: 14 }}>A firm led by experience.</h2>
          <div className="reading muted" style={{ marginTop: 26 }}>
            <p>
              Banji Alabi, Esq. is a Barrister and Solicitor of the Supreme Court of Nigeria. He spent 24 years at Chevron Nigeria Limited before founding the firm, which has a special bias for real estate, tax and revenue consultancy, and oil and gas advisory.
            </p>
            <p>
              The firm was established with other seasoned professionals, including his wife and co-principal, Mrs Omolola Banji-Alabi, a Chartered Banker.
            </p>
          </div>
          <p style={{ marginTop: 34 }}><Link className="link" href="/about">About the firm</Link></p>
        </div>
      </div>

      <div className="alt">
        <div className="wrap sect">
          <p className="eyebrow">Our expertise</p>
          <h2 className="h2" style={{ marginTop: 14, maxWidth: "12em" }}>Property first. Everything around it.</h2>
          <ul className="tiles">
            {tiles.slice(0, 6).map((t, i) => (
              <Tile key={t.href} tile={t} index={i} />
            ))}
          </ul>
          <p style={{ marginTop: 56 }}><Link className="btn" href="/expertise">All expertise</Link></p>
        </div>
      </div>

      <EstatesShowcase />

      <div className="wrap sect">
        <p className="eyebrow">How we work</p>
        <h2 className="h2" style={{ marginTop: 14 }}>Clear. Careful. Prompt.</h2>
        <ul className="cols">
          {principles.map(([t, d]) => (
            <li key={t}><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ul>
      </div>

      <div className="alt">
        <div className="wrap sect" aria-labelledby="watch-h">
          <p className="eyebrow">Watch</p>
          <h2 id="watch-h" className="h2" style={{ marginTop: 14 }}>In his own words.</h2>
          <p className="lead" style={{ marginTop: 22 }}>Short talks from Banji Alabi, Esq. Best with the sound on.</p>
          <VideoReel videos={videos} />
        </div>
      </div>

      <div className="rule">
        <div className="wrap sect">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 20, flexWrap: "wrap" }}>
            <div>
              <p className="eyebrow">Articles</p>
              <h2 className="h2" style={{ marginTop: 14 }}>Recent writing.</h2>
            </div>
            <Link className="link" href="/articles">All articles</Link>
          </div>
          <ul className="cols" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))" }}>
            {insights.slice(0, 3).map((i) => (
              <li key={i.slug}>
                <p className="muted" style={{ fontSize: "0.9rem" }}>{i.category}, {fmt(i.date)}</p>
                <h3 style={{ marginTop: 8 }}><Link href={`/articles/${i.slug}`}>{i.title}</Link></h3>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="green cta">
        <div className="wrap sect">
          <p className="eyebrow">Start a conversation</p>
          <h2 className="h1" style={{ marginTop: 18, fontSize: "clamp(2.6rem,6vw,4.8rem)" }}>Speak to us before you sign.</h2>
          <div className="row" style={{ marginTop: 40 }}>
            <Link href="/contact" className="btn gold">Get in touch</Link>
            <span className="muted">{site.phone}</span>
          </div>
        </div>
      </div>
    </>
  );
}
