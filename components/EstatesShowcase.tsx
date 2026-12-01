import Link from "next/link";
import { firstExisting } from "@/lib/assets";
import { assurances, locations } from "@/lib/realestate";
import { site, whatsappLink } from "@/lib/site";

export default function EstatesShowcase() {
  return (
    <div className="green">
      <div className="wrap sect" aria-labelledby="estates-h">
        <p className="pull">In Polo, you don&rsquo;t follow the crowd. You lead it.</p>
        <h2 id="estates-h" className="h2" style={{ marginTop: 56, maxWidth: "14em" }}>
          Prime plots and luxury homes. Verified titles. Secured estates.
        </h2>
        <p className="lead" style={{ marginTop: 22 }}>
          Banji Alabi, Esq. invites you to own property in the addresses where Lagos&rsquo;s leaders live, invest and build.
        </p>

        <ul className="locs">
          {locations.map((l) => {
            const photo = firstExisting(["jpg", "jpeg", "png", "webp"].map((e) => `images/estates/${l.slug}.${e}`));
            return (
              <li key={l.slug}>
                {photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photo} alt={l.name} className="estate-photo" loading="lazy" />
                ) : (
                  <div className="ph">Photograph to be added</div>
                )}
                <h3>{l.name}</h3>
                <p className="muted">{l.note}</p>
              </li>
            );
          })}
        </ul>

        <ul className="assure">
          {assurances.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>

        <div className="row" style={{ marginTop: 48 }}>
          <a className="btn gold" href={whatsappLink("Hello Mr Alabi, I am interested in your plots and homes.")} target="_blank" rel="noopener noreferrer">
            Private chat on WhatsApp
          </a>
          <Link className="link" href="/contact?area=estates">Send an enquiry</Link>
          <a className="muted" href={site.phoneHref}>{site.phone}</a>
        </div>
        <p className="fine">
          Availability, prices and payment plans are confirmed in writing. Property transaction costs are separate from our conveyancing fees.
        </p>
      </div>
    </div>
  );
}
