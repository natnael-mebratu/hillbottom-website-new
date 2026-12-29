/* Content. Every string here is carried over verbatim from
   hillbottomproperties.com, the in-progress build, or the client brief.
   Nothing in this file is newly written marketing copy.
   Items flagged `hold:true` are placeholders the client must replace. */

import { PROJECTS_LIVE, MARKETING_POSTS, TEAM_MEMBERS, TESTIMONIALS_LIVE, JOBS, PRICING_LIVE, PRICE_CALC_PROMO, HERO_VIDEO_URL, BLOG_POSTS_LIVE, VIRTUAL_TOUR, GOOGLE_ANALYTICS_ID, SEARCH_CONSOLE_VERIFICATION, PROMO_BAR } from "./generated-content.mjs";

export { MARKETING_POSTS, TEAM_MEMBERS, JOBS, PRICE_CALC_PROMO, HERO_VIDEO_URL, VIRTUAL_TOUR, GOOGLE_ANALYTICS_ID, SEARCH_CONSOLE_VERIFICATION, PROMO_BAR };

// news.html's posts, admin-managed (Blog section) — see BLOG_POSTS_LIVE's
// own note in fetchData.mjs. blog.json is the pre-admin-panel snapshot;
// its posts were migrated into the database as real rows, not merged
// here, so they stay editable/deletable through admin like anything else.
export const POSTS = BLOG_POSTS_LIVE;

// Operational fields (progress %, current stage, next milestone) come from
// the admin-managed database; editorial copy (taglines, CTAs, hero images)
// stays hand-authored below and is never overwritten. A project with no
// matching DB row (e.g. "the-switch", concept-phase) just keeps its static
// values untouched.
const liveProjectBySlug = Object.fromEntries(PROJECTS_LIVE.map((p) => [p.slug, p]));
const mergeLiveProject = (key) => liveProjectBySlug[key] ?? null;

export const CO = {
  name: "Hill Bottom Properties",
  line: "Luxury Homes and Vibrant Communities in the Heart of Addis Ababa.",
  email: "info@hillbottomproperties.com",
  tel: "+251 116 390 420",
  telHref: "tel:+251116390420",
  short: "9508",
  shortHref: "tel:9508",
  wa: "+251 99 270 7070",
  waHref: "https://wa.me/251992707070",
  hours: "Mon–Sat · 9:00 AM to 6:00 PM EAT",
  /* `footer` flags which entries appear in the footer's "Our Offices"
     column (see ui.mjs footer()) and the exact role label shown there —
     only the real sales office and the head office belong in that column.
     Project/construction sites (e.g. Urban Kaza, a site under construction,
     not a place to transact) are kept here for the per-project "View
     Location" map links on the home page and for JSON-LD, but are left out
     of the footer by omitting `footer`.
     Wollo Sefer is the same real place as SALES_OFFICE above (confirmed
     by matching Google Place ID) — client-supplied precise address and
     map link, not a placeholder. */
  offices: [
    { name: "Hill Bottom Properties Sales Office", role: "Sales Office", footer: true, lines: ["Hill Bottom Properties Sales Office", "Wollo Sefer, in front of Garad Building", "next to Safaricom/Ethio Telecom (ground floor)", "Addis Ababa, Ethiopia"], map: "https://maps.app.goo.gl/mp1fdXKkJUYFHSFW8" },
    { name: "Hill Bottom Village", role: "Head Office", footer: true, lines: ["Hill Bottom Properties Head Office", "Ayat Square, Addis Ababa", "Ethiopia"], map: "https://www.google.com/maps/search/?api=1&query=Ayat+Square+Addis+Ababa" },
    { name: "Urban Kaza", role: "Project Site, Kazanchis", lines: ["Urban Kaza Construction Site", "Kazanchis, Diplomatic Corridor", "Addis Ababa, Ethiopia"], map: "https://www.google.com/maps/search/?api=1&query=Kazanchis+Addis+Ababa" },
  ],
  /* Verified against the live site's own footer links. */
  social: [
    { name: "LinkedIn", href: "https://www.linkedin.com/company/hillbottomproperties/", icon: "linkedin" },
    { name: "Instagram", href: "https://www.instagram.com/hillbottomproperties", icon: "instagram" },
    { name: "Facebook", href: "https://www.facebook.com/hillbottomproperties", icon: "facebook" },
  ],
  copyright: "Hill Bottom Properties 2026 © All rights reserved",
};

