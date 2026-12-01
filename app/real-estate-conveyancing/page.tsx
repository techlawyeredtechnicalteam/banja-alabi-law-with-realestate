import type { Metadata } from "next";
import Link from "next/link";
import { HeroContour } from "@/lib/contour";
import EstatesShowcase from "@/components/EstatesShowcase";
import { listMedia, firstExisting } from "@/lib/assets";
import { services, steps, locations } from "@/lib/realestate";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Real estate and conveyancing",
  description:
    "Title investigation, documentation and registration for land and property transactions, with conveyancing fees set out separately from property costs.",
};

export default function RealEstate() {
  const propertyMedia = listMedia("properties");
  const estatePhotos = locations.flatMap((l) => {
    const src = firstExisting(["jpg", "jpeg", "png", "webp"].map((e) => `images/estates/${l.slug}.${e}`));
    return src ? [{ src, type: "image" as const, name: l.name }] : [];
  });
  const gallery = propertyMedia.length > 0 ? propertyMedia : estatePhotos;

  return (
    <>
      <div className="green hero">
        <HeroContour seed={4.1} cx={900} cy={300} />
        <div className="wrap" style={{ paddingBlock: "96px 88px" }}>
          <p className="eyebrow">Our strongest practice</p>
          <h1 className="h1" style={{ marginTop: 18, maxWidth: "10em" }}>Real estate and conveyancing.</h1>
          <p className="lead">
            We act for property developers, mortgage companies, purchasers, tenants, landowners and managers across the real estate chain.
          </p>
          <div className="row">
            <Link className="btn gold" href="/contact?area=real">Enquire about a property matter</Link>
            <a className="link" href={whatsappLink("Hello, I would like to ask about a real estate or conveyancing matter.")} target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>
          </div>
        </div>
      </div>

      <div className="wrap sect" style={{ paddingBottom: 24 }}>
        <aside className="notice" aria-labelledby="fees-h">
          <h2 id="fees-h">Property costs and conveyancing fees are separate.</h2>
          <p>
            The cost of a property transaction, including the purchase price and any charges, taxes or fees payable on the property itself, is distinct from our conveyancing fees.
          </p>
          <p>
            Our conveyancing fees cover only the legal work we do for you. We confirm them in writing before we begin, so you know what you are paying for and to whom.
          </p>
        </aside>
      </div>

      <div className="wrap sect">
        <p className="eyebrow">What we do</p>
        <h2 className="h2" style={{ marginTop: 14 }}>The whole property chain.</h2>
        <ul className="list two" style={{ marginTop: 48 }}>
          {services.map(([t, d]) => (<li key={t}><h3>{t}</h3><p>{d}</p></li>))}
        </ul>
      </div>

      <div className="green">
        <div className="wrap sect">
          <p className="eyebrow">Our process</p>
          <h2 className="h2" style={{ marginTop: 14 }}>How a conveyance runs.</h2>
          <p className="muted" style={{ marginTop: 16, maxWidth: "44ch" }}>
            The usual sequence for a land transfer. Your matter may need more or fewer steps.
          </p>
          <ol className="steps">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="n" aria-hidden="true">{i + 1}</span>
                <h3>{t}</h3>
                <p className="muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <EstatesShowcase />

      <div className="wrap sect">
        <p className="eyebrow">Our work</p>
        <h2 className="h2" style={{ marginTop: 14 }}>Properties and sites.</h2>
        <p className="muted" style={{ marginTop: 16, maxWidth: "46ch" }}>
          Photographs and videos of land and properties from our work.
        </p>
        {gallery.length > 0 ? (
          <ul className="gallery" style={{ marginTop: 40 }}>
            {gallery.map((item) => (
              <li key={item.src}>
                {item.type === "video" ? (
                  // eslint-disable-next-line jsx-a11y/media-has-caption
                  <video src={item.src} controls preload="metadata" playsInline />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.src} alt={item.name} loading="lazy" />
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="locs" style={{ marginTop: 40 }}>
            <div className="ph">Property photograph</div>
            <div className="ph">Property photograph</div>
            <div className="ph">Property video</div>
          </div>
        )}
      </div>
    </>
  );
}
