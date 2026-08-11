"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>
        <span>Your name</span>
        <input name="name" placeholder="Enter your full name" required />
      </label>
      <label>
        <span>Email address</span>
        <input name="email" type="email" placeholder="you@company.com" required />
      </label>
      <label className="wide">
        <span>Tell us about your project</span>
        <textarea name="message" placeholder="A new identity, website, campaign…" required />
      </label>
      {sent && (
        <div style={{ padding: "14px 18px", borderRadius: "10px", backgroundColor: "#e6f4ea", color: "#137333", fontSize: "14px", fontWeight: "600", border: "1px solid #ceead6", gridColumn: "span 2" }}>
          ✓ Thank you! Your message has been received. We will respond within 24 hours.
        </div>
      )}
      <button className="button dark wide" type="submit" disabled={sent}>
        {sent ? "Message sent" : "Get your free consultation"}
        <span aria-hidden="true">↗</span>
      </button>
      <p style={{ fontSize: "12px", color: "rgba(0,0,0,0.5)", gridColumn: "span 2", textAlign: "center", margin: "8px 0 0 0" }}>
        🔒 We respect your privacy. No spam — your information is kept strictly confidential.
      </p>
    </form>
  );
}
