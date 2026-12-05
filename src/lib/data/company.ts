/**
 * Verified company information, taken from kntcreations.com
 * (About Us, Contact Us and FAQ pages) during Stage 1 research.
 * Do not add statistics, certifications or testimonials that are not
 * supplied by KNT Creations.
 */

export const company = {
  legalName: "KNT Creations India Pvt. Ltd.",
  shortName: "KNT Creations",
  tagline: "Nature Meets Design",
  foundedYear: 1998,
  formerName: "Fiberol",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kntcreations.com",
  intro:
    "We produce art. Art that breathes life into a space. Art that invokes joy in the onlooker.",
  story:
    "From catering to simple garden designing needs to making custom garden art, KNT Creations has come a long way since its inception in 1998. We strike a balance between traditional Indian designs, international design sensibilities and world-class quality.",
  positioning:
    "KNT Creations India Pvt. Ltd. stands as a leading rock maker and garden art designer in India, with services and solutions available across the country and the world.",
  address: {
    label: "Design Studio & Manufacturing",
    line1: "Sr. No. 83/2/3, Dangat-Patil Nagar",
    line2: "Warje-NDA Road, Shivne",
    city: "Pune",
    pincode: "411023",
    state: "Maharashtra",
    country: "India",
  },
  phones: [
    { label: "Office", display: "+91 20 2529 0262", href: "tel:+912025290262" },
    { label: "Mobile", display: "+91 89757 59339", href: "tel:+918975759339" },
    { label: "Mobile", display: "+91 98220 48017", href: "tel:+919822048017" },
  ],
  emails: [
    { label: "Enquiries", address: "nihar.tumne@kntcreations.com" },
    { label: "Sales", address: "imsales@kntcreations.com" },
  ],
  /** WhatsApp uses the first listed mobile number. Confirm with KNT before launch. */
  whatsappNumber: "918975759339",
  germanyAssociate: {
    name: "Ottmar Bergunde",
    address: "Lindenstrasse 13, D-78647 Trossingen, Germany",
    phone: "+49 171 6709227",
    email: "felsenbau@gmail.com",
    website: "www.beach-palms.com",
  },
  social: [
    { name: "Instagram", href: "https://www.instagram.com/kntcreationsindiapvt/" },
    { name: "Facebook", href: "https://www.facebook.com/KNTCreationsindia/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/knt-creations-india-pvt-ltd-/" },
    { name: "YouTube", href: "https://www.youtube.com/user/kntcreations" },
  ],
  climbingSite: "https://www.kntclimbing.com/",
  mapQuery: "Dangat Patil Nagar, Warje NDA Road, Shivne, Pune 411023",
} as const;

export const timeline = [
  { year: 1998, text: "Our journey began under a different name — Fiberol. Designer planters and pottery laid our foundation." },
  { year: 2000, text: "We went international, securing distribution in the European market." },
  { year: 2001, text: "We entered the USA market and made inroads into climbing wall products, manufacturing and installation." },
  { year: 2007, text: "We moved into a bigger manufacturing facility to keep up with demand." },
  { year: 2011, text: "We entered the Australian market." },
  { year: 2013, text: "Fiberol evolved into KNT Creations India Pvt. Ltd." },
  { year: 2016, text: "We entered the South American market." },
  { year: 2018, text: "We registered the KNT Creations brand name and logo." },
  { year: 2019, text: "We registered the brand name and logo for KNT Climbing." },
] as const;

