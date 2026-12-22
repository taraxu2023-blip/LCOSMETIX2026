"use client";

import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { company } from "../data/company";
import { getPublishedProducts } from "../data/products";
import { getPublishedConceptCollections } from "../data/concepts";

const inquiryEmail = "tara.xu@lcosmetix.com";

export default function ProjectForm({ productId }: { productId?: string }) {
  const availableProducts = getPublishedProducts();
  const initialProductId = productId || availableProducts[0]?.id || "";
  const [selectedProductId, setSelectedProductId] = useState(initialProductId);
  const [selectedConceptId, setSelectedConceptId] = useState("");
  const conceptCollections = getPublishedConceptCollections(selectedProductId);
  const [intent, setIntent] = useState("Samples");
  const [draft, setDraft] = useState<{ href: string; details: string } | null>(null);

  function submitInquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    if (field("website")) return;

    const optionText = (name: string) => {
      const select = form.elements.namedItem(name);
      return select instanceof HTMLSelectElement ? select.selectedOptions[0]?.text.trim() : "";
    };
    const subject = `L COSMETIX website inquiry - ${intent}`;
    const fields = [
      ["Inquiry type", intent],
      ["Name", field("name")],
      ["Company", field("company")],
      ["Work email", field("email")],
      ["Country / region", field("country")],
      ["Product", optionText("productId")],
      ["Product concept", optionText("conceptId")],
      ["WhatsApp", field("whatsapp")],
      ["Target market", field("targetMarket")],
      ["Estimated order volume", field("estimatedQuantity")],
      ["Product requirement", field("productRequirement")],
    ];
    const body = [
      ...fields.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
      "",
      "Message:",
      field("message"),
    ].join("\n").replace(/\r?\n/g, "\r\n").toWellFormed();
    const href = `mailto:${inquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft({ href, details: `To: ${inquiryEmail}\r\nSubject: ${subject}\r\n\r\n${body}` });
    window.location.href = href;
  }

  return (
    <div className="contact-layout">
      <div className="contact-heading">
        <img className="inquiry-logo" src="/assets/lcosmetix-logo.webp" alt={company.displayName} width="900" height="117" />
        <h2 className="inquiry-specialization">{company.specialization}</h2>
        <p>Tell our factory and export team what you have in mind.</p>
        <address className="company-contact">
          <a href={`mailto:${company.email}`}>{company.email} <ArrowUpRight size="1rem" /></a>
          <span>{company.legalName}</span>
          <span>{company.address}</span>
        </address>
      </div>
      <div>
        <form onSubmit={submitInquiry} onChange={() => setDraft(null)} className="project-form">
          <fieldset>
            <legend>I’m interested in</legend>
            <div className="intent-options">
              {["Samples", "Private label", "Custom development"].map((option) => (
                <label key={option} className={intent === option ? "is-selected" : ""}>
                  <input type="radio" name="interest" value={option} checked={intent === option} onChange={() => setIntent(option)} />{option}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="form-pair">
            <label>Your name *<input required name="name" autoComplete="name" placeholder="Your full name" maxLength={120} /></label>
            <label>Company<input name="company" autoComplete="organization" placeholder="Your brand or company" maxLength={150} /></label>
          </div>
          <div className="form-pair">
            <label>Work email *<input required type="email" name="email" autoComplete="email" placeholder="you@company.com" maxLength={254} /></label>
            <label>Country / region *<input required name="country" autoComplete="country-name" placeholder="Your country or region" maxLength={100} /></label>
          </div>
          <div className="form-pair">
            <label>Product *<select name="productId" required value={selectedProductId} onChange={(event) => { setSelectedProductId(event.target.value); setSelectedConceptId(""); }}>
              {availableProducts.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.id === "bobii-ball" ? "BOBII BALL Single-Dose Product" : product.name}
                </option>
              ))}
              <option value="other-product">Other Product</option>
            </select></label>
            <label>Your WhatsApp (optional)<input type="tel" name="whatsapp" autoComplete="tel" placeholder="Include country code" maxLength={60} /></label>
          </div>
          {conceptCollections.length > 0 && <label>Product concept (optional)<select name="conceptId" value={selectedConceptId} onChange={(event) => setSelectedConceptId(event.target.value)}>
            <option value="">Discuss my own idea / not decided yet</option>
            {conceptCollections.map((concept) => <option key={concept.id} value={concept.id}>{concept.name}</option>)}
          </select><span className="form-field-note">Development concepts. Sampling availability and validation requirements are assessed per project.</span></label>}
          <div className="form-pair">
            <label>Target market (optional)<input name="targetMarket" placeholder="Where you plan to launch" maxLength={150} /></label>
            <label>Estimated order volume (optional)<input name="estimatedQuantity" placeholder="Quantity or a preliminary range" maxLength={100} /></label>
          </div>
          <label>Product requirement *<input name="productRequirement" required placeholder="Format, formula type, estimated quantity…" maxLength={500} /></label>
          <label>Message *<textarea name="message" required rows={3} placeholder="Tell us about your project and launch plans." maxLength={4000} /></label>
          <div className="form-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <button type="submit" className="pill dark-pill">Get a Quote <ArrowUpRight size="1.25rem" /></button>
          {draft && (
            <div className="brief-success">
              <p role="status">Your draft is ready. Review it in your email app and click Send.</p>
              <a className="text-link" href={draft.href}>Open email draft <ArrowUpRight size="1.125rem" /></a>
              <details>
                <summary>Copy details for webmail</summary>
                <textarea aria-label="Inquiry email details" readOnly rows={8} value={draft.details} onFocus={(event) => event.currentTarget.select()} />
              </details>
            </div>
          )}
          <p className="fine-print">Required fields are marked *. Your contact details and project information are used to respond to your inquiry.</p>
        </form>
      </div>
    </div>
  );
}
