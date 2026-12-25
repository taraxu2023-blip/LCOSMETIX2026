import type { BlogArticle } from "./blog";

const edition = { publishedAt: "2026-12-25", locales: ["en", "zh"] } as const;

export const decemberArticles: BlogArticle[] = [
  {
    ...edition,
    slug: "fragrance-sample-packaging-spray-vial-single-dose",
    title: "Fragrance Sample Packaging: Spray Vials vs. Single-Dose Packs",
    description: "Compare spray vials, dab vials, scented cards and single-dose packs. Choose a fragrance sample by how customers will try it, where it ships and what to test.",
    category: "Fragrance sampling",
    image: { src: "/assets/formulas/fragrance-liquid-swatch.webp", alt: "A translucent golden liquid swatch illustrating a fragrance formula", width: 1600, height: 900 },
    sections: [
      {
        heading: "Start with how the customer will try the fragrance",
        paragraphs: [
          "Choose a spray vial when the sample should reproduce a spray application. Consider a dab vial or a single-use pack when the product is intended to be applied directly in a small amount. A scented card is a separate format for an initial impression on paper. Define the trial before you specify a fill volume, a pack shape or a display card.",
          "For example, a brand sending a discovery set might want customers to compare three fragrances over several days. A counter giveaway for a perfume oil might instead be intended for a single application. These briefs ask for different opening, dispensing and retention features.",
        ],
      },
      {
        heading: "Compare four fragrance sampling formats",
        points: [
          "Spray vial. Check spray pattern, priming, usable sprays and how the closure or card protects the actuator. Try the sample next to the full-size product if matching the application experience matters.",
          "Dab vial. Check how readily the liquid transfers to the applicator and whether the vial can be closed securely if repeat use is intended. Assess the actual formula with the selected applicator and closure.",
          "Single-dose pack. Define the quantity needed for one application, then compare filled amount with the amount consumers can dispense. Check opening effort, spills at opening and residual formula left in the pack.",
          "Scented paper card. Evaluate the scent on the intended substrate and at the expected time of use. Choose this format for a paper trial and specify a separate sample if the campaign depends on skin application.",
        ],
      },
      {
        heading: "Give your supplier a formula and channel brief",
        paragraphs: [
          "State whether the fragrance is alcohol-based, oil-based or another system, and provide an appropriate sample or formulation summary. Record fill amount, application method, required storage period and intended channel. For an e-commerce insert, test the filled sample in the actual outer parcel configuration. For a discovery set, check how users identify each scent after removing it from the tray.",
          "Agree in advance how the project will check leakage, changes in odour or appearance, material compatibility and user handling. Use the final formulation and representative packaging for that evaluation. A promising empty mock-up is a useful design milestone, and the filled pack still needs its own assessment.",
        ],
      },
      {
        heading: "Can one format work for every fragrance?",
        paragraphs: [
          "Start with the formula and application method. Two versions of a scent can behave differently when one is an alcohol spray and the other is an oil applied directly. Ask suppliers to identify the actual formula, pack components and acceptance criteria for each version before approving production samples.",
        ],
      },
    ],
    next: { href: "/single-dose-technology#formula-compatibility", label: "Discuss a formula and packaging combination" },
    sources: [
      { href: "https://www.aptar.com/en-us/products/easy-spray-fragrance-sampling", label: "Aptar Beauty · Spray fragrance sampling" },
      { href: "https://aptar.com/en-us/products/easy-cap-fragrance-sampling-with-a-twist-and-dab-applicator", label: "Aptar Beauty · Dab fragrance sampling" },
      { href: "https://aptar.com/en-us/products/scentest-sensorial-paper-sampling", label: "Aptar Beauty · Paper fragrance sampling" },
      { href: "https://eur-lex.europa.eu/eli/dec_impl/2013/674/oj", label: "EUR-Lex · Cosmetic safety report guidance on packaging compatibility" },
    ],
  },
  {
    ...edition,
    slug: "secondary-packaging-single-dose-cosmetics",
    title: "Secondary Packaging for Single-Dose Cosmetics: Cards, Trays and Pouches",
    description: "Compare cards, cartons, trays, pouches and hanging strips for single-dose cosmetics. Define the pack count, fit and distribution tests before approving artwork.",
    category: "Secondary packaging",
    image: { src: "/assets/secondary-packaging/carton-tray.webp", alt: "A carton and fitted presentation tray for single-dose cosmetic packaging", width: 1400, height: 990 },
    sections: [
      {
        heading: "Give the outer packaging a clear job",
        paragraphs: [
          "Secondary packaging groups and presents filled primary containers. For single-dose cosmetics, choose it based on the number of units, the order in which they are used and how the pack reaches the customer. A sample attached to a card, a seven-dose routine and loose refills in a pouch have different retention and communication needs.",
          "Write the sales unit as a sentence. For example: seven independently sealed doses sold as one set, removed one at a time, with the order printed inside the carton. That brief is more useful to a packaging designer than asking for a premium-looking box.",
        ],
      },
      {
        heading: "Match the structure to the sales channel",
        points: [
          "Folding sample card. Useful when a few units need instructions or a printed call to action. Check that a filled unit stays attached and can be removed without tearing through useful copy.",
          "Folding carton with a fitted tray. Consider this for discovery sets, gift sets and numbered routines. Confirm each unit stays in its position, especially after the first unit has been removed.",
          "Pouch. Consider a pouch for loose refill units or compact kits that do not need a fixed order. Check that closures are easy to use and that the units remain intact during handling.",
          "Hanging strip or boxed blister. Consider these when the fixture, viewing distance or shelf arrangement determines how the product will be displayed. Review hanging fit and visibility with the real package loaded.",
        ],
      },
      {
        heading: "Approve an assembled sample before the dieline is final",
        paragraphs: [
          "Give the converter the filled unit dimensions, acceptable size variation, pack count and intended orientation. Ask for an assembled prototype made from representative materials. Review unit retention, cap clearance, opening direction, label space and assembly time. Include the actual insert or information card in the review.",
          "Define what counts as a damaged or unusable delivered pack before arranging transport testing. For a direct-to-consumer order, evaluate the kit inside the shipper with its normal inserts and void fill. For a retail configuration, describe the complete case and the distribution route to the test provider so they can select a relevant procedure.",
        ],
      },
      {
        heading: "What should a secondary packaging RFQ include?",
        paragraphs: [
          "Include packed-unit dimensions, doses per sales unit, channel, order quantities, artwork versions, assembly responsibilities and the target delivery point. Request separate prices for the outer pack, insert, artwork setup and assembly so you can compare equivalent configurations.",
        ],
      },
    ],
    next: { href: "/single-dose-technology#secondary-packaging", label: "Browse L COSMETIX secondary packaging concepts" },
    sources: [
      { href: "https://www.procarton.com/why-cartons/carton-production/", label: "Pro Carton · Folding carton production" },
      { href: "https://www.ista.org/getting_started_with_design.php", label: "ISTA · Packaging design and distribution testing guidance" },
    ],
  },
  {
    ...edition,
    slug: "cosmetic-packaging-rfq-moq-tooling-checklist",
    title: "Cosmetic Packaging RFQ Checklist: MOQ, Tooling and Samples",
    description: "Send a clearer cosmetic packaging RFQ. Specify formula, dose, order tiers, decoration, tooling and sample approvals so quotes can be compared line by line.",
    category: "Packaging procurement",
    image: { src: "/assets/benefits/custom-decoration.webp", alt: "Examples of different colors and decorative finishes for BOBII BALL cosmetic containers", width: 1000, height: 407 },
    sections: [
      {
        heading: "Set a common scope before asking for prices",
        paragraphs: [
          "A cosmetic packaging request for quotation (RFQ) should define the same deliverable for every supplier. Decide whether you need empty containers, filled units or finished retail kits. Record which party supplies the formula, who fills and assembles the pack, and where the finished order must be delivered.",
          "Use the same formula summary, target fill, order quantities and decoration brief for each quote. A filled unit and an empty shell can have very different cost structures even when the photograph and pack size look identical.",
        ],
      },
      {
        heading: "Send these seven inputs with the enquiry",
        points: [
          "Formula and product use. State the category, texture, relevant sensitive ingredients or solvents and how the customer will apply the product.",
          "Dose and format. Give the target fill amount and its unit, preferred shape, opening method and any dimensions that must fit a carton, tray or machine.",
          "Quantity. Give separate pilot and commercial quantities, the number of variants and estimated split by color or artwork.",
          "Decoration. Identify colors, finishes, artwork versions and the approval sample you need before printing.",
          "Outer pack and assembly. State units per pack and whether the quotation should include an insert, tray, carton, packing or fulfilment preparation.",
          "Destination and milestone. Specify the target market, delivery point and whether your date means a first sample, a production-ready pilot or finished goods.",
          "Validation. Ask who supplies filled samples, which tests are included and what constitutes approval before production.",
        ],
      },
      {
        heading: "Compare MOQ, tooling and lead time on the same basis",
        paragraphs: [
          "Ask what the minimum order quantity (MOQ) applies to. A supplier might quote a minimum for the container, each color, each printed design or each filling batch. Specify your variant quantities and ask which minimum controls the order.",
          "Separate recurring unit price from one-time tooling and artwork charges. Ask what tooling the quote covers, who owns it and whether repeat orders carry setup charges. Request the trigger for each lead time, such as signed artwork, an approved filled sample or receipt of production materials.",
        ],
      },
      {
        heading: "Use an approved sample to close the RFQ",
        paragraphs: [
          "Ask for a sample that reflects the production materials, decoration and closure, plus a separate filled pilot if it is needed for compatibility or line checks. Record who signs off each stage and what changes require a new approval. Track the assumptions and excluded costs in one comparison sheet alongside the quoted unit rate.",
        ],
      },
    ],
    next: { href: "/oem-odm", label: "Explore the L COSMETIX development process" },
    sources: [
      { href: "https://www.quadpack.com/solutions/q-line/intro/", label: "Quadpack · Stock packaging, decoration and tooling considerations" },
      { href: "https://www.opac.it/en/single-dose/", label: "OPAC · Single-dose product development and filling formats" },
    ],
  },
];
