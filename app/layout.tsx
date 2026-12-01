import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/hanken-grotesk";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Banji Alabi & Co | Real estate and conveyancing lawyers, Lekki, Lagos",
    template: "%s | Banji Alabi & Co",
  },
  description:
    "Banji Alabi & Co advises on real estate and conveyancing, tax, oil and gas, litigation, maritime, aviation and finance from Lekki, Lagos.",
  openGraph: { siteName: site.name, type: "website", locale: "en_NG" },
};

export const viewport: Viewport = {
  themeColor: "#123524",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: site.name,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    address: { "@type": "PostalAddress", streetAddress: "Plot 1 Providence Street, Lekki 1", addressLocality: "Lagos", addressCountry: "NG" },
    areaServed: "NG",
  };

  return (
    <html lang="en-NG">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header logo={<Logo />} />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