/* The real sales office pinned on the Contact and Home page Google Maps
   embeds — Hill Bottom Properties' Bole Sales Office, per the client's own
   Google Maps share link (place id 0x164b850045f2696f:0x57d7ad9c91d22b39). */
export const SALES_OFFICE = {
  name: "Hill Bottom Properties, Wollo Sefer Sales Office",
  role: "Sales Office, Wollo Sefer",
  address: "Wollo Sefer, in front of Garad Building, next to Safaricom/Ethio Telecom building (ground floor), Addis Ababa, Ethiopia",
  lat: 8.993422306143458,
  lng: 38.775078281467486,
  // The verified Google Business Profile listing for this office ("Hill
  // Bottom Properties — Bole Sales Office" — same physical place, matching
  // Place ID confirmed against the Wollo Sefer address). Lets "Open in
  // Google Maps" open the real business listing (name, reviews, hours)
  // instead of a bare coordinate pin.
  placeId: "ChIJb2nyRQCFSxYROSvSkZyt11c",
  // The exact name Google's listing is registered under — used as the
  // keyless map embed's search text (not `name` above, which is our own
  // display copy) so Google actually resolves it to the real place instead
  // of just dropping a pin at a text match that happens not to exist.
  mapQuery: "Hill Bottom Properties - Bole Sales Office, Airport Road, Addis Ababa",
};

export const NAV = [
  { href: "projects.html", label: "Projects", note: "04", sub: [
    { href: "projects.html#hillbottom-village", label: "Hill Bottom Village" },
    { href: "projects.html#urban-kaza", label: "Urban Kaza" },
    { href: "projects.html#recreation-center", label: "Recreation Center" },
  ] },
  { href: "construction.html", label: "Progress", note: "", sub: [
    { href: "construction.html#urban-kaza", label: "Urban Kaza" },
    { href: "construction.html#hillbottom-village", label: "Hill Bottom Village" },
    { href: "construction.html#recreation-center", label: "Recreation Center" },
  ] },
  { href: "about.html", label: "About", note: "" },
  { href: "team.html", label: "Team", note: "" },
  { href: "buying-from-abroad.html", label: "For Diaspora", note: "" },
];

/* "Explore" dropdown in the primary nav — secondary pages, named for what
   they actually are rather than a meaningless "More". Contact isn't here
   or in NAV: the Check Availability button in the header does that job,
   so a separate Contact nav link would just be a second path to the same
   page. */
export const NAV_SECONDARY = [
  { href: "vr-tours.html", label: "Virtual Tours" },
  { href: "price-calculator.html", label: "Price Calculator" },
  { href: "careers.html", label: "Careers" },
  { href: "marketing.html", label: "Campaign Feed" },
  { href: "sister-companies.html", label: "Sister Companies" },
  { href: "news.html", label: "Insights" },
];

/* ---- projects ---------------------------------------------------------
   status carries the real delivery state; `pct` drives the progress gauge
   and is derived from the stated phase, not invented precision.        */
export const PROJECTS = [
  {
    key: "hillbottom-village",
    href: "projects/hillbottom-village.html",
    name: "Hill Bottom Village",
    where: "Ayat Square, Addis Ababa",
    line: "Modern luxury with a touch of Ethiopian heritage.",
    blurb: "Three phases at Ayat Square. Block A is complete and fully occupied. Block B delivers December 2026. Phase 3, the Commercial &amp; Recreation Center, opens January 2028.",
    status: "Block A Complete",
    stage: "Completed",
    pct: 62,
    img: "block-c-10",
    alt: "Hill Bottom Village and its landscaped Block C community plaza",
    cta: "View Development",
  },
  {
    key: "urban-kaza",
    href: "projects/urban-kaza.html",
    name: "Urban Kaza",
    where: "Kazanchis, near Addis Sport Park",
    line: "Where sophistication meets community.",
    blurb: "98 exclusive residential apartments in Kazanchis, Addis Ababa's diplomatic corridor. Where African heritage meets cosmopolitan precision.",
    status: "In Progress",
    stage: "Newly Launched",
    pct: 44,
    img: "urban-kaza-ext-v2",
    alt: "Urban Kaza exterior, Kazanchis",
    cta: "Explore Urban Kaza",
    price: "140,000 ETB / sqm",
    units: "98",
  },
  {
    key: "recreation-center",
    href: "projects/recreation-center.html",
    name: "Hill Bottom Commercial + Recreation",
    where: "Ayat, Addis Ababa (Phase 3)",
    line: "Where the community gathers.",
    blurb: "A world-class commercial and recreation center: hair salon, steam sauna, Morocco bath, swimming pool, restaurant (club house), bakery, event space, children's playground and more.",
    status: "Coming Jan 2028",
    stage: "Under Construction",
    pct: 18,
    img: "block-c-01",
    alt: "Hill Bottom Commercial and Recreation Center evening exterior",
    cta: "View Project",
  },
  {
    key: "the-switch",
    name: "The Switch Addis Ababa",
    where: "Addis Ababa",
    line: "Concept phase.",
    status: "Concept phase",
    stage: "Concept",
    pct: 6,
    concept: true,
  },
].map((p) => {
  const live = mergeLiveProject(p.key);
  return live?.completionPercent != null ? { ...p, pct: live.completionPercent } : p;
});