/** Clients listed on the existing About Us page. */
export const clients = [
  "Lavasa Corporation Ltd.",
  "Aamby Valley City",
  "Magarpatta City",
  "Reliance",
  "Club Mahindra",
  "Mumbai International Airport",
  "Bangalore International Airport",
  "Pune International Airport",
  "Taj Group of Hotels",
  "Novotel Group of Hotels",
  "JW Marriott Hotel",
  "Pride Hotel",
  "Radisson Hotels",
  "Kamat Group, Orchid Hotel",
  "JHM Hotels, USA",
  "IBIS Group of Hotels",
  "Tata Group",
  "Mercedes-Benz",
  "American School of Bombay",
  "Delhi Public School",
  "EsselWorld, Mumbai",
  "National Defence Academy",
  "Pune Municipal Corporation",
  "Reserve Bank of India",
  "Deutsche Bank",
  "Axis Bank",
  "Yes Bank",
  "Bank of Maharashtra",
  "Lodha Group",
  "Kalpataru Builders",
  "Raheja Builders, Mumbai",
  "Akruti City",
  "India Bulls Group",
  "Mayfair Housing",
  "Paranjape Schemes Construction",
  "Kolte Patil",
  "Godrej Properties",
  "K Raheja Corp",
  "Brigade Group",
  "Timezone",
  "Imagica",
  "Mahindra Lifespaces",
] as const;

/** Commercial terms published on every category page of the existing site. */
export const commercialTerms = [
  "GST @ 18% extra.",
  "Transport charges at actuals.",
  "Custom colours available — any non-standard colour incurs an extra 10%.",
  "Each piece is packed with corrugated sheet and stretch-wrap film.",
] as const;

/** Genuine FAQ from kntcreations.com/faq (lightly edited for grammar). */
export const faqs = [
  { q: "What are KNT Creations products made of?", a: "KNT Creations products are made of high-quality Fibre Reinforced Plastics (FRP)." },
  { q: "How strong are they?", a: "Strong enough to handle normal everyday use. Products are tested for walkovers of up to 100 kg, sometimes more." },
  { q: "What is the life span of KNT Creations products?", a: "The FRP used in this application will easily last 10 years or more." },
  { q: "Will they crack or freeze?", a: "Products are designed with the correct balance of flexibility and rigidity to handle all climates, and carry a 10-year warranty." },
  { q: "Why do KNT rocks and waterfalls look so real?", a: "We use real rock to mould our models. Our moulding process duplicates every nick, crack and crevice of the real specimen, giving a three-dimensional, colour-variegated look. Our newly developed mineral rock process makes it look even more natural." },
  { q: "How are they painted?", a: "They are stained, not painted — the stain is absorbed into the skin of the product. Paint is used only for touch-ups." },
  { q: "Will they fade?", a: "KNT Creations products are finished with a UV-resistant stain." },
  { q: "Can they be punctured?", a: "Yes, but not easily. If a sharp object penetrates the product, it can be repaired easily with the KNT Creations patch kit." },
  { q: "How much do they weigh?", a: "KNT rock products vary by model, weighing anywhere from 10 to 25 kg — light enough for one person to lift and reposition." },
  { q: "Can they be used in water?", a: "Yes. The FRP is not biodegradable, will not deteriorate, and is safe for fish and plants." },
  { q: "Will they blow away?", a: "When mulch, soil or rock is placed around the edge at least 1\" deep, wind cannot lift the rock. In high-wind areas we suggest setting the product about 2\" deeper and fixing pieces with stainless-steel screws." },
  { q: "Are they fire resistant?", a: "Products can be made with fire-retardant resin systems for considerable fire resistance, but they are not fully fireproof. Standard products are not fire resistant." },
  { q: "Are custom sizes available?", a: "Many products are available as standard designs suitable for indoor or outdoor use, and any product can be made to a custom size and shape." },
  { q: "Which colours are available?", a: "Standard colours are granite, sandstone, beige, rust, yellow sandstone and moss. Custom colours are available for large order quantities." },
  { q: "Where can they be used?", a: "Theme parks, water parks, mini-golf courses, exhibitions, climbing-wall companies, studios, film sets, pool companies, offices, hotels, indoor halls, clinics, residential buildings and terrace gardens. Artificial rocks also hide wells, septic and sewer clean-outs, utility boxes and motors." },
] as const;
