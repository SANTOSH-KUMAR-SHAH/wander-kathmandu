/*
 * Verified business data for Wander Travels & Tours Pvt. Ltd.
 * Sources: https://wandertravelnepal.com/ and NATTA member directory (code 809/21).
 * No fabricated founding years, client counts, reviews, or unverified USD prices.
 */

export const SITE = {
  name: "Wander Travels & Tours",
  legal: "Wander Travels & Tours Pvt. Ltd.",
  shortName: "Wander",
  nattaCode: "809/21",
  phone: "+977 9802346027",
  phoneSecondary: "+977 9801956143",
  whatsapp: "9779851123122",
  email: "info@wandertravelnepal.com",
  address: "Near British Embassy, Ambassador Hotel area, Kathmandu, Nepal",
  hours: "Sun–Fri · 10:00–18:00 NPT",
  coordinates: "27°43′ N · 85°19′ E",
  mapUrl: "https://maps.google.com/?q=Wander+Travels+And+Tours+Pvt.Ltd",
  facebook: "https://www.facebook.com/@WTTpvt/",
  logo: "./images/logo.png",
  logoWhite: "./images/logo-white.png",
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailtoUrl(subject: string, body: string) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export type Mood =
  | "Mountains"
  | "Culture"
  | "Wildlife"
  | "Lakeside"
  | "Beach"
  | "City break"
  | "Food"
  | "Family"
  | "Slow pace";

export const MOODS: { key: Mood; label: string }[] = [
  { key: "Mountains", label: "Mountains" },
  { key: "Culture", label: "Culture" },
  { key: "Wildlife", label: "Wildlife" },
  { key: "Lakeside", label: "Lakeside" },
  { key: "Beach", label: "Beach & coast" },
  { key: "City break", label: "City break" },
  { key: "Food", label: "Food" },
  { key: "Family", label: "Family" },
  { key: "Slow pace", label: "Slow pace" },
];

export type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  italic: string;
  description: string;
  image: string;
  objectPosition: string;
  alt: string;
  location: string;
  country: string;
  ctaLabel: string;
  ctaTo: string;
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "himalayan-trails",
    eyebrow: "Nepal · Himalayas",
    title: "See Nepal",
    italic: "differently.",
    description: "Tailored mountain routes, valley stays, and journeys beyond Nepal — crafted from Kathmandu.",
    image: "./images/himalayan-trail.webp",
    objectPosition: "50% 42%",
    alt: "A trekker walking through a wide Himalayan valley toward snow-covered peaks",
    location: "Himalayan Trails",
    country: "Nepal",
    ctaLabel: "Explore Nepal",
    ctaTo: "/packages?region=Nepal",
  },
  {
    id: "kathmandu-valley",
    eyebrow: "Nepal · Kathmandu Valley",
    title: "Stillness inside",
    italic: "the living city.",
    description: "Quiet stupa mornings, artisan courtyards, and local food walks shaped around your pace.",
    image: "./images/kathmandu.webp",
    objectPosition: "50% 34%",
    alt: "Boudhanath Stupa in Kathmandu with colourful prayer flags against a pale morning sky",
    location: "Kathmandu Valley",
    country: "Nepal",
    ctaLabel: "Discover Kathmandu",
    ctaTo: "/journeys/kathmandu-heritage-escape",
  },
  {
    id: "pokhara-lakeside",
    eyebrow: "Nepal · Pokhara",
    title: "Slow mornings",
    italic: "below the peaks.",
    description: "Phewa Lake escapes and Annapurna foothills, paced for couples, families, or solo rest.",
    image: "./images/pokhara.webp",
    objectPosition: "50% 54%",
    alt: "Colourful wooden rowboats resting along the shore of Phewa Lake in Pokhara",
    location: "Pokhara",
    country: "Nepal",
    ctaLabel: "See Pokhara",
    ctaTo: "/journeys/pokhara-slow-escape",
  },
  {
    id: "outbound-holidays",
    eyebrow: "Outbound · Bali & Beyond",
    title: "Further afield,",
    italic: "effortlessly.",
    description: "Bali, Dubai, Vietnam, Thailand, and Singapore — flights, visas, and stays coordinated cleanly.",
    image: "./images/bali.webp",
    objectPosition: "50% 50%",
    alt: "A Balinese lakeside temple silhouetted beneath a golden sunset sky",
    location: "Bali",
    country: "Indonesia",
    ctaLabel: "Explore outbound",
    ctaTo: "/packages?region=Outbound",
  },
];

export type Destination = {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: "Nepal" | "Outbound";
  tag: string;
  headline: string;
  blurb: string;
  image: string;
  objectPosition: string;
  wideImage?: boolean;
  alt: string;
  moods: Mood[];
  typicalLength: string;
  bestWindow: string;
  gettingThere: string;
  visaNote: string;
  highlights: string[];
  caveat: string;
  sampleJourneySlug: string;
};