/* Hero dimension line: the whole portfolio as one measured span. */
export const PORTFOLIO_LINE = [
  { k: "Ayat · Block A", v: "Complete", n: "Delivered and fully occupied", href: "projects/hillbottom-village.html" },
  { k: "Ayat · Block B", v: "December 2026", n: "In construction", href: "projects/hillbottom-village.html" },
  { k: "Kazanchis", v: "Urban Kaza", n: "98 residences · in progress", href: "projects/urban-kaza.html" },
  { k: "Ayat · Phase 3", v: "January 2028", n: "Commercial + Recreation", href: "projects/recreation-center.html" },
];

/* ---- brief-supplied pillars, verbatim --------------------------------- */
export const PILLARS = [
  { n: "01", t: "Quality", d: "Built with attention to detail and lasting value." },
  { n: "02", t: "Modern Design: Ethiopolitan", d: "Contemporary architecture designed for modern lifestyles." },
  { n: "03", t: "Prime Locations", d: "Strategically located properties in Addis Ababa." },
  { n: "04", t: "Customer Commitment", d: "From purchase to delivery, we put our customers first." },
  { n: "05", t: "Investment Value", d: "Properties designed for both living and long-term value." },
];

export const WELCOME = {
  title: "We successfully delivered our Ayat project.",
  body: "Now, discover our newest premium residence in Kazanchis, Urban Kaza.",
  yes: "Discover Urban Kaza",
  no: "Not now",
  yesHref: "projects/urban-kaza.html",
};

// "What Our Residents Say" marquee (home page) — admin-managed DB content,
// see fetchData.mjs/TESTIMONIALS_LIVE. No merge needed — rendered as-is;
// home.mjs skips the section entirely when this is empty.
export const TESTIMONIALS = TESTIMONIALS_LIVE;

/* ---- Urban Kaza ------------------------------------------------------- */
export const KAZA_FLOORS = [
  { f: "Underground", t: "Underground Parking", img: "kaza-building" },
  { f: "Ground Floor", t: "Lobby, Café & Concierge", img: "kaza-cafe-01" },
  { f: "1st Floor", t: "Above-Ground Parking", img: "kaza-building" },
  { f: "2F – 15F", t: "Residential Apartments", img: "kaza-apt-01-v2" },
  { f: "Rooftop", t: "Gym, Bar & Restaurant", img: "kaza-rooftop" },
];

/* Unit schedule exactly as published on the existing Urban Kaza page. */
export const KAZA_UNIT_COLS = ["Unit", "Type", "Net Area", "Common Area", "Parking", "Total Area"];
// Total Area is the authoritative figure from the Dec 2026 price list
// (matches UK_PRICE_LIST's area per unit). Net/Common/Parking below are
// the last-known breakdown and no longer sum to the new Total — nobody
// has supplied an updated breakdown yet, so don't invent one; the three
// columns stay as reference, the Total column is the one that must be
// accurate.
export const KAZA_UNITS = [
  ["UK-01", "2 Bedroom", "105 m²", "18 m²", "12.5 m²", "144.4 m²"],
  ["UK-02", "2 Bedroom", "105 m²", "18 m²", "12.5 m²", "144.4 m²"],
  ["UK-03", "2 Bedroom", "100 m²", "17 m²", "12.5 m²", "138.0 m²"],
  ["UK-04", "2 Bedroom", "100 m²", "17 m²", "12.5 m²", "138.0 m²"],
  ["UK-05", "1 Bedroom", "70 m²", "12 m²", "12.5 m²", "103.0 m²"],
  ["UK-06", "1 Bedroom", "69 m²", "12 m²", "12.5 m²", "102.0 m²"],
  ["UK-07", "2 Bedroom", "117 m²", "20 m²", "12.5 m²", "158.6 m²"],
];
export const KAZA_NOTE = [
  "All dimensions are provided by our design architects. Rooms are measured from structural elements' and architectural partitions' external faces and do not include finishes and tolerances.",
  "Drawings are not to scale. Actual suite area may slightly vary. The developer reserves the right to make alterations or revisions. Units are measured at typical floor level; column sizes may vary per floor.",
];

