// Content: supplied bilingual website plan (2026-11-20), sections A2, C and F;
// BOBII BALL Chinese presentation (2026-11-11), pp. 8, 11 and 15.
// Facility ownership follows the website plan; photographs do not establish ownership or certification.
export const oemCollaboration = [
  {
    name: "OEM",
    title: "Bring your formula.",
    description: "Start with your existing formulation or product specification. We align packaging, sample work and the manufacturing route with your technical and commercial requirements.",
    scope: ["Formula & process review", "Packaging integration", "Production coordination"],
  },
  {
    name: "ODM",
    title: "Build a new product.",
    description: "Start with a brand brief or product concept. We connect product strategy, formulation development, BOBII BALL integration and sampling to shape a distinctive product for your brand.",
    scope: ["Concept development", "Formulation & packaging", "Prototypes & samples"],
  },
] as const;

export const oemCapabilityRoles = [
  { location: "Guangzhou", title: "In-house R&D & manufacturing", description: "Directly operated capabilities connect formulation research, product engineering and production development." },
  { location: "Nanjing & Singapore", title: "Independent manufacturing partners", description: "A partner network supports manufacturing routes selected for the product and project scope." },
  { location: "Singapore", title: "Global business operations", description: "International customer communication, project management and cross-border commercial coordination." },
  {
    location: "South Korea",
    title: "Beauty Industry & Manufacturing Network",
    description: "Industry connections in South Korea help brands explore formulation, packaging and manufacturing options for their projects.",
  },
] as const;

// User-supplied certification marks and captions. These describe the displayed
// references only; they do not establish a certificate issuer, number or scope.
export const oemCertificates = [
  {
    title: "GMP ISO22716",
    subtitle: "International Good Manufacturing Practice Certification",
    image: { src: "/assets/certificates/gmp.png", alt: "GMP Good Manufacturing Practice Certified mark" },
  },
  {
    title: "FDA GMPC",
    subtitle: "Good Manufacturing Practice Certification",
    image: { src: "/assets/certificates/fda.png", alt: "FDA GMPC Registered mark" },
  },
  {
    title: "Halal Certificate",
    subtitle: "Halal Certification",
    image: { src: "/assets/certificates/halal.png", alt: "Halal Certificate mark" },
  },
] as const;

export const oemQualityChecks = [
  {
    title: "Formula & packaging",
    description: "Review the formula, fill amount and proposed single-dose container together. Agree which compatibility, stability and performance checks are relevant to the product and its target market.",
  },
  {
    title: "Prototype & sample review",
    description: "Review appearance, fill consistency, opening and dispensing on the agreed samples. Record the changes needed before approving a reference sample.",
  },
  {
    title: "Packaging & label review",
    description: "Confirm the packaging components, artwork version and placement of required information for the target market. Agree who reviews and approves the final files.",
  },
  {
    title: "Production readiness",
    description: "Confirm the manufacturing partner or facility, the proposed filling and packing steps, and the checks needed during production. Agree how the team will record and resolve any issues.",
  },
  {
    title: "Specifications & handover",
    description: "Record the approved sample, materials, specifications and acceptance criteria. Confirm who signs off on production, what records are needed and what accompanies the delivery.",
  },
] as const;

export const oemNetworkCards = [
  {
    location: "Guangzhou, China",
    role: "In-house R&D & manufacturing",
    image: { key: "guangzhou-workshop-fill", alt: "Technicians in blue workwear beside stainless steel equipment in a production workshop" },
  },
  {
    location: "Nanjing, China",
    role: "Manufacturing partner",
    image: { key: "nanjing", alt: "Two technicians at the controls of a production machine" },
  },
  {
    location: "South Korea",
    role: "Beauty Industry & Manufacturing Network",
    image: { key: "south-korea", alt: "Two laboratory technicians working with benchtop equipment" },
  },
  {
    location: "Singapore",
    role: "Manufacturing partner",
    image: { key: "singapore", alt: "Technicians beside stainless steel production tanks in the Singapore facility" },
  },
] as const;

// Standard explanation: https://www.iso.org/standard/36437.html
// User-supplied graphic; no certificate number, issuer or facility scope was provided.
export const oemGmp = {
  title: "ISO 22716",
  subtitle: "Cosmetic Good Manufacturing Practices",
  description: "ISO 22716 sets out Good Manufacturing Practices (GMP) for cosmetics, with guidance on manufacturing, quality control, storage and shipment.",
  explanation: "The guidelines focus on product quality throughout the manufacturing workflow, providing a common reference for quality planning and process coordination.",
  topics: ["Production processes", "Quality controls", "Storage & shipment"],
  image: { src: "/assets/iso-22716.webp", width: 640, height: 618, alt: "ISO 22716 cosmetic GMP graphic supplied by L COSMETIX" },
} as const;

export const oemMedia = {
  factory: {
    src: "/assets/oem-rely-manufacturing-base-960.webp",
    srcSet: "/assets/oem-rely-manufacturing-base-480.webp 480w, /assets/oem-rely-manufacturing-base-960.webp 960w",
    width: 960,
    height: 1342,
    alt: "Exterior of the BOBII BALL manufacturing base with RELY signage",
    caption: "RELY · BOBII BALL manufacturing base",
  },
} as const;
