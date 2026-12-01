"use client";

import { useState, type FormEvent } from "react";
import { FORM_AREAS } from "@/lib/expertise";


type Errors = Partial<Record<"name" | "email" | "phone" | "message" | "consent", string>>;

export default function EnquiryForm({ defaultArea = "" }: { defaultArea?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverMsg, setServerMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    data.consent = (form.elements.namedItem("consent") as HTMLInputElement).checked ? "yes" : "";

    setStatus("sending");
    setErrors({});
    setServerMsg("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (json.errors) setErrors(json.errors);
      setServerMsg(json.message ?? "We could not send your enquiry. Please call or message us on WhatsApp.");
      setStatus("error");
    } catch {
      setServerMsg("We could not reach the server. Please check your connection or call us.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="result">
        <h2 className="h3">Thank you. We have your enquiry.</h2>
        <p className="muted" style={{ marginTop: 10, maxWidth: "44ch" }}>
          A member of our team will reply by email or phone, usually within one working day. If your matter is urgent, call or message us on WhatsApp.
        </p>
        <button type="button" className="btn" style={{ marginTop: 24 }} onClick={() => setStatus("idle")}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-err`} className="err">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="form" aria-describedby={serverMsg ? "form-err" : undefined}>
      <div className="two">
        <div>
          <label htmlFor="name" className="l">Full name</label>
          <input id="name" name="name" autoComplete="name" required className="field" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="phone" className="l">Phone number</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} />
          {err("phone")}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="l">Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" required className="field" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
        {err("email")}
      </div>

      <div>
        <label htmlFor="area" className="l">What do you need help with?</label>
        <select id="area" name="area" defaultValue={defaultArea} className="field">
          <option value="">Choose a practice area</option>
          {FORM_AREAS.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="l">Briefly describe your matter</label>
        <textarea id="message" name="message" rows={6} required className="field" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
        {err("message")}
      </div>

      {/* Honeypot: real visitors never see or fill this */}
      <div style={{ position: "absolute", left: -9999, height: 0, width: 0, overflow: "hidden" }} aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="check">
          <input type="checkbox" name="consent"  />
          <span>
            I understand that sending this form does not create a lawyer-client relationship, and I agree that Banji Alabi &amp; Co may contact me about my enquiry.
          </span>
        </label>
        {err("consent")}
      </div>

      {serverMsg && (
        <p id="form-err" role="alert" className="err" style={{ fontSize: "0.95rem" }}>
          {serverMsg}
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn fill" style={{ opacity: status === "sending" ? 0.6 : 1 }}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