/* Urban Kaza price list (client-supplied sheet, Nov 2026). Down-payment is
   dynamic now (client confirmed discount tiers reward a bigger down-payment
   — see DISCOUNT_TIERS), computed live in price-calculator.html's own JS
   rather than stored per band. No installment schedule yet — the client
   hasn't finalized financing terms (months/frequency/interest), so the
   page points to Contact for that rather than inventing one. Urban Kaza
   only for now; other projects don't have a published price list yet, so
   the calculator doesn't offer them.

   price/unitsLeft can be overridden per band from the admin panel (Pricing
   & Plans) — see mergeLivePricing() below. A band with no matching admin
   row just keeps the static sheet price and shows no "units left" badge. */
const liveByUnitType = Object.fromEntries(PRICING_LIVE.map((p) => [p.unitType, p]));
const mergeLivePricing = (id, floors) => liveByUnitType[`${id} ${floors}`] ?? null;
const ukBand = (id, area, floors, pricePerM2, total) => {
  const live = mergeLivePricing(id, floors);
  return {
    floors,
    pricePerM2,
    total: live ? Number(live.price) : total,
    unitsLeft: live?.unitsLeft ?? null,
  };
};
export const UK_PRICE_LIST = [
  { id: "UK 1", type: "Two Bedroom", area: 144.4, bands: [ukBand("UK 1", 144.4, "4 – 15 Floor", 186000, 26858400)] },
  { id: "UK 2", type: "Two Bedroom", area: 144.4, bands: [ukBand("UK 2", 144.4, "4 – 15 Floor", 186000, 26858400)] },
  { id: "UK 3", type: "Two Bedroom", area: 138.0, bands: [
    ukBand("UK 3", 138.0, "4 – 6 Floor", 140000, 19320000),
    ukBand("UK 3", 138.0, "7 – 10 Floor", 143000, 19734000),
    ukBand("UK 3", 138.0, "11 – 15 Floor", 148000, 20424000),
  ] },
  { id: "UK 4", type: "Two Bedroom", area: 138.0, bands: [
    ukBand("UK 4", 138.0, "4 – 6 Floor", 140000, 19320000),
    ukBand("UK 4", 138.0, "7 – 10 Floor", 143000, 19734000),
    ukBand("UK 4", 138.0, "11 – 15 Floor", 148000, 20424000),
  ] },
  { id: "UK 5", type: "One Bedroom", area: 103.0, bands: [
    ukBand("UK 5", 103.0, "4 – 6 Floor", 140000, 14420000),
    ukBand("UK 5", 103.0, "7 – 10 Floor", 143000, 14729000),
    ukBand("UK 5", 103.0, "11 – 15 Floor", 152000, 15656000),
  ] },
  { id: "UK 6", type: "One Bedroom", area: 102.0, bands: [
    ukBand("UK 6", 102.0, "4 – 6 Floor", 140000, 14280000),
    ukBand("UK 6", 102.0, "7 – 10 Floor", 142000, 14484000),
    ukBand("UK 6", 102.0, "11 – 15 Floor", 152000, 15504000),
  ] },
  // 4–6 Floor sold out (Dec 9 price sheet) — dropped entirely rather than
  // shown at a price, so the calculator can't offer a unit that no longer
  // exists to sell.
  { id: "UK 7", type: "Two Bedroom", area: 158.6, bands: [
    ukBand("UK 7", 158.6, "7 – 10 Floor", 145915, 23142119),
    ukBand("UK 7", 158.6, "11 – 15 Floor", 150000, 23790000),
  ] },
];

/* Down-payment discount tiers (client-confirmed, Nov 2026): a bigger
   down-payment than the 15% minimum earns a discount off the gross total.
   Sorted descending by minDp — price-calculator.html picks the first tier
   the chosen down-payment % meets or exceeds. */
export const DISCOUNT_TIERS = [
  { minDp: 100, rate: 12 },
  { minDp: 50, rate: 7 },
  { minDp: 25, rate: 5 },
  { minDp: 0, rate: 0 },
];

/* Reservation deposit bank accounts (client-confirmed, Nov 2026) — all
   under the same account name. Deposit is refundable. */