export const DESTINATIONS: Destination[] = [
  {
    id: "himalayan-treks",
    slug: "himalayan-treks",
    name: "Himalayan Treks",
    country: "Nepal · Annapurna & Everest",
    region: "Nepal",
    tag: "Our home ground",
    headline: "Routes shaped around your days and walking pace",
    blurb:
      "From approachable foothill trails to longer high-altitude routes, trekking plans work best when acclimatisation, weather windows, and guide support are discussed honestly up front.",
    image: "./images/mountain-trek.webp",
    objectPosition: "50% 35%",
    alt: "A hiker overlooking snow-capped Himalayan peaks and stone prayer cairns",
    moods: ["Mountains", "Slow pace"],
    typicalLength: "3–14 days depending on route",
    bestWindow: "Spring (Mar–May) & Autumn (Sep–Nov) generally clearest",
    gettingThere: "Domestic mountain flight or overland drive from Kathmandu / Pokhara",
    visaNote: "Not required for Nepali citizens; foreign nationals require Nepal entry visa + trekking permits",
    highlights: [
      "Route options scaled to walking experience and comfort",
      "Realistic acclimatisation pacing rather than rushed schedules",
      "Local teahouse stays, guides, porters, and permit coordination",
      "Weather-buffer advice before booking fixed return flights",
    ],
    caveat:
      "Mountain visibility, trail conditions, and domestic flights depend on weather. Exact difficulty and logistics are confirmed before booking.",
    sampleJourneySlug: "himalayan-footpath-tailored",
  },
  {
    id: "kathmandu-valley",
    slug: "kathmandu-valley",
    name: "Kathmandu Valley",
    country: "Nepal · Heritage",
    region: "Nepal",
    tag: "Culture & food",
    headline: "Temple courtyards, craft lanes, and valley viewpoints",
    blurb:
      "A layered living city best explored slowly — heritage squares, monasteries, Newari neighbourhoods, and hill ridges within easy reach of our Kathmandu office.",
    image: "./images/kathmandu.webp",
    objectPosition: "50% 30%",
    alt: "Boudhanath Stupa decorated with fluttering prayer flags",
    moods: ["Culture", "Food", "Family", "Slow pace"],
    typicalLength: "1–3 days",
    bestWindow: "Year-round; crispest valley views Oct–Apr",
    gettingThere: "Direct arrival via Tribhuvan International Airport (KTM)",
    visaNote: "Local travel; standard Nepal entry rules for international visitors",
    highlights: [
      "Guided heritage walks across historic squares and stupas",
      "Flexible day plans blending architecture, craft, and local food",
      "Private vehicle transfers for families or elders",
      "Easy pairing with Nagarkot, Pokhara, or Chitwan",
    ],
    caveat:
      "Site entry fees, opening hours, and local festival schedules vary. The desk confirms current timings with your itinerary.",
    sampleJourneySlug: "kathmandu-heritage-escape",
  },
  {
    id: "pokhara",
    slug: "pokhara",
    name: "Pokhara",
    country: "Nepal · Gandaki",
    region: "Nepal",
    tag: "Lakeside pause",
    headline: "Calm water, open views, and easy foothill access",
    blurb:
      "Ideal as a restorative weekend escape or the gateway to the Annapurna region. Combine lakeside downtime with viewpoints, boating, or short ridge walks.",
    image: "./images/pokhara.webp",
    objectPosition: "50% 55%",
    alt: "Wooden boats floating on Phewa Lake in Pokhara",
    moods: ["Lakeside", "Mountains", "Family", "Slow pace"],
    typicalLength: "2–4 days",
    bestWindow: "Oct–Nov & Mar–May for clearest Annapurna visibility",
    gettingThere: "Short domestic flight or overland drive from Kathmandu",
    visaNote: "Domestic travel inside Nepal",
    highlights: [
      "Lakeside hotel options matched to your quietness preference",
      "Phewa Lake morning boating and valley viewpoints",
      "Optional day hikes or gentle village extensions",
      "Straightforward logistics for multigenerational trips",
    ],
    caveat:
      "Cloud cover affects mountain views, especially during monsoon months. Check road/flight status during peak seasons.",
    sampleJourneySlug: "pokhara-slow-escape",
  },
  {
    id: "chitwan",
    slug: "chitwan",
    name: "Chitwan",
    country: "Nepal · Terai",
    region: "Nepal",
    tag: "Wildlife & river",
    headline: "Subtropical forests, river landscapes, and Tharu culture",
    blurb:
      "A warm, low-altitude contrast to the hills and mountains. Well-suited for families and long weekends when you want wildlife guiding without high-elevation travel.",
    image: "./images/chitwan.webp",
    objectPosition: "50% 42%",
    alt: "A one-horned rhinoceros grazing in tall grassland in Chitwan",
    moods: ["Wildlife", "Family", "Slow pace"],
    typicalLength: "2–3 days",
    bestWindow: "Oct–Mar for cooler, drier safari conditions",
    gettingThere: "Short flight to Bharatpur or overland drive from Kathmandu / Pokhara",
    visaNote: "Domestic travel inside Nepal",
    highlights: [
      "Guided jeep or canoe experiences around the park buffer zones",
      "Family-suitable lodges selected for space and practicality",
      "Tharu community and cultural context",
      "Simple add-on between Kathmandu and Pokhara",
    ],
    caveat:
      "Wildlife sightings are never guaranteed. Seasonal park access and activity rules are confirmed with your quote.",
    sampleJourneySlug: "chitwan-family-retreat",
  },
  {
    id: "lumbini",
    slug: "lumbini",
    name: "Lumbini",
    country: "Nepal · Rupandehi",
    region: "Nepal",
    tag: "Sacred heritage",
    headline: "Quiet gardens and monasteries at the birthplace of the Buddha",
    blurb:
      "A reflective cultural journey centered on the Maya Devi Temple precinct and surrounding international monastic zone — easy to pair with Chitwan or western Nepal routes.",
    image: "./images/lumbini.webp",
    objectPosition: "50% 48%",
    alt: "The white Maya Devi Temple in Lumbini surrounded by gardens and prayer flags",
    moods: ["Culture", "Slow pace", "Family"],
    typicalLength: "1–2 days",
    bestWindow: "Oct–Mar for comfortable walking temperatures",
    gettingThere: "Domestic flight to Bhairahawa (Gautam Buddha Airport) or overland drive",
    visaNote: "Domestic travel inside Nepal",
    highlights: [
      "Unhurried visits to the Sacred Garden and Maya Devi Temple",
      "Exploring the monastic zone with practical transport",
      "Quiet accommodation options near the precinct",
      "Combines cleanly with Chitwan for a lowland circuit",
    ],
    caveat:
      "Summer temperatures in the Terai can be very warm. Opening hours and access protocols vary by site.",
    sampleJourneySlug: "lumbini-quiet-heritage",
  },
  {
    id: "bali",
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Outbound",
    tag: "Island escape",
    headline: "Temples, rice terraces, and coast — without a rushed checklist",
    blurb:
      "Bali works best when split thoughtfully between inland culture and coastal rest. We help coordinate flight connections, practical hotel areas, transfers, and free days.",
    image: "./images/bali.webp",
    objectPosition: "50% 50%",
    wideImage: true,
    alt: "A Balinese lakeside temple at sunset beneath mountain mist",
    moods: ["Beach", "Culture", "Food", "Slow pace", "Family"],
    typicalLength: "5–8 days",
    bestWindow: "Dry season typically Apr–Oct",
    gettingThere: "Connecting flights from Kathmandu (commonly via KL or Singapore)",
    visaNote: "Entry and visa rules depend on passport nationality — verified before booking",
    highlights: [
      "Balanced inland + coastal stay options matched to budget",
      "Private driver routing for temples and rice-terrace areas",
      "Intentional free time instead of overpacked tour days",
      "Flight layover trade-offs explained before paying",
    ],
    caveat:
      "Flight routes, visa rules, and seasonal rates change. Check current requirements for your specific passport early.",
    sampleJourneySlug: "bali-beyond-the-checklist",
  },
  {
    id: "dubai",
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    region: "Outbound",
    tag: "City break",
    headline: "Skyline energy, desert evenings, and smart daily pacing",
    blurb:
      "Compact enough for a long-weekend break when hotels and neighbourhoods are sequenced logically. We handle flights, stay shortlists, desert excursions, and visa document guidance.",
    image: "./images/dubai.webp",
    objectPosition: "50% 45%",
    wideImage: true,
    alt: "Dubai skyline and Burj Khalifa rising above clouds at sunset",
    moods: ["City break", "Family", "Food"],
    typicalLength: "4–5 days",
    bestWindow: "Cooler outdoor weather typically Oct–Apr",
    gettingThere: "Direct and connecting flights from Kathmandu",
    visaNote: "Visit visa documentation and requirements vary by nationality",
    highlights: [
      "Well-located hotel options tailored to shopping or beach access",
      "Logical grouping of modern skyline and old-city districts",
      "Optional evening desert excursion and transfer coordination",
      "Clear document checklist support for visit visa applications",
    ],
    caveat:
      "Summer outdoor temperatures are intense. Visa approval rests solely with the relevant immigration authorities.",
    sampleJourneySlug: "dubai-without-the-rush",
  },
  {
    id: "vietnam",
    slug: "vietnam",
    name: "Vietnam",
    country: "Southeast Asia",
    region: "Outbound",
    tag: "Food & cities",
    headline: "Walkable neighbourhoods, coastal pauses, and bold local food",
    blurb:
      "From riverfront city evenings to historic streets and coastal stays, Vietnam rewards realistic transit planning so you spend days exploring rather than sitting in transfers.",
    image: "./images/vietnam.webp",
    objectPosition: "50% 50%",
    wideImage: true,
    alt: "Ho Chi Minh City riverfront illuminated at blue-hour dusk",
    moods: ["Food", "Culture", "City break", "Beach"],
    typicalLength: "6–9 days",
    bestWindow: "Varies sharply by North, Central, and South region",
    gettingThere: "Connecting flights from Kathmandu",
    visaNote: "e-Visa or entry requirements vary by passport — confirmed prior to booking",
    highlights: [
      "City-and-coast pairings built around realistic travel times",
      "Food-forward neighbourhood suggestions",
      "Internal flights, transfers, and stays coordinated together",
      "Regional weather guidance based on your travel month",
    ],
    caveat:
      "Vietnam spans multiple climate zones; packing and routing vary depending on the exact month you choose.",
    sampleJourneySlug: "vietnam-city-to-coast",
  },
];

