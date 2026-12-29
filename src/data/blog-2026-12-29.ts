import type { BlogArticle } from "./blog";

const edition = { publishedAt: "2026-12-29", locales: ["en", "zh", "zh-hant"] } as const;

export const launchAndDesignArticles: BlogArticle[] = [
  {
    ...edition,
    slug: "single-dose-skincare-packaging-serum-launch-formats",
    title: "Single-Dose Skincare Packaging: 3 Ways to Launch One Serum",
    description: "Compare one-dose samples, three-dose discovery packs and seven-dose retail sets. Calculate pack counts and plan a first run for the same serum.",
    category: "Skincare launch planning",
    image: { src: "/assets/blog/bobii-ball-serum-carton-and-tray.webp", width: 1440, height: 1018, alt: "White and yellow BOBII BALL cartons with a slide-out tray of round capsules" },
    imageCaption: "BOBII BALL carton and slide-out tray packaging example.",
    sections: [
      {
        heading: "Give each pack a job before you set the count",
        paragraphs: [
          "One serum can support three different offers. A single-dose sample can introduce the texture and application. A three-dose pack can help a customer decide whether the product fits their routine. A seven-dose set can be sold as a week of use when the directions call for one application a day.",
          "Start with the intended application, such as the full face or face and neck, and the amount people need for it. Check the usable dose with your serum and the intended capsule. Use the same dose target in all three packs so the pack count reflects how long the offer lasts. If the routine calls for two applications a day, label a seven-dose set as seven applications.",
        ],
      },
      {
        heading: "Compare three offers using the same serum",
        table: {
          columns: ["Offer","Where it fits","What to make clear"],
          rows: [
            ["1-dose sample","E-commerce insert or counter giveaway","One application, preparation and where to find the full product."],
            ["3-dose discovery pack","Paid trial, gift with purchase or discovery bundle","Three applications, when to use them and which full-size SKU to choose."],
            ["7-dose retail set","A standalone starter kit or travel offer","Seven applications, the intended frequency and how to replenish."],
          ],
        },
        figures: [
          {"src":"/assets/blog/bobii-ball-detachable-capsule-strips.webp","width":860,"height":608,"alt":"Multicolored round capsules on detachable strips beside two loose capsules","caption":"Detachable strips for organizing round capsules in groups."},
          {"src":"/assets/blog/bobii-ball-daily-capsule-layout.webp","width":860,"height":608,"alt":"L COSMETIX display card with seven labeled groups of multicolored round capsules","caption":"A day-by-day layout with multiple capsules per day."},
          {"src":"/assets/blog/bobii-ball-seven-capsule-hang-card.webp","width":860,"height":645,"alt":"Seven round capsules arranged in a row on a white hang card","caption":"Seven capsules arranged side by side on a hang card."},
        ],
      },
      {
        heading: "Work from usable capsules to finished packs",
        paragraphs: [
          "Suppose 6,000 filled capsules are available for packing after approval and internal sample allocation. That yields 6,000 single-dose samples, 2,000 three-dose packs or 857 seven-dose packs with one capsule left over, before any packing allowance.",
          "You can also split the batch. For example, 1,200 free samples, 600 three-dose packs and 400 seven-dose sets use 5,800 capsules. The remaining 200 can be allocated before the order is confirmed. Ask your supplier for component quantities by format, including cards, trays and cartons, alongside the capsule count.",
        ],
      },
      {
        heading: "Use the first run to decide what to reorder",
        paragraphs: [
          "Give each format a simple success measure before launch. For an insert, track how many recipients return to the product page or buy the full-size SKU using a channel-specific link or code. For a paid discovery pack, watch how many buyers order the full product. For a seven-dose set, track sales and reorders in its own channel.",
          "A packing brief is ready to discuss when it states the serum texture, target dose, number of applications in each offer, sales channel and expected pack quantities. Ask for a filled sample and an assembled outer pack so your team can confirm both the dispensing experience and the layout before approving artwork.",
        ],
      },
    ],
    bodyInquiry: {
      afterSection: 1,
      intent: "Custom development",
      copy: {
        note: "Tell us your channel, target dose and how many one-, three- or seven-dose packs you plan to launch. We can discuss an appropriate pack layout and the sample you need to evaluate it.",
        label: "Plan my serum launch packs",
      },
    },
    next: { href: "/single-dose-technology#secondary-packaging", label: "Explore BOBII BALL outer packaging" },
    sources: [],
  },
  {
    ...edition,
    slug: "custom-single-dose-cosmetic-capsules-brand-colors-shapes",
    title: "Custom Single-Dose Cosmetic Capsules: From Brand Colors to Custom Shapes",
    description: "Design a branded capsule range with color, finish, artwork or a custom silhouette. Learn what to prepare before requesting a color or shape sample.",
    category: "Custom capsule design",
    image: { src: "/assets/blog/bobii-ball-five-color-blister-strips.webp", width: 1600, height: 797, alt: "Five colored blister strips holding round twist-off capsules" },
    imageCaption: "The same capsule shape in five colors, with coordinating artwork on each blister strip.",
    sections: [
      {
        heading: "Decide what makes the range recognisable",
        paragraphs: [
          "Start with one feature that customers can recognise across the range: a shared silhouette, a brand colour or a repeated detail on the pack. Then give each formula an identifier the user can see after removing the capsule from its carton or tray. Printed step names, numbered positions or a colour key can help when shades look similar.",
          "For example, a gel serum, a milky serum and an oil serum could share one capsule shape while using separate accent colours and clear names on the tray. Define the relationship between the capsule and outer packaging before you approve individual colours.",
        ],
      },
      {
        heading: "Choose how much to customise",
        table: {
          columns: ["Design choice","What the buyer can compare","What to check on a sample"],
          rows: [
            ["Shared shape, different colours","A coordinated palette and distinct formula identifiers.","Compare physical colour samples together and test whether the user can pick the right formula under normal lighting."],
            ["Shared shape, different finishes and artwork","Opaque, translucent or pearlescent effects as design directions.","Check the look with the actual filled formula, print legibility and how the capsules appear in the finished carton."],
            ["Custom silhouette","A profile developed around the brand, routine or pack layout.","Check grip, opening, usable dose, compatibility with the tray and the requirements for forming, filling and sealing."],
          ],
        },
      },
      {
        heading: "Separate appearance approval from filled-pack approval",
        paragraphs: [
          "A colour reference or concept image is useful for agreeing on a direction. Compare physical samples against the chosen colour reference, then assess the appearance with the intended formula inside. The same shell can look different when filled with a clear oil or a milky emulsion.",
          "For a new shape, include how the customer will grip, twist and squeeze the capsule in the design brief. Confirm the target usable dose and test it in the proposed geometry. Review how the new profile fits the inner tray and ask which production and tooling checks apply before agreeing to a pilot.",
        ],
      },
      {
        heading: "Send a design brief that can be sampled",
        points: [
          "Share your brand colour reference, product category and any artwork you can share, along with your target market and expected pack quantities.",
          "Describe the target dose and formula texture. Tell the supplier whether the formula is ready or still in development.",
          "Name the features that matter most for launch and which can stay with the existing shape. Decide what you want the first sample to answer.",
          "Agree what the approved reference should include: capsule shape, physical colour and finish, outer-pack position and the intended opening and dispensing experience.",
        ],
      },
    ],
    bodyInquiry: {
      afterSection: 1,
      intent: "Custom development",
      copy: {
        note: "Share your brand colours, product category and target dose. We can discuss a sample brief for the capsule appearance, shape and dispensing needs.",
        label: "Share brand colours for a custom sample",
      },
    },
    next: { href: "/products/bobii-ball-single-dose-container", label: "See BOBII BALL capsule and design options" },
    sources: [],
  },
];