export const RESERVATION_ACCOUNT_NAME = "Hill Bottom Recreation Center PLC";
export const RESERVATION_BANKS = [
  { bank: "Zemen Bank", account: "1342211051539010" },
  { bank: "Hibret Bank", account: "1631811593925010" },
  { bank: "Enat Bank", account: "0401117135340002" },
  { bank: "Dashen Bank", account: "0037659900031" },
  { bank: "Commercial Bank of Ethiopia (CBE)", account: "1000446511827" },
  { bank: "Oromia Hibret sira Bank", account: "1025800074335" },
  { bank: "Bunna Bank", account: "1709601000483" },
  { bank: "Amhara Bank", account: "9900001446863" },
  { bank: "Bank of Abyssinia", account: "226345132" },
  { bank: "Awash Bank", account: "01304148307900" },
];

export const KAZA_CONTEXT = [
  { t: "UNECA", d: "The global nerve center of Africa." },
  { t: "Addis Sport Park", d: "6 Hectares, 25+ World-Class Facilities." },
  { t: "International Hotels", d: "7 international hotels within 400 meters, including Radisson Blu and InterContinental." },
  { t: "Kazanchis Aquarium", d: "A nearby family attraction in the Kazanchis area." },
];

export const KAZA_GALLERY = [
  { img: "kaza-rooftop", cap: "Rooftop Terrace" },
  { img: "kaza-rooftop-02", cap: "Rooftop Bar & Dining" },
  { img: "kaza-rooftop-03", cap: "Rooftop Lounge" },
  { img: "kaza-rooftop-05", cap: "Rooftop Sky Deck" },
  { img: "kaza-rooftop-06", cap: "Rooftop Interior 06" },
  { img: "kaza-rooftop-07", cap: "Rooftop Interior 07" },
  { img: "kaza-rooftop-08", cap: "Rooftop Interior 08" },
  { img: "kaza-apt-01-v2", cap: "Apartment 01" },
  { img: "kaza-apt-02", cap: "Apartment 02" },
  { img: "kaza-apt-03", cap: "Apartment 03" },
  { img: "kaza-apt-04", cap: "Apartment 04" },
  { img: "kaza-apt-05", cap: "Apartment 05" },
  { img: "kaza-apt-06", cap: "Apartment 06" },
  { img: "kaza-apt-07", cap: "Apartment 07" },
  { img: "kaza-apt-08", cap: "Apartment 08" },
  { img: "kaza-cafe-01", cap: "Café & Reception" },
  { img: "kaza-cafe-02", cap: "Reception Lounge" },
  { img: "kaza-cafe-05", cap: "Café & Lounge" },
  { img: "kaza-cafe-06", cap: "Café Atrium" },
  { img: "kaza-cafe-07", cap: "Social Hub" },
  { img: "kaza-cafe-08", cap: "Café Interior 08" },
  { img: "kaza-cafe-09", cap: "Café Interior 09" },
  { img: "kaza-gym", cap: "Rooftop Gym" },
  { img: "kaza-gym-02", cap: "Fitness Studio" },
  { img: "kaza-hotel-01", cap: "Hotel Suite" },
  { img: "kaza-members-01", cap: "Members Lounge" },
  { img: "kaza-members-02", cap: "Members Club" },
];

/* ---- Hill Bottom Village --------------------------------------------- */
export const VILLAGE_P1 = [
  "Gated community with 24-hour security",
  "Landscaped gardens and common areas",
  "Premium finishes throughout",
  "Underground parking",
  "Backup power generator",
  "High-speed elevator access",
];
export const VILLAGE_P2 = [
  "Expanded unit count, more variety",
  "Enhanced amenity package",
  "Improved parking and traffic flow",
  "Modern lobby redesign",
  "Smart home-ready infrastructure",
  "Green building standards",
];

/* ---- Recreation Centre ------------------------------------------------ */
export const REC_FACILITIES = [
  "Hair Salon", "Steam Sauna", "Morocco Bath (Hammam)", "Swimming Pool",
  "Rental Office Space", "Restaurant (Club House)", "Children Playground",
  "Café", "Event Space", "Community Roof Terrace", "In-building Recreation Facilities",
];