export const ALSO_PLANNING = ["Thailand", "Singapore", "Malaysia", "Türkiye"];

export type ItineraryStop = {
  days: string;
  title: string;
  detail: string;
};

export type SampleJourney = {
  slug: string;
  title: string;
  destination: string;
  region: "Nepal" | "Outbound";
  suggestedLength: string;
  minDays: number;
  maxDays: number;
  style: string;
  mood: Mood;
  image: string;
  objectPosition: string;
  alt: string;
  summary: string;
  description: string;
  bestFor: string;
  highlights: string[];
  itinerary: ItineraryStop[];
  canArrange: string[];
  featured?: boolean;
};

const COMMON_ARRANGE = [
  "Customised day-by-day route matched to your pace",
  "Hotel options aligned with your preferred comfort level",
  "Domestic or international flight route comparisons",
  "Selected transfers, guides, and activities confirmed in writing",
  "Direct point of contact before and during travel",
];

export const SAMPLE_JOURNEYS: SampleJourney[] = [
  {
    slug: "himalayan-footpath-tailored",
    title: "Himalayan footpath, paced for you",
    destination: "Himalayan Treks",
    region: "Nepal",
    suggestedLength: "5–12 days",
    minDays: 5,
    maxDays: 12,
    style: "Trekking",
    mood: "Mountains",
    image: "./images/himalayan-trail.webp",
    objectPosition: "50% 60%",
    alt: "Trekker walking toward snow-covered Himalayan peaks",
    summary: "Short scenic ridges or longer valley routes — paced around real acclimatisation and weather.",
    description:
      "An illustrative trekking framework designed to start the conversation. Tell us how many days you have and your walking comfort, and our Kathmandu desk will compare realistic routes in the Annapurna or Everest regions before anything is confirmed.",
    bestFor: "First-time trekkers, experienced walkers, and small private groups",
    highlights: [
      "Route matched honestly to fitness and available days",
      "Built-in rest/acclimatisation buffer where elevation requires",
      "Local teahouse stays and experienced trail guidance",
      "Pre-trip permit and transport coordination",
    ],
    itinerary: [
      { days: "Day 1", title: "Arrival & route briefing in Kathmandu", detail: "Confirm gear, permits, weather updates, and onward transport to the trailhead." },
      { days: "Day 2", title: "Travel to trailhead & begin walking", detail: "Short scenic start to settle into the rhythm of the trail and mountain lodges." },
      { days: "Days 3–7+", title: "Gradual elevation & scenic days", detail: "Daily walks paced realistically with time for village stops, tea breaks, and views." },
      { days: "Final days", title: "Descend, rest & return", detail: "Weather-aware return to Pokhara or Kathmandu with optional recovery evening before departure." },
    ],
    canArrange: COMMON_ARRANGE,
    featured: true,
  },
  {
    slug: "pokhara-slow-escape",
    title: "Pokhara, lakeside & foothills",
    destination: "Pokhara",
    region: "Nepal",
    suggestedLength: "2–4 days",
    minDays: 2,
    maxDays: 4,
    style: "Leisure & views",
    mood: "Lakeside",
    image: "./images/pokhara.webp",
    objectPosition: "50% 55%",
    alt: "Wooden boats resting on Phewa Lake in Pokhara",
    summary: "Unhurried mornings beside Phewa Lake, viewpoint drives, and optional short walks.",
    description:
      "A relaxed starting point for couples, families, or anyone pairing Kathmandu with open mountain air. Add a short day hike or keep the itinerary completely unscheduled beside the lake.",
    bestFor: "Couples, families, weekend escapes, and post-trek recovery",
    highlights: [
      "Lakeside stay selected for atmosphere and accessibility",
      "Morning boat ride and ridge viewpoint options",
      "Optional short village walk or adventure add-ons",
      "Simple road or flight transfer coordination",
    ],
    itinerary: [
      { days: "Day 1", title: "Arrive and unwind by Phewa Lake", detail: "Check in without rushing and keep the evening free along the waterfront." },
      { days: "Day 2", title: "Morning views & local exploration", detail: "Early viewpoint visit if weather permits, followed by lakeside cafés or boating." },
      { days: "Days 3–4", title: "Choose a short walk or stay slow", detail: "Add a nearby ridge excursion or keep a restful morning before travelling onward." },
    ],
    canArrange: COMMON_ARRANGE,
    featured: true,
  },
  {
    slug: "bali-beyond-the-checklist",
    title: "Bali, beyond the checklist",
    destination: "Bali",
    region: "Outbound",
    suggestedLength: "6–8 days",
    minDays: 6,
    maxDays: 8,
    style: "Island & culture",
    mood: "Beach",
    image: "./images/bali.webp",
    objectPosition: "50% 50%",
    alt: "Balinese temple reflected in calm water at sunset",
    summary: "Inland temples and green terraces paired with slower days near the coast.",
    description:
      "Rather than packing every attraction into daily traffic, this sample outline splits your stay cleanly between cultural inland Bali and the sea — with genuinely open mornings built in.",
    bestFor: "Couples, friends, and travellers wanting equal parts culture and rest",
    highlights: [
      "Two complementary bases to reduce daily driving",
      "Temple and rice-terrace routes at gentler hours",
      "Dedicated unscheduled day by the coast",
      "Connecting flight layovers compared honestly",
    ],
    itinerary: [
      { days: "Day 1", title: "Soft landing & first check-in", detail: "Airport pickup and transfer with no sightseeing squeezed onto arrival day." },
      { days: "Days 2–3", title: "Inland culture & landscapes", detail: "Temples, terrace viewpoints, and cafés paced flexibly with a private driver." },
      { days: "Days 4–6", title: "Move to the coast", detail: "Switch bases for beach time, coastal temples, or optional water activities." },
      { days: "Days 7–8", title: "Final open morning & departure", detail: "Relaxed breakfast, last stops, and pre-arranged transfer to the airport." },
    ],
    canArrange: COMMON_ARRANGE,
    featured: true,
  },
  {
    slug: "kathmandu-heritage-escape",
    title: "Kathmandu, layered & lived-in",
    destination: "Kathmandu Valley",
    region: "Nepal",
    suggestedLength: "2–3 days",
    minDays: 2,
    maxDays: 3,
    style: "Culture & food",
    mood: "Culture",
    image: "./images/kathmandu.webp",
    objectPosition: "50% 35%",
    alt: "Boudhanath Stupa with prayer flags in Kathmandu",
    summary: "Historic squares, stupa mornings, and neighbourhood food without rigid bus timetables.",
    description:
      "Ideal for first-time visitors arriving in Nepal or locals hosting friends from abroad. Discover key valley landmarks alongside quieter backstreets and craft traditions.",
    bestFor: "First-time visitors, culturally curious travellers, and families",
    highlights: [
      "Stupa and heritage square visits paced comfortably",
      "Space for local Newari food and market browsing",
      "Private vehicle transfers between valley neighbourhoods",
      "Easy extension to Pokhara, Chitwan, or Lumbini",
    ],
    itinerary: [
      { days: "Day 1", title: "Arrive & settle into the valley", detail: "Airport transfer and light evening near your hotel neighbourhood." },
      { days: "Day 2", title: "Heritage day at human pace", detail: "Key cultural squares and stupas paired with food stops and artisan lanes." },
      { days: "Day 3", title: "Morning hill view or onward travel", detail: "Optional sunrise ridge visit or smooth connection to your next Nepal stop." },
    ],
    canArrange: COMMON_ARRANGE,
  },
  {
    slug: "chitwan-family-retreat",
    title: "Chitwan, wildlife & river calm",
    destination: "Chitwan",
    region: "Nepal",
    suggestedLength: "2–3 days",
    minDays: 2,
    maxDays: 3,
    style: "Wildlife & family",
    mood: "Wildlife",
    image: "./images/chitwan.webp",
    objectPosition: "50% 42%",
    alt: "One-horned rhinoceros in Chitwan tall grass",
    summary: "An easy warm-weather break featuring guided jungle excursions and garden lodges.",
    description:
      "A practical low-altitude trip that works smoothly for families with children or elders. We focus on comfortable lodges, clear transfer timings, and respectful local wildlife guiding.",
    bestFor: "Families, wildlife enthusiasts, and long-weekend travellers",
    highlights: [
      "Lodges picked for comfort and calm outdoor space",
      "Guided jeep or river activity options",
      "Local Tharu cultural evening",
      "Flexible private transfer from Kathmandu or Pokhara",
    ],
    itinerary: [
      { days: "Day 1", title: "Travel to the Terai & settle in", detail: "Arrive at your lodge with a relaxed afternoon river walk or sunset viewing." },
      { days: "Day 2", title: "Guided wildlife exploration", detail: "Morning safari timing and optional cultural programme in the evening." },
      { days: "Day 3", title: "Unhurried breakfast & return", detail: "Optional short morning birding walk before travelling back." },
    ],
    canArrange: COMMON_ARRANGE,
  },
  {
    slug: "lumbini-quiet-heritage",
    title: "Lumbini, gardens & reflection",
    destination: "Lumbini",
    region: "Nepal",
    suggestedLength: "1–2 days",
    minDays: 1,
    maxDays: 2,
    style: "Sacred heritage",
    mood: "Slow pace",
    image: "./images/lumbini.webp",
    objectPosition: "50% 50%",
    alt: "Maya Devi Temple in Lumbini",
    summary: "A calm visit to the Maya Devi Temple precinct and international monastic zone.",
    description:
      "Designed for travellers seeking spiritual and historical context without crowding the schedule. Works cleanly on its own or paired with Chitwan.",
    bestFor: "Heritage travellers, families, and reflective quiet getaways",
    highlights: [
      "Dedicated time inside the Sacred Garden precinct",
      "Transport arranged across the wide monastic zone",
      "Option to pair smoothly with Chitwan",
      "Practical advice on seasonal heat and timing",
    ],
    itinerary: [
      { days: "Day 1", title: "Arrive & Sacred Garden visit", detail: "Transfer from Bhairahawa airport or highway and visit Maya Devi Temple in softer afternoon light." },
      { days: "Day 2", title: "Monastic zone & onward journey", detail: "Explore selected monasteries at your own pace before departing." },
    ],
    canArrange: COMMON_ARRANGE,
  },
  {
    slug: "dubai-without-the-rush",
    title: "Dubai, sequenced smartly",
    destination: "Dubai",
    region: "Outbound",
    suggestedLength: "4–5 days",
    minDays: 4,
    maxDays: 5,
    style: "City break",
    mood: "City break",
    image: "./images/dubai.webp",
    objectPosition: "50% 45%",
    alt: "Dubai skyline at sunset with Burj Khalifa",
    summary: "Skyline icons, old-city contrast, and a desert evening — grouped sensibly by area.",
    description:
      "Short trips feel much longer when transport time stays low. This sample structure keeps activities clustered logically while leaving breathing room for shopping or rest.",
    bestFor: "Couples, families, and business-plus-leisure travellers",
    highlights: [
      "Hotel shortlist aligned with metro or attraction access",
      "Modern skyline balanced with historic districts",
      "Optional evening desert excursion",
      "Visit visa documentation checklist guidance",
    ],
    itinerary: [
      { days: "Day 1", title: "Arrival & easy evening skyline", detail: "Hotel check-in and relaxed neighbourhood dinner or fountain walk." },
      { days: "Day 2", title: "Old & new city districts", detail: "Group heritage souks and modern landmarks on one logical route." },
      { days: "Day 3", title: "Restful daytime, desert evening", detail: "Unscheduled morning followed by your chosen desert experience." },
      { days: "Days 4–5", title: "Optional attractions & departure", detail: "Customize with family parks, coast time, or shopping before flying home." },
    ],
    canArrange: COMMON_ARRANGE,
  },
  {
    slug: "vietnam-city-to-coast",
    title: "Vietnam, city flavour to coast",
    destination: "Vietnam",
    region: "Outbound",
    suggestedLength: "7–9 days",
    minDays: 7,
    maxDays: 9,
    style: "Food & culture",
    mood: "Food",
    image: "./images/vietnam.webp",
    objectPosition: "50% 50%",
    alt: "Vietnam city waterfront illuminated at dusk",
    summary: "Energetic street food and riverfront neighbourhoods paired with coastal calm.",
    description:
      "Vietnam rewards thoughtful pacing because North, Central, and South weather differs year-round. This sample outline flexes around your dates and flight connections.",
    bestFor: "Food lovers, curious couples, and small groups of friends",
    highlights: [
      "Seasonal routing tailored to your exact travel month",
      "Walkable city neighbourhoods and local cuisine focus",
      "Smooth internal flights or coastal transfers",
      "Clear entry-document checklist before booking",
    ],
    itinerary: [
      { days: "Days 1–2", title: "Settle into city rhythm", detail: "Explore lively districts, local cafés, and street-food stops on foot." },
      { days: "Days 3–4", title: "Culture or river extension", detail: "Add a nearby heritage town or river excursion with realistic transit windows." },
      { days: "Days 5–7", title: "Unwind along the coast", detail: "Slow the tempo with open beach days or light regional excursions." },
      { days: "Days 8–9", title: "Flexible return connection", detail: "Protect a calm final day before your outbound flight home." },
    ],
    canArrange: COMMON_ARRANGE,
  },
];

