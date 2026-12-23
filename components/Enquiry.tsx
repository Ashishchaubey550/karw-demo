"use client";

import { useState, type FormEvent } from "react";
import { studio } from "@/lib/content";

/** Opens the visitor's email app with the enquiry written out, so it works without a server. */
export default function Enquiry() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const lines = [
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Project: ${get("type")}`,
      get("city") && `City: ${get("city")}`,
      get("message") && `\n${get("message")}`,
    ].filter(Boolean);
    const subject = `Enquiry: ${get("type")} for ${get("name")}`;
    window.location.href = `mailto:${studio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  };

  return (
    <form className="form" onSubmit={submit}>
      <label htmlFor="f-name">
        Your name
        <input id="f-name" name="name" autoComplete="name" required />
      </label>
      <label htmlFor="f-phone">
        Phone number
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" required />
      </label>
      <label htmlFor="f-type">
        What are you planning?
        <select id="f-type" name="type" defaultValue="Apartment">
          <option>Apartment</option>
          <option>Villa or independent home</option>
          <option>Office</option>
          <option>School or other space</option>
        </select>
      </label>
      <label htmlFor="f-city">
        City
        <input id="f-city" name="city" autoComplete="address-level2" />
      </label>
      <label htmlFor="f-message" className="wide">
        Tell us about the space
        <textarea id="f-message" name="message" rows={3} />
      </label>
      <div className="wide form-end">
        <button type="submit" className="btn btn-light">
          Write the email
        </button>
        <p role="status">
          {sent
            ? `Your email app should now be open with these details. If it isn’t, write to ${studio.email}.`
            : "Opens your email app with these details filled in. We reply within 24 hours."}
        </p>
      </div>
    </form>
  );
}