export const REC_GALLERY = [
  { img: "block-c-01", cap: "Block C · evening street arrival" },
  { img: "block-c-02", cap: "Block C · daytime street arrival" },
  { img: "block-c-03", cap: "Community plaza · evening aerial" },
  { img: "block-c-04", cap: "Community plaza · daytime aerial" },
  { img: "block-c-05", cap: "Garden terrace · evening" },
  { img: "block-c-06", cap: "Garden terrace · daytime" },
  { img: "block-c-07", cap: "Roof terrace · daytime" },
  { img: "block-c-08", cap: "Roof terrace · evening" },
  { img: "block-c-09", cap: "Landscaped community garden" },
  { img: "block-c-10", cap: "Plaza and café frontage" },
  { img: "block-c-11", cap: "Retail frontage · evening" },
  { img: "block-c-12", cap: "Retail frontage · night" },
];

/* ---- process ---------------------------------------------------------- */
export const PROCESS = [
  { t: "Unit Shortlist", d: "Choose a project and request brochures, floor plans, and starting prices via email or WhatsApp. Our sales team responds within 24 hours on business days." },
  { t: "Virtual Tour + Documentation", d: "Review detailed floor plans with dimensions and high-quality interior/exterior photography. Confirm what is included in the unit: finish level, building features, and parking." },
  { t: "Payment Plan Agreement", d: "We confirm the full payment plan in writing: milestones tied to actual construction progress, not arbitrary dates. Review with your independent attorney before signing." },
  { t: "Construction Progress Updates", d: "Receive dated photo and video updates at every construction milestone. You can request additional walkthroughs via video call at any stage." },
  { t: "Handover + Key Collection", d: "Conduct a thorough unit inspection before signing the handover document. Title deed (Yidir) transfer is completed within the agreed timeframe after final payment." },
];

export const VALUES = [
  { t: "Registered Developer", d: "Hill Bottom Properties is a licensed real estate developer in Ethiopia with a verifiable track record of completed projects." },
  { t: "Delivered Proof", d: "Hill Bottom Village Apartments in Ayat are completed and occupied. Visit our delivered project before deciding on Urban Kaza." },
  { t: "Transparent Contracts", d: "All sales agreements include explicit delivery timelines, milestone-linked payment schedules, and remedies if timelines are missed." },
  { t: "Independent Legal Support", d: "We encourage, and accommodate, independent legal review of all contracts before signing. This is a major purchase. Take the time." },
  { t: "Bank-Ready Documentation", d: "All project documentation is structured to support bank financing applications and foreign currency transactions." },
  { t: "US-Based Representatives", d: "Diaspora buyers in the United States and UK can speak with our local representatives in their timezone before committing." },
];

export const TEAMS = [
  { t: "Executive Team", role: "Hill Bottom Leadership", d: "Experienced real estate professionals with roots in Ethiopia and a global perspective." },
  { t: "Technical Team", role: "Design & Construction", d: "Architects and engineers delivering premium quality on every project." },
  { t: "Client Relations", role: "Sales & Diaspora", d: "Dedicated team for local and international buyers, fluent in Ethiopia, Europe, and North America." },
];

export const CTA = {
  home: "Explore Residences",
  project: "Contact Us",
  plan: "Ask About This Residence",
  diaspora: "Book Video Consultation",
  delivered: "Schedule Site Visit",
  construction: "Speak With Sales",
  article: "Download Buyer Guide",
};

/* ---- sister companies ----------------------------------------------------
   Hand-authored like PROJECTS/CONSTRUCTION, not DB-driven: this is bespoke
   per-company editorial copy (tagline, variety list, values), not an
   operational field an admin would update week to week. The sisterCompanies
   DB table + admin screen still exist for adding future companies with
   simpler content — these two just aren't wired to it. */