export type ServiceItem = {
  number: string;
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  description: string;
  points: string[];
  icon: "plane" | "document" | "compass" | "map" | "briefcase" | "headphones";
};

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    slug: "air-ticketing",
    title: "Air ticketing",
    kicker: "Domestic & international",
    summary: "Clear route comparisons that look beyond just the lowest fare.",
    description:
      "We help compare departure timings, baggage allowances, connection windows, and change rules across Nepal domestic routes and international carriers — explaining trade-offs before you pay.",
    points: ["Nepal domestic routes", "Outbound international tickets", "Family & group bookings", "Date-change & refund guidance"],
    icon: "plane",
  },
  {
    number: "02",
    slug: "visit-visa",
    title: "Visit visa assistance",
    kicker: "Documentation & checklists",
    summary: "Structured document checklists shaped around your passport and destination.",
    description:
      "Visa requirements depend on nationality, destination, and purpose of travel. We walk through paperwork, form preparation, and timing considerations clearly; official authorities make the final decision.",
    points: ["Checklist by destination", "Form & document guidance", "Appointment planning support", "Early gap-checking before filing"],
    icon: "document",
  },
  {
    number: "03",
    slug: "tour-packages",
    title: "Tour packages",
    kicker: "Custom & sample-based",
    summary: "Nepal journeys and overseas holidays shaped around your dates.",
    description:
      "Every package starts with a conversation rather than a fixed coach timetable. Hotels, selected transfers, and activities are outlined and agreed before payment completes.",
    points: ["Nepal escapes & trekking", "Bali, Dubai, Vietnam, Thailand & more", "Couple & family pacing", "Clear inclusions in writing"],
    icon: "compass",
  },
  {
    number: "04",
    slug: "destinations-activities",
    title: "Destinations & activities",
    kicker: "Day tours to multi-day",
    summary: "Practical suggestions when you know how you want to feel, not where to go.",
    description:
      "City heritage walks, wildlife safaris, lakeside stays, and outdoor excursions — bundled cleanly into your wider itinerary without overpacking your days.",
    points: ["Day tours & city walks", "Trekking & outdoor routes", "Wildlife & jungle stays", "Tailored add-on activities"],
    icon: "map",
  },
  {
    number: "05",
    slug: "corporate-travel",
    title: "Corporate & business travel",
    kicker: "Office-ready logistics",
    summary: "Responsive coordination when meeting dates shift.",
    description:
      "Flights, hotel stays, and work-trip documentation handled with straightforward invoicing and practical flexibility for teams and delegations.",
    points: ["Staff & delegate bookings", "Hotel & transfer coordination", "Business trip visa guidance", "Clear invoicing support"],
    icon: "briefcase",
  },
  {
    number: "06",
    slug: "travel-support",
    title: "On-trip support",
    kicker: "Before & during travel",
    summary: "A direct contact when schedules, flights, or weather change.",
    description:
      "Travel plans occasionally shift. Having a real Kathmandu desk to message gives you practical options and clear communication until you return home.",
    points: ["Custom itinerary adjustments", "Last-minute logistics help", "Hotel & transfer add-ons", "Direct WhatsApp & phone contact"],
    icon: "headphones",
  },
];

