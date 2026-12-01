import Link from "next/link";
import Logo from "./Logo";
import { site, nav } from "@/lib/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot-grid">
        <div>
          <Logo onDark />
          <p style={{ marginTop: 22, fontSize: "0.97rem", color: "rgba(244,240,230,.7)", maxWidth: "30ch" }}>
            Lawyers and conveyancers advising on real estate, tax, oil and gas, litigation, maritime and finance.
          </p>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={site.phoneHref}>{site.phone}</a></li>
            <li><a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href={`mailto:${site.email}`} style={{ overflowWrap: "anywhere" }}>{site.email}</a></li>
            <li style={{ color: "rgba(244,240,230,.7)" }}>{site.address}</li>
          </ul>
        </div>
      </div>
      <div className="foot-bottom">
        <div className="wrap" style={{ display: "grid", gap: 6 }}>
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p style={{ maxWidth: "62ch" }}>
            The information on this website is general and is not legal advice. Visiting it does not create a lawyer-client relationship.
          </p>
        </div>
      </div>
    </footer>
  );
}