export const SISTER_COMPANIES = [
  {
    key: "tona-coffee",
    name: "Tona Coffee",
    logo: "tona-coffee-logo",
    tagline: "Stay for Tona.",
    about: "Tona Coffee is a socially responsible brand dedicated to celebrating Ethiopia's rich coffee heritage while uplifting local farming communities. With a focus on sourcing the finest quality beans directly from local growers, Tona Coffee provides an authentic Ethiopian coffee experience centered on sustainability, ethical production, and community impact.",
    mission: "By sharing the stories of local farmers and showcasing Ethiopian coffee culture, Tona Coffee connects customers to the roots of its premium coffee offerings, creating a bridge between tradition and refined coffee enjoyment for a global audience.",
    contact: { email: "tonacoffee11@gmail.com", phone: "+251 98 621 2224", address: "Addis Ababa, in front of Ayat roundabout." },
  },
  {
    key: "hillbottom-recreation",
    name: "Hill Bottom Recreation",
    img: "recreation-gym",
    tagline: "A sanctuary for fitness, relaxation, and connection.",
    about: "Here we introduce our signature Recreational Section, a holistic wellness and lifestyle destination designed to nurture body, mind, and community. Nestled in a verdant enclave of Addis Ababa, this purpose-built facility extends our legacy of crafting mixed-use environments that seamlessly blend premium amenities with public benefit, offering residents and members a sanctuary for fitness, relaxation, and social connection.",
    contact: { email: "", phone: "", address: "Lemi-Kura, Addis Ababa" },
  },
  {
    key: "moabe-developers",
    name: "Moabé Developers",
    logo: "moabe-developers-logo",
    logoLight: true,
    tagline: "Creating lasting wealth, driving national progress.",
    about: "Moabé Developers PLC is a real estate development and investment firm dedicated to creating lasting wealth for clients while driving national progress. Guided by integrity and a customer-first ethos, we serve as a reliable partner to premium and emerging investors, small and medium-sized enterprises, and communities in search of sustainable property solutions.",
    mission: "By blending robust financial performance with projects that advance the public good (such as affordable housing, state-of-the-art industrial parks, and key infrastructure developments), we deliver meaningful returns and foster broader economic growth. Throughout our portfolio, you'll find a steadfast commitment to ethical conduct, full transparency, and a genuine passion for building vibrant communities and empowering our investors.",
    contact: { email: "", phone: "", address: "Addis Ababa, Ethiopia" },
  },
  {
    key: "lyte",
    name: "Lyte",
    logo: "lyte-hydration-mix",
    logoTall: true,
    tagline: "Hydration, elevated.",
    about: "Lyte is a hydration brand tailored for health-conscious individuals, offering organic electrolyte mixes that enhance performance, recovery, and overall wellness. With a carefully balanced blend of ingredients like sodium, potassium, magnesium, and calcium, Lyte caters to athletes, fitness enthusiasts, and anyone looking for a clean, health-focused hydration solution.",
    mission: "Differentiating itself with organic ingredients, low sugar content, and natural vitamins for energy, Lyte promotes a sustainable approach to hydration, making it an essential addition to a healthy lifestyle in Ethiopia and beyond.",
    contact: { email: "", phone: "", address: "Addis Ababa, Ethiopia" },
  },
];

export const INTEREST = [
  "1 Bedroom Residence", "2 Bedroom Residence", "Investment Opportunity", "General Inquiry",
];

// Hill Bottom Village's card removed (client request, Dec 2026) — no real
// virtual tour exists for it, only Urban Kaza has one.
export const VR_TOURS = [
  { name: "Urban Kaza", where: "Kazanchis, near Addis Sport Park", img: "urban-kaza-ext-v2", status: "In Progress",
    d: "Walk every floor, amenity, and living space in full 360°: the lobby, the residential levels, and the rooftop." },
];

/* ---- Buying From Abroad (audit §12, §28) --------------------------------
   Every string below is carried over verbatim from the Diaspora page of the
   in-progress build. Nothing here is newly written. */
export const REMOTE_JOURNEY = [
  { t: "Pick your unit + request floor plans", d: "Browse our portfolio online and download the brochure. Shortlist your preferred unit type remotely with our full floor plan library." },
  { t: "Virtual tour & Q&A session", d: "Schedule a live video call or virtual site tour. Our team answers questions with live walkthroughs, site videos, and sample apartments." },
  { t: "Transparent payment plan confirmed", d: "We share a full written pricing breakdown: every cost itemized. Payment milestones tied to verified construction progress only." },
  { t: "Progress updates at every milestone", d: "Dated photos and video of every construction milestone delivered to you. Request additional walkthroughs at any stage." },
  { t: "Handover & key collection", d: "Full legal support for title transfer and key collection. We walk you through every step, whether you collect in person or via representative." },
];

export const REMOTE_SUPPORT = [
  { t: "Flexible Payment Plans", d: "We offer structured payment milestones tied to actual construction progress. You only pay as we build, ensuring your investment is secure and aligned with visible results." },
  { t: "Legal Protections", d: "All contracts are drafted by top-tier legal professionals in Addis Ababa, with provisions specifically designed to protect international buyers and their foreign currency investments." },
  { t: "US & Europe Representatives", d: "Prefer speaking to someone in your timezone? We have authorized sales representatives in major US and European cities ready to assist in person or via video call." },
];

