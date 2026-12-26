/**
 * Fictional training content for Ergodic Perfumes.
 * Product names and product attributes below are illustrative examples only.
 * Replace them with verified store information before production use.
 */
import type { RawResource } from "./types";

export const SAMPLE_RESOURCES: RawResource[] = [
  {
    slug: "home", url: "/", title: "Ergodic Perfumes | Designer-Inspired Fragrances", pageType: "home",
    body: [
      "# Ergodic Perfumes",
      "",
      "Ergodic Perfumes is a fragrance retailer featuring a curated selection of high-quality, designer-inspired perfumes.",
      "Explore fragrance styles for everyday wear, work, evenings and special occasions. The collection includes fresh, citrus, floral, woody, spicy, amber and gourmand scent profiles.",
      "Use the fragrance guide to understand scent notes and perfume concentration. Review each product page for its specific fragrance profile, available size and other confirmed details.",
      "Product-specific claims should always be checked against the information shown on the individual product page."
    ].join("\n")
  },
  {
    slug: "about", url: "/about", title: "About Ergodic Perfumes", pageType: "about",
    body: [
      "# About Ergodic Perfumes",
      "Ergodic Perfumes is a fragrance brand concept built around personal expression and fragrance discovery.",
      "The collection brings together designer-inspired scent profiles, including fresh, floral, woody, spicy, citrus and warm amber styles.",
      "A fragrance can be chosen according to its scent character, concentration, intended occasion and personal preference.",
      "This demonstration profile makes no claims about manufacturing location, ingredient sourcing, certifications, cruelty-free status or fragrance performance. Such details must be published only when verified."
    ].join("\n\n")
  },
  {
    slug: "perfumes-for-men", url: "/collections/men", title: "Perfumes for Men | Ergodic Perfumes", pageType: "collection",
    body: [
      "# Perfumes for Men",
      "Explore men's fragrance styles across different scent families.",
      "Fresh and aquatic: clean, airy and refreshing fragrance profiles.",
      "Citrus: bright profiles that may feature bergamot, lemon, grapefruit or orange notes.",
      "Woody: fragrances built around woods such as cedarwood, sandalwood or vetiver.",
      "Spicy and amber: warmer profiles featuring aromatic spices, amber-like accords and resins.",
      "Choose a fragrance based on its published notes, concentration and intended use. Individual product pages provide the definitive details for each perfume."
    ].join("\n\n")
  },
  {
    slug: "perfumes-for-women", url: "/collections/women", title: "Perfumes for Women | Ergodic Perfumes", pageType: "collection",
    body: [
      "# Perfumes for Women",
      "Explore fragrance styles across floral, fruity, fresh, gourmand and warm scent families.",
      "Floral: profiles that may feature rose, jasmine or orange blossom.",
      "Fruity: bright profiles built around fruit-inspired accords.",
      "Gourmand: sweet profiles that may feature vanilla, caramel or tonka-like notes.",
      "Fresh: light profiles that may include citrus, green or aquatic accords.",
      "Warm: rich profiles featuring amber, musk, woods or spices.",
      "Fragrance preferences are personal. Review the notes and concentration on each product page before choosing."
    ].join("\n\n")
  },
  {
    slug: "product-amber-wood", url: "/products/amber-wood", title: "Amber Wood Eau de Parfum | Ergodic Perfumes", pageType: "product",
    product: {
      fragranceFamily: "Woody amber",
      topNotes: ["Bergamot"],
      heartNotes: ["Spices"],
      baseNotes: ["Amber", "Woods"],
      concentration: "Eau de Parfum (EDP)",
      gender: "Unisex",
      size: "50 ml",
      occasions: ["Evening wear", "Special occasions"]
    },
    body: [
      "# Amber Wood Eau de Parfum",
      "Amber Wood is an illustrative unisex woody-amber fragrance concept.",
      "Fragrance family: Woody amber.",
      "Top note: Bergamot.",
      "Heart note: Spices.",
      "Base notes: Amber and woods.",
      "Concentration: Eau de Parfum (EDP).",
      "Example size: 50 ml.",
      "Suggested occasions: Evening wear and special occasions.",
      "These details are fictional sample data for demonstrating structured product information. They are not a claim about a real product or available inventory."
    ].join("\n\n")
  },
  {
    slug: "product-citrus-bloom", url: "/products/citrus-bloom", title: "Citrus Bloom Eau de Parfum | Ergodic Perfumes", pageType: "product",
    product: {
      fragranceFamily: "Citrus floral",
      topNotes: ["Bergamot", "Mandarin"],
      heartNotes: ["Jasmine", "Orange blossom"],
      baseNotes: ["Musk"],
      concentration: "Eau de Parfum (EDP)",
      gender: "Unisex",
      size: "50 ml",
      occasions: ["Daytime wear", "Everyday wear"]
    },
    body: [
      "# Citrus Bloom Eau de Parfum",
      "Citrus Bloom is an illustrative citrus-floral fragrance concept.",
      "Fragrance family: Citrus floral.",
      "Top notes: Bergamot and mandarin.",
      "Heart notes: Jasmine and orange blossom.",
      "Base note: Musk.",
      "Concentration: Eau de Parfum (EDP).",
      "Example size: 50 ml.",
      "Suggested occasions: Daytime and everyday wear.",
      "These details are fictional sample data for demonstrating structured product information. They are not a claim about a real product or available inventory."
    ].join("\n\n")
  },
  {
    slug: "fragrance-guide", url: "/fragrance-guide", title: "Perfume Guide: Fragrance Notes and Concentrations", pageType: "guide",
    body: [
      "# Perfume Guide: Fragrance Notes and Concentrations",
      "## What are fragrance notes?",
      "Fragrance notes describe scent impressions perceived as a perfume develops.",
      "Top notes: the opening impression after application. Citrus and fresh aromatic notes are common examples.",
      "Heart notes: the central character that develops after the opening. Floral, fruity and spicy notes may appear here.",
      "Base notes: deeper notes that form the foundation of a fragrance. Woods, musk, vanilla and amber accords are common examples.",
      "## What do perfume concentrations mean?",
      "Eau de Cologne (EDC), Eau de Toilette (EDT), Eau de Parfum (EDP), and Parfum or Extrait de Parfum are concentration categories.",
      "Concentration alone does not guarantee a specific number of hours of longevity. Actual performance varies by formulation, skin, environment and application.",
      "## How should perfume be applied?",
      "Follow the product instructions. Common application areas include the neck and wrists. Avoid rubbing the skin after application.",
      "## How should perfume be stored?",
      "Keep fragrance away from direct sunlight, excessive heat and humidity. Follow the storage instructions supplied with the product."
    ].join("\n\n")
  },
  {
    slug: "faq", url: "/faq", title: "Perfume FAQs | Ergodic Perfumes", pageType: "faq",
    faqs: [
      { question: "How long does perfume last?", answer: "Fragrance longevity varies by formulation, concentration, skin chemistry, environment and application. Check the individual product information for substantiated performance details." },
      { question: "What is the difference between EDT and EDP?", answer: "Eau de Toilette and Eau de Parfum are fragrance concentration categories. Eau de Parfum generally has a higher fragrance concentration than Eau de Toilette, but performance varies by formulation." },
      { question: "Where should I apply perfume?", answer: "Follow the product instructions. Common application areas include the neck and wrists. Avoid rubbing the skin after applying." },
      { question: "How should I store perfume?", answer: "Store perfume away from direct sunlight, excessive heat and humidity, and follow the storage instructions supplied with the product." },
      { question: "Can I wear perfume every day?", answer: "Yes. Choose a fragrance profile and application amount that suit your personal preference and the setting." }
    ],
    body: [
      "# Frequently Asked Questions",
      "## How long does perfume last?",
      "Fragrance longevity varies by formulation, concentration, skin chemistry, environment and application. Check the individual product information for substantiated performance details.",
      "## What is the difference between EDT and EDP?",
      "Eau de Toilette and Eau de Parfum are fragrance concentration categories. Eau de Parfum generally has a higher fragrance concentration than Eau de Toilette, but performance varies by formulation.",
      "## Where should I apply perfume?",
      "Follow the product instructions. Common application areas include the neck and wrists. Avoid rubbing the skin after applying.",
      "## How should I store perfume?",
      "Store perfume away from direct sunlight, excessive heat and humidity, and follow the storage instructions supplied with the product.",
      "## Can I wear perfume every day?",
      "Yes. Choose a fragrance profile and application amount that suit your personal preference and the setting."
    ].join("\n\n")
  },
  {
    slug: "shipping-returns", url: "/shipping-returns", title: "Shipping and Returns | Ergodic Perfumes", pageType: "policy",
    body: [
      "# Shipping and Returns",
      "This is a demonstration policy page. It does not define an actual shipping or returns commitment.",
      "A live store policy must specify shipping destinations, order processing times, delivery estimates, shipping charges, return eligibility, return request windows, damaged-order procedures, cancellation terms, refunds and exchanges.",
      "Customers should rely on the final policy published by the operating store."
    ].join("\n\n")
  },
  {
    slug: "contact", url: "/contact", title: "Contact Ergodic Perfumes", pageType: "contact",
    body: [
      "# Contact Ergodic Perfumes",
      "For product questions, fragrance guidance, order enquiries, shipping or returns, contact the customer support team using the contact details published on the operating store.",
      "No real email address, telephone number, business address or opening hours are supplied in this demonstration. Do not treat placeholder contact details as real."
    ].join("\n\n")
  }
];
