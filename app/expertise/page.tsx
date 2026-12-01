import type { Metadata } from "next";
import Link from "next/link";
import Tile from "@/components/Tile";
import { tiles } from "@/lib/expertise";

export const metadata: Metadata = {
  title: "Expertise",
  description: "Real estate and conveyancing, litigation, finance, oil and gas, tax, maritime, aviation, investment, employment, immigration and intellectual property.",
};

export default function Expertise() {
  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">Our expertise</p>
        <h1 className="h1">Property advice. Effective representation.</h1>
        <p className="lead">We advise on real estate and conveyancing, and act in litigation, finance, oil and gas, tax, maritime and aviation matters.</p>
      </div>
      <div className="wrap" style={{ paddingBottom: 110 }}>
        <ul className="tiles" style={{ marginTop: 8 }}>
          {tiles.map((t, i) => (<Tile key={t.href} tile={t} index={i} />))}
        </ul>
      </div>
      <div className="green cta">
        <div className="wrap sect">
          <p className="eyebrow">Start a conversation</p>
          <h2 className="h1" style={{ marginTop: 18, fontSize: "clamp(2.6rem,6vw,4.8rem)" }}>Tell us about your matter.</h2>
          <p style={{ marginTop: 36 }}><Link href="/contact" className="btn gold">Get in touch</Link></p>
        </div>
      </div>
    </>
  );
}