export const DESK_PRINCIPLES = [
  {
    n: "01",
    title: "Built around your dates",
    body: "Solo, couple, family, or office travel — plans flex around your schedule, budget comfort, and pace rather than a fixed departure sheet.",
  },
  {
    n: "02",
    title: "Nepal & outbound together",
    body: "Domestic routes around Kathmandu, Pokhara, Chitwan, Lumbini, and the trails alongside international holiday planning.",
  },
  {
    n: "03",
    title: "One desk for the logistics",
    body: "Flights, visa checklists, hotels, transfers, and activities coordinated in one clear thread instead of five disconnected chats.",
  },
  {
    n: "04",
    title: "Clear inclusions before payment",
    body: "We outline what is included, what is optional, and what depends on supplier rules before you confirm.",
  },
  {
    n: "05",
    title: "Straight talk on trade-offs",
    body: "If a long overnight layover, tight trek schedule, or monsoon month works against your goal, we flag it early.",
  },
  {
    n: "06",
    title: "Human support when plans move",
    body: "Weather turns and flights shift. You reach a real desk in Kathmandu — not an automated ticket loop.",
  },
];

export const BOOKING_STEPS = [
  {
    n: "01",
    title: "Share the basics",
    body: "Destination (or “not sure yet”), rough travel window, traveller count, and what matters most.",
  },
  {
    n: "02",
    title: "Compare workable options",
    body: "We come back with 1–2 practical outlines, timing trade-offs, and clear notes on inclusions.",
  },
  {
    n: "03",
    title: "Confirm before paying",
    body: "Once you approve the route and payment instructions, agreed bookings are locked in writing.",
  },
  {
    n: "04",
    title: "Travel with a contact",
    body: "Keep our desk details handy for schedule changes, questions, or on-trip support until home.",
  },
];