export const REMOTE_FAQ = [
  { q: "Can I buy remotely without visiting Ethiopia?", a: "Yes. Our remote purchase flow is specifically designed for diaspora buyers: floor plan review, virtual tours, written confirmations at every step, and WhatsApp communication throughout. Many of our buyers have purchased from the US, UK, and Europe without an in-person visit prior to handover." },
  { q: "How do payment plans work for overseas buyers?", a: "Payment plans are tied to verified construction milestones, not arbitrary dates. We provide a full written breakdown showing exactly which payment corresponds to which construction stage. Payments are made in Ethiopian Birr, and we can guide you through the international transfer process." },
  { q: "What legal protections do I have as an international buyer?", a: "All contracts are drafted by qualified Ethiopian legal professionals with provisions specifically protecting international buyers. We encourage, and accommodate, independent legal review before signing. The purchase agreement includes explicit delivery timelines and remedies." },
  { q: "How do I verify Hill Bottom is a legitimate developer?", a: "Hill Bottom Properties is a registered Ethiopian developer with a completed, occupied project, Hill Bottom Village Apartments in Ayat. We encourage prospective buyers to visit this completed project and speak with current residents before committing to Urban Kaza." },
  { q: "Can I get pricing in USD?", a: "All transactions are denominated in Ethiopian Birr. We provide USD equivalents at current exchange rates for reference, but the contract price is in Birr. Many diaspora buyers convert foreign currency at each milestone payment, which can provide currency-hedging benefits over time." },
  { q: "Do you have representatives outside Ethiopia?", a: "We have authorized sales representatives available in major US and European cities for in-person or video consultations in your timezone. Contact our main sales team via WhatsApp to be connected with the representative nearest you." },
  { q: "What happens during construction: how will I stay informed?", a: "You receive dated construction progress updates, photos and video, at every major milestone. You can request additional video walkthroughs at any stage. Our construction progress page is also publicly accessible so you can monitor the project in real time." },
];

/* ---- Construction updates (audit §14) -----------------------------------
   Stage and milestone are the real published states. No progress photography
   or verified completion percentage exists yet, so none is shown. */
export const CONSTRUCTION = [
  { key: "urban-kaza", name: "Urban Kaza", where: "Kazanchis, near Addis Sport Park", stage: "Superstructure in progress", milestone: "3 Years", amenities: ["GYM", "Sora Sky Bar", "Restaurant", "Tona Coffee"], img: "urban-kaza-ext-v2", href: "projects/urban-kaza.html", status: "In Progress" },
  { key: "hillbottom-village", name: "Hill Bottom Village: Block B", where: "Ayat Square, Addis Ababa", stage: "In construction", milestone: "December 2026", amenities: ["Restaurant", "Cafe", "Playground", "Swimming Pool", "GYM", "Sauna"], img: "block-c-10", href: "projects/hillbottom-village.html", status: "Block A Complete" },
  { key: "recreation-center", name: "Commercial + Recreation Centre", where: "Ayat, Addis Ababa (Phase 3)", stage: "Begins after Block B handover", milestone: "Opening January 2028", img: "block-c-01", href: "projects/recreation-center.html", status: "Coming Jan 2028" },
].map((c) => {
  const live = mergeLiveProject(c.key);
  if (!live) return c;
  return {
    ...c,
    stage: live.currentStage || c.stage,
    milestone: live.nextMilestone || c.milestone,
    pct: live.completionPercent ?? undefined,
    // Final architect render + dated real progress photos (oldest first),
    // from progress_updates via fetchData.mjs. Absent/empty when an admin
    // hasn't uploaded any yet — construction.html renders nothing extra.
    finalRenderUrl: live.finalRenderUrl || null,
    progressPhotos: live.progressPhotos || [],
  };
});

/* ---- Urban Kaza unit selector (audit §18) -------------------------------
   Derived from the published unit schedule. Bedrooms, areas and parking are
   real. Per-unit availability and price are NOT published, so the selector
   says "Request current price" rather than inventing either. */
export const KAZA_UNIT_SET = KAZA_UNITS.map(([id, type, net, common, parking, total]) => {
  const num = (s) => parseFloat(String(s).replace(/[^\d.]/g, ""));
  return {
    id, type, net, common, parking, total,
    beds: type.startsWith("1") ? 1 : 2,
    totalNum: num(total),
    band: num(total) < 110 ? "compact" : num(total) < 140 ? "mid" : "large",
  };
});
export const KAZA_BANDS = [
  { key: "compact", label: "93–110 m²" },
  { key: "mid", label: "110–140 m²" },
  { key: "large", label: "140–150 m²" },
];
