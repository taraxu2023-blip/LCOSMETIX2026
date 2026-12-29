"use client";

import { makeTranslator, type SiteMessages } from "../lib/detail-translator";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { company } from "../data/company";
import { getPublishedProducts } from "../data/products";
import { getPublishedConceptCollections } from "../data/concepts";
import english from "../../locales/en.json";
import type { InquiryCopy } from "../lib/locale-pages";

const inquiryEmail = "tara.xu@lcosmetix.com";
const intentOptions = ["Samples", "Private label", "Custom development"] as const;

export default function ProjectForm({ productId, copy = english.inquiry, messages }: { productId?: string; copy?: InquiryCopy; messages?: SiteMessages }) {
  const t = makeTranslator(messages);
  const availableProducts = getPublishedProducts();
  const initialProductId = productId || availableProducts[0]?.id || "";
  const [selectedProductId, setSelectedProductId] = useState(initialProductId);
  const [selectedConceptId, setSelectedConceptId] = useState("");
  const conceptCollections = getPublishedConceptCollections(selectedProductId);
  const [intent, setIntent] = useState<(typeof intentOptions)[number]>("Samples");
  const [draft, setDraft] = useState<{ href: string; details: string } | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const requestedInterest = new URLSearchParams(window.location.search).get("interest");
    const option = intentOptions.find((value) => value === requestedInterest);
    if (option) setIntent(option);
    setReady(true);
  }, []);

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
    const subject = t("L COSMETIX website inquiry - {intent}", {intent: copy.intents[intentOptions.indexOf(intent)]});
    const fields = [
      [copy.interest, copy.intents[intentOptions.indexOf(intent)]],
      [copy.name, field("name")],
      [copy.company, field("company")],
      [copy.email, field("email")],
      [copy.country, field("country")],
      [copy.product, optionText("productId")],
      [copy.concept, optionText("conceptId")],
      ["WhatsApp", field("whatsapp")],
      [copy.market, field("targetMarket")],
      [copy.quantity, field("estimatedQuantity")],
      [copy.requirement, field("productRequirement")],
    ];
    const body = [
      ...fields.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
      "",
      copy.message + ":",
      field("message"),
    ].join("\n").replace(/\r?\n/g, "\r\n").toWellFormed();
    const href = `mailto:${inquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft({ href, details: `${t("To")}: ${inquiryEmail}\r\n${t("Subject")}: ${subject}\r\n\r\n${body}` });
    window.location.href = href;
  }

  return (
    <div className="contact-layout">
      <div className="contact-heading">
        <img className="inquiry-logo" src="/assets/lcosmetix-logo.webp" alt={company.displayName} width="900" height="117" />
        <h2 className="inquiry-specialization">{copy.title}</h2>
        <p>{copy.intro}</p>
        <address className="company-contact">
          <a href={`mailto:${company.email}`}>{company.email} <ArrowUpRight size="1rem" /></a>
          <span>{company.legalName}</span>
          <span>{company.address}</span>
        </address>
      </div>
      <div>
        <form onSubmit={submitInquiry} onChange={() => setDraft(null)} className="project-form">
          <fieldset>
            <legend>{copy.interest}</legend>
            <div className="intent-options">
              {intentOptions.map((option, index) => (
                <label key={option} className={intent === option ? "is-selected" : ""}>
                  <input type="radio" name="interest" value={option} checked={intent === option} onChange={() => setIntent(option)} />{copy.intents[index]}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="form-pair">
            <label>{copy.name} *<input required name="name" autoComplete="name" maxLength={120} /></label>
            <label>{copy.company}<input name="company" autoComplete="organization" maxLength={150} /></label>
          </div>
          <div className="form-pair">
            <label>{copy.email} *<input required type="email" name="email" autoComplete="email" placeholder="you@company.com" maxLength={254} /></label>
            <label>{copy.country} *<input required name="country" autoComplete="country-name" maxLength={100} /></label>
          </div>
          <div className="form-pair">
            <label>{copy.product} *<select name="productId" required value={selectedProductId} onChange={(event) => { setSelectedProductId(event.target.value); setSelectedConceptId(""); }}>
              {availableProducts.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.id === "bobii-ball" ? copy.bobii : product.name}
                </option>
              ))}
              <option value="other-product">{copy.other}</option>
            </select></label>
            <label>WhatsApp<input type="tel" name="whatsapp" autoComplete="tel" maxLength={60} /></label>
          </div>
          {conceptCollections.length> 0 && <label>{copy.concept}<select name="conceptId" value={selectedConceptId} onChange={(event) => setSelectedConceptId(event.target.value)}>
            <option value="">{copy.undecided}</option>
            {conceptCollections.map((concept) => <option key={concept.id} value={concept.id}>{t(concept.name)}</option>)}
          </select><span className="form-field-note">{copy.conceptNote}</span></label>}
          <div className="form-pair">
            <label>{copy.market}<input name="targetMarket" maxLength={150} /></label>
            <label>{copy.quantity}<input name="estimatedQuantity" maxLength={100} /></label>
          </div>
          <label>{copy.requirement} *<input name="productRequirement" required maxLength={500} /></label>
          <label>{copy.message} *<textarea name="message" required rows={3} maxLength={4000} /></label>
          <div className="form-honeypot" aria-hidden="true"><label>{t("Website")}<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <button type="submit" className="pill dark-pill" disabled={!ready}>{copy.submit} <ArrowUpRight size="1.25rem" /></button>
          <noscript><a className="text-link" href={`mailto:${inquiryEmail}`}>{copy.open} <ArrowUpRight size="1.125rem" /></a></noscript>
          {draft && (
            <div className="brief-success">
              <p role="status">{copy.draft}</p>
              <a className="text-link" href={draft.href}>{copy.open} <ArrowUpRight size="1.125rem" /></a>
              <details>
                <summary>{copy.webmail}</summary>
                <textarea aria-label={copy.webmail} dir="auto" readOnly rows={8} value={draft.details} onFocus={(event) => event.currentTarget.select()} />
              </details>
            </div>
          )}
          <p className="fine-print">{copy.required}</p>
        </form>
      </div>
    </div>
  );
}