export const FAQS = [
  {
    q: "How do I book a trip with Wander Travels & Tours?",
    a: "Share your destination (or travel idea), approximate dates, number of travellers, and rough budget comfort. We reply with workable options and clear inclusion notes, then confirm once you approve the plan and payment terms.",
  },
  {
    q: "Do you arrange both Nepal trips and international holidays?",
    a: "Yes. We assist with Nepal itineraries (Kathmandu Valley, Pokhara, Chitwan, Lumbini, day tours, and trekking) alongside outbound holidays to Bali, Dubai, Vietnam, Thailand, Singapore, Malaysia, Türkiye, and similar destinations.",
  },
  {
    q: "Can you help with just air tickets or visit visa guidance?",
    a: "Yes — you do not need to book a complete package. We assist with domestic and international air ticketing as well as visit visa document checklists and application guidance. Requirements vary by passport nationality.",
  },
  {
    q: "How far in advance should I reach out?",
    a: "For regular travel periods, 3–6 weeks ahead gives comfortable choices — and earlier around major festivals or peak trekking seasons. Last-minute requests are sometimes workable depending on live availability.",
  },
  {
    q: "Are the journeys on this website fixed packages with set prices?",
    a: "No. They are illustrative sample routes designed to help start a conversation. Length, hotel category, transport, and experiences are tailored to your dates, group size, and current availability in a personalised quote.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Payments are typically handled via bank transfer or other local methods agreed at booking. Written instructions are shared prior to final confirmation.",
  },
  {
    q: "What happens if my travel plans change?",
    a: "Changes depend on airline, hotel, and local supplier rules. We outline available options and any applicable supplier fees before making modifications.",
  },
];

