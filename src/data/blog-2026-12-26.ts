import type { BlogArticle } from "./blog";

const edition = { publishedAt: "2026-12-26" } as const;

export const bobiiDevelopmentArticles: BlogArticle[] = [
  {
    ...edition,
    slug: "twist-open-cosmetic-capsule-dispensing-test",
    title: "Twist-Open Cosmetic Capsules: How to Test Dispensing",
    description: "Plan a dispensing trial for twist-open cosmetic capsules. Check opening effort, usable dose and residue with your final cream, emulsion or oil.",
    category: "Dispensing and packaging",
    image: { src: "/assets/benefits/formula-compatibility-overview.webp", alt: "Four BOBII BALL capsules dispensing cosmetic formulas with different textures", width: 1920, height: 761 },
    sections: [
      {
        heading: "Start with the amount the customer needs",
        paragraphs: [
          "A twist-open cosmetic capsule goes through three actions: twist, squeeze and apply. Set a target for the amount a customer can dispense in one use, then check it with the intended formula and pack. A capsule’s fill weight and the amount that comes out can differ because some product may remain in the shell or outlet.",
          "For example, a face cream might need to come out as a small, controlled portion. An oil intended for direct application may need an outlet that limits sudden flow when the cap comes off. Agree what a successful application looks like for each product before selecting an opening design.",
        ],
      },
      {
        heading: "Run a trial with filled samples",
        points: [
          "Opening: Ask representative users where they grip the capsule, whether they can twist it open as instructed and whether they spill formula when removing the cap.",
          "Dispensing: Weigh the same sample just before and just after dispensing, with the cap included in both weighings. Use a tared collection surface to distinguish the intended dose from any spill. Record how many squeezes were needed.",
          "Residue: Compare the amount collected with the confirmed initial fill. Inspect the shell and outlet for material left behind, and note whether residue is concentrated in one location.",
          "Variation: Repeat with representative units and under the storage or handling conditions relevant to the project. Record the formula batch and packaging version for every run.",
        ],
      },
      {
        heading: "Use the result to choose what to change",
        paragraphs: [
          "If the dose varies widely, document where variation starts. A slippery grip, inconsistent opening or formula that requires sustained squeezing calls for a different adjustment. Decide whether to change the shape, outlet or formula, then retest the revised combination with the same procedure.",
          "BOBII BALL can be evaluated with creams, emulsions, oils and water-based formulas. Share your target usable dose and the results that matter most to your team so the next sample round can address them.",
        ],
      },
    ],
    next: { href: "/products/bobii-ball-single-dose-container", label: "Explore the BOBII BALL capsule format" },
    sources: [],
  },
  {
    ...edition,
    slug: "single-dose-skincare-regimen-kit-design",
    title: "How to Design a Single-Dose Skincare Regimen Kit",
    description: "Plan a single-dose skincare kit around the customer’s routine. Map capsule count, AM/PM instructions, pack layout and pilot feedback.",
    category: "Beauty product development",
    image: { src: "/assets/about-capsule-collection.webp", alt: "A container holding a collection of coloured BOBII BALL single-dose capsules", width: 1400, height: 1050 },
    sections: [
      {
        heading: "Choose an occasion and a routine",
        paragraphs: [
          "A regimen kit gives customers a sequence to follow. A weekend travel kit can support a familiar routine while away from home. A longer programme can organise products by day or by morning and evening. Define who will use it, where it will be used and which part of the routine the kit is meant to cover.",
          "For a two-day travel kit with one morning and one evening application per day, the brief starts with four capsules. If a routine calls for two products at each application, list both separately. This lets the artwork, tray layout and packing plan use the same count.",
        ],
      },
      {
        heading: "Lay out the sequence before designing artwork",
        points: [
          "Make the first use easy to find. Give each capsule position a day and step when order matters, and show how to resume after a missed use.",
          "Pair colour with a printed label or symbol. Test whether users can identify the right capsule under ordinary lighting and when two colours look similar.",
          "Decide what users will carry away from the outer pack. If they take individual capsules out for travel, check whether the instructions are still easy to find.",
          "Ask for a mock-up in the intended carton or holder. Check that shipping and handling do not disturb the sequence or make units difficult to remove.",
        ],
      },
      {
        heading: "Observe an unassisted first use",
        paragraphs: [
          "Give testers the kit and its intended instructions. Ask them to select the first capsule, open it, use it and identify the next step. Record where they hesitate or pick the wrong capsule. Use those observations to revise the labels or tray before artwork approval.",
          "When briefing L COSMETIX, include the number of applications, formula for each step, target channel and carton requirements. Confirm each formula and filled pack during development.",
        ],
      },
    ],
    next: { href: "/single-dose-technology", label: "Explore BOBII BALL applications and pack formats" },
    sources: [],
  },
  {
    ...edition,
    slug: "single-dose-cosmetic-oem-odm-contract-filling",
    title: "Single-Dose Cosmetics: OEM/ODM or Contract Filling?",
    description: "Compare OEM/ODM, contract filling and technology partnerships for single-dose cosmetics. Decide who owns the formula, tooling, pilot and release.",
    category: "OEM and contract filling",
    image: { src: "/assets/bobii-production.webp", alt: "BOBII BALL cosmetic capsules arranged on production equipment", width: 1124, height: 1404 },
    sections: [
      {
        heading: "Choose the model around what your brand has ready",
        paragraphs: [
          "Start with your formula status and where you plan to fill. Ask each supplier to specify who provides components, prepares the formula, inspects the filled units and approves the finished goods.",
        ],
        table: {
          columns: ["Model", "When to consider it", "What to confirm before the pilot"],
          rows: [
            ["OEM/ODM", "You need a partner to coordinate formulation, packaging and production.", "Which development tasks are included and who approves the formula and pack."],
            ["Contract filling", "You have an existing formula and need a suitable pack and filling process.", "Who supplies the bulk formula and pack, and how the filled package will be validated."],
            ["Equipment and technology partnership", "You plan to fill at your own or an appointed facility.", "Who supplies the equipment and packaging, and what installation and training cover."],
          ],
        },
      },
      {
        heading: "Set responsibilities before the pilot",
        points: [
          "Formula: Identify who supplies the brief or bulk formula, who can approve changes and which formulation version is used for the pilot.",
          "Packaging and tooling: Record who specifies and approves the shell and outlet, who owns tooling where applicable and who signs off on revised components.",
          "Filling and release: Agree what the pilot must demonstrate and who approves the filled samples. Confirm who sets inspection criteria and signs off on production release.",
          "Site and handover: For an equipment partnership, clarify what installation, operator training, maintenance and packaging supply are included in the proposed scope.",
        ],
      },
      {
        heading: "Send a brief the team can use to scope the work",
        paragraphs: [
          "Start with your product type, formula status, desired dose, target market and expected quantities. Include a planned launch window and indicate which activities your team will handle. That gives L COSMETIX a basis for discussing an appropriate BOBII BALL development route, the next sample milestone and the decisions needed before production.",
          "If you have a working formula but have only tested it in another container, establish a separate pilot for the intended single-dose pack. Record the formula and pack versions in the pilot approval so the production team can reproduce the agreed combination.",
        ],
      },
    ],
    bodyInquiry: { afterSection: 0, intent: "Custom development" },
    next: { href: "/oem-odm", label: "Discuss your development and filling scope" },
    sources: [],
  },
];
