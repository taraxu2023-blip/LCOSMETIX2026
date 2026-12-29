"use client";

import { makeTranslator, type SiteMessages } from "../lib/detail-translator";
import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { type Product, productHref } from "../data/products";
import { localizedPath, type Locale } from "../lib/i18n";

export default function ColorCollection({ product, headingLevel = 3, locale = "en", description, messages }: { product: Product; headingLevel?: 2 | 3; locale?: Locale; description?: string; messages?: SiteMessages }) {
  const t = makeTranslator(messages);
  const [selected, setSelected] = useState(0);
  const color = product.colors[selected];
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="color-collection">
      <div className="color-feature">
        <span className="product-name">{product.brand}</span>
        <div className="color-specs" aria-label={t("Container specifications")}>
          <span>{t("Capacity: 1–1.5 g")}</span>
          <span>{t("Diameter: 15 mm")}</span>
        </div>
        <img
          src={color.src}
          alt={t("{color} {brand} cosmetic container concept", {color: t(color.label), brand: product.brand})}
          width="320"
          height="455"
        />
        <span className="color-name" aria-live="polite">
          {t(color.label)} <span>{String(selected + 1).padStart(2, "0")} / {String(product.colors.length).padStart(2, "0")}</span>
        </span>
      </div>
      <div className="color-copy">
        <div className="color-description">
          <p className="eyebrow">{t("A FORM YOUR BRAND CAN OWN")}</p>
          <Heading>
            {t("Small format.")}
            <br />
            {t("Full of personality.")}
          </Heading>
          <p>{description ?? t("A distinctive capsule for your next skincare idea. Explore colors, textures and a format made to stand out.")}</p>
        </div>
        <div
          className="color-selector"
          role="group"
          aria-label={t("Capsule colors")}
       >
          {product.colors.map((option, index) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelected(index)}
              aria-pressed={selected === index}
              aria-label={t("View {color} capsule", {color: t(option.label)})}
              style={{ "--swatch": option.swatch } as React.CSSProperties}
           >
              <span />
            </button>
          ))}
        </div>
        <p className="fine-print">
          {t("Color concepts shown. Final options agreed per project.")}
        </p>
        <a className="text-link" href={localizedPath(locale, productHref(product))}>
          {t("Explore {brand}", {brand: product.brand})} <ArrowUpRight size="1.3125rem" />
        </a>
      </div>
    </div>
  );
}