export type TravelNote = {
  slug: string;
  number: string;
  category: string;
  readTime: string;
  title: string;
  standfirst: string;
  image: string;
  objectPosition: string;
  sections: { heading: string; body: string; bullets?: string[] }[];
};

export const TRAVEL_NOTES: TravelNote[] = [
  {
    slug: "better-first-travel-brief",
    number: "01",
    category: "Planning",
    readTime: "4 min read",
    title: "The five details that get you a much better travel quote",
    standfirst:
      "“How much for Bali?” is tough to answer meaningfully. A little context lets a travel desk recommend options you will genuinely want to book.",
    image: "./images/himalayan-trail.webp",
    objectPosition: "50% 60%",
    sections: [
      {
        heading: "Share dates — and note if they can move",
        body: "Even a day or two of flexibility can noticeably change available flight routes, layover quality, and hotel choices.",
      },
      {
        heading: "Count every traveller honestly",
        body: "Include adults, children (with ages), and any elder travellers so room setups, transport pace, and entry rules are accurate from day one.",
        bullets: ["Preferred room count", "Children’s ages at travel time", "Mobility, altitude, or dietary needs"],
      },
      {
        heading: "State a comfort level instead of “cheapest”",
        body: "Knowing whether you prioritise central location, private transfers, calmer mornings, or lean value avoids irrelevant back-and-forth.",
      },
      {
        heading: "Describe your ideal day",
        body: "You do not need a country picked out. Mention what feels like a good holiday: hills, food, wildlife, city energy, or quiet rest.",
      },
      {
        heading: "Put non-negotiables first",
        body: "Direct flights only, vegetarian meals, a specific neighbourhood, or a must-see site — listing those up front keeps everything else flexible.",
      },
    ],
  },
  {
    slug: "flight-layover-tradeoffs",
    number: "02",
    category: "Flights",
    readTime: "3 min read",
    title: "Why the lowest airfare is not always the easiest journey",
    standfirst:
      "Fare matters — so do arrival hour, connection length, baggage rules, and what happens if the first leg runs late.",
    image: "./images/dubai.webp",
    objectPosition: "50% 45%",
    sections: [
      {
        heading: "Compare the full travel day",
        body: "A saving that leaves you landing at 2 AM or waiting overnight in an airport often costs a lost holiday day and extra transport/hotel spend.",
      },
      {
        heading: "Check how tickets are connected",
        body: "Ask whether bags are checked through, whether airport changes are involved, and whether your passport requires a transit visa.",
        bullets: ["Single ticket vs. separate bookings", "Checked baggage allowance", "Transit visa rules by nationality"],
      },
      {
        heading: "Match routing to who is flying",
        body: "A solo traveller handles tight connections far differently than parents travelling with young children or older relatives.",
      },
    ],
  },
  {
    slug: "visa-file-essentials",
    number: "03",
    category: "Visas",
    readTime: "4 min read",
    title: "Start a visit visa conversation with these four facts",
    standfirst:
      "Rules shift regularly and vary sharply by nationality. Starting with the right context prevents wasted effort.",
    image: "./images/vietnam.webp",
    objectPosition: "50% 50%",
    sections: [
      {
        heading: "Your passport & validity",
        body: "Share your nationality and check remaining passport validity early. Rules for one passport do not apply to another.",
      },
      {
        heading: "Exact purpose & dates",
        body: "Tourism, family visits, and business travel often carry different documentation checklists and entry counts.",
        bullets: ["Intended length of stay", "Single vs. multiple entry", "Any transit stops"],
      },
      {
        heading: "Leave realistic lead time",
        body: "Appointment availability and embassy processing times fluctuate. Rely on official embassy or immigration guidance for final rules.",
      },
    ],
  },
  {
    slug: "nepal-timing-notes",
    number: "04",
    category: "Nepal",
    readTime: "5 min read",
    title: "Matching Nepal destinations to your travel window",
    standfirst:
      "Clear mountain views, comfortable Lowland safaris, and lively city days each shine in different seasons.",
    image: "./images/kathmandu-valley.webp",
    objectPosition: "50% 50%",
    sections: [
      {
        heading: "Hills & high trails",
        body: "Spring (March–May) and Autumn (September–November) generally offer the most settled conditions and mountain visibility, though weather is never guaranteed.",
      },
      {
        heading: "Chitwan & Lumbini",
        body: "Cooler months (October–March) feel far more comfortable for wildlife excursions and walking through open sacred gardens than peak summer heat.",
      },
      {
        heading: "Kathmandu & Pokhara flexibility",
        body: "Both work across most of the year if your itinerary leaves room for occasional cloud cover or rain showers.",
      },
    ],
  },
];

export const BUILDER_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
  "Flexible / unsure",
];

export const BUILDER_PARTIES = [
  "Just me",
  "Couple",
  "Family with kids",
  "Family with elders",
  "Friends group",
  "Office / corporate team",
];

export const BUILDER_STYLES = [
  "Mountains & trekking",
  "Culture & heritage",
  "Wildlife & nature",
  "Lakeside & slow pace",
  "Beach & coast",
  "Food & local lanes",
  "City break",
  "Family-friendly pace",
  "Flights or visa only",
];

export const COMFORT_TIERS = [
  { key: "lean", label: "Value-minded", hint: "Practical stays and careful spending" },
  { key: "balanced", label: "Balanced", hint: "Comfortable mid-range & smooth transfers" },
  { key: "comfort", label: "Comfort-led", hint: "Upgraded stays & private pacing" },
  { key: "advise", label: "Advise me", hint: "Suggest what fits this destination" },
] as const;
