import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { resolveArea } from "@/lib/expertise";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, email or message Banji Alabi & Co on WhatsApp, or send an enquiry online.",
};

type Props = { searchParams: Promise<{ area?: string }> };

export default async function Contact({ searchParams }: Props) {
  const { area } = await searchParams;

  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">Contact</p>
        <h1 className="h1">Start a conversation.</h1>
        <p className="lead">Tell us briefly about your matter and we will reply, usually within one working day.</p>
      </div>
      <div className="wrap split form" style={{ paddingBottom: 110 }}>
        <div style={{ minWidth: 0 }}>
          <EnquiryForm defaultArea={resolveArea(area)} />
        </div>
        <aside>
          <h2 className="h3">Reach us directly.</h2>
          <ul className="contact-list">
            <li><small>Phone</small><a href={site.phoneHref}>{site.phone}</a></li>
            <li><small>WhatsApp</small><a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener noreferrer">{site.phone}</a></li>
            <li><small>Email</small><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><small>Office</small><b>{site.address}</b></li>
            <li><small>Hours</small><b>{site.hours}</b></li>
          </ul>
          <p className="muted" style={{ marginTop: 26, fontSize: "0.92rem" }}>
            Please do not send confidential documents through this form. We will tell you how to share them securely once we have spoken.
          </p>
        </aside>
      </div>
    </>
  );
}
