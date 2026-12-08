export const site = {
  name: "TRAVELGEARS",
  tagline: "Just feel it.",
  founded: "2021",
  phoneDisplay: "076 27 500 30",
  phoneIntl: "+94 76 275 0030",
  phoneTel: "+94762750030",
  whatsapp: "94762750030",
  email: "hello@travelgears.lk",
  address: "No 34, Kahawatta, Rathnapura 70150, Sri Lanka",
  shortAddress: "Kahawatta, Rathnapura",
  hours: "Open daily · 4:00 AM — 10:00 PM",
  coords: "6.5661° N · 80.5710° E",
  maps: "https://www.google.com/maps/search/?api=1&query=Travelgears+Kahawatta+Rathnapura",
  stats: {
    community: "81K",
    recommendations: "142",
    subscribers: "17.6K",
    films: "225",
    since: "2021",
  },
  socials: {
    facebook: "https://www.facebook.com/travelgears21",
    instagram: "https://www.instagram.com/travel_gears_/",
    youtube: "https://www.youtube.com/@travelgears",
    tiktok: "https://www.tiktok.com/@travel_gears",
    whatsappGroup: "https://chat.whatsapp.com/CWo0yixyttr6qgrsZ4Dt0v",
  },
} as const;

export function wa(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type Activity = "Camp" | "Hike" | "Climb" | "Water" | "Ride" | "Escapes";

export type NavGroup = {
  label: string;
  href: string;
  blurb: string;
  items: { label: string; href: string }[];
  feature: {
    image: string;
    title: string;
    meta: string;
    href: string;
  };
};

export const primaryNav: NavGroup[] = [
  {
    label: "Camp",
    href: "#gear",
    blurb: "Tents, sleep systems and everything that makes a night outside feel easy.",
    items: [
      { label: "Tents & shelters", href: "#gear" },
      { label: "Sleeping systems", href: "#gear" },
      { label: "Camp kitchen", href: "#gear" },
      { label: "Furniture & comfort", href: "#gear" },
      { label: "All camping gear", href: "#gear" },
    ],
    feature: {
      image: "/assets/cat-camping.jpg",
      title: "Camp, properly",
      meta: "From 2-person weekends to full crew camps",
      href: "#gear",
    },
  },
  {
    label: "Hike",
    href: "#gear",
    blurb: "Light loads, sure footing and layers that handle a Sri Lankan afternoon.",
    items: [
      { label: "Daypacks & trekkers", href: "#gear" },
      { label: "Trail footwear", href: "#gear" },
      { label: "Trekking poles", href: "#gear" },
      { label: "Hydration", href: "#gear" },
      { label: "All hiking gear", href: "#gear" },
    ],
    feature: {
      image: "/assets/cat-hiking.jpg",
      title: "Take the high road",
      meta: "Tea country, mist and 18 switchbacks",
      href: "#gear",
    },
  },
  {
    label: "Climb",
    href: "#gear",
    blurb: "Ropes, helmets and packs for the rock — checked, coiled and ready.",
    items: [
      { label: "Ropes & harnesses", href: "#gear" },
      { label: "Helmets", href: "#gear" },
      { label: "Climbing packs", href: "#gear" },
      { label: "Belay & safety", href: "#gear" },
      { label: "All climbing gear", href: "#gear" },
    ],
    feature: {
      image: "/assets/cat-climbing.jpg",
      title: "Up is a direction",
      meta: "Guided lines and rental rack",
      href: "#gear",
    },
  },
  {
    label: "Water",
    href: "#gear",
    blurb: "Dry bags, shells and quick-dry layers for the island's wettest days.",
    items: [
      { label: "Dry bags", href: "#gear" },
      { label: "Rain shells", href: "#gear" },
      { label: "Quick-dry layers", href: "#gear" },
      { label: "Waterfall kits", href: "#gear" },
      { label: "All water gear", href: "#gear" },
    ],
    feature: {
      image: "/assets/cat-waterfalls.jpg",
      title: "Chase the falls",
      meta: "The monsoon edit, tested in Ella",
      href: "#rain-week",
    },
  },
  {
    label: "Ride",
    href: "#gear",
    blurb: "Bikepacking bags, repair kits and the small things that save a long ride.",
    items: [
      { label: "Bikepacking bags", href: "#gear" },
      { label: "Repair kits", href: "#gear" },
      { label: "Helmets", href: "#gear" },
      { label: "Ride layers", href: "#gear" },
      { label: "All ride gear", href: "#gear" },
    ],
    feature: {
      image: "/assets/cat-cycling.jpg",
      title: "Two wheels, no plan",
      meta: "Hill country loops from Kahawatta",
      href: "#gear",
    },
  },
  {
    label: "Escapes",
    href: "#escapes",
    blurb: "Guided overnights and private camps, put together by people who go often.",
    items: [
      { label: "Scheduled escapes", href: "#escapes" },
      { label: "Private camps", href: "#escapes" },
      { label: "Hawagala — The Last Chapter", href: "#escapes" },
      { label: "La Vista waterfall camp", href: "#escapes" },
      { label: "Talk to a guide", href: "#support" },
    ],
    feature: {
      image: "/assets/promo-night-camp.jpg",
      title: "The night is the point",
      meta: "Next escape · Hawagala, Dec 26–27",
      href: "#escapes",
    },
  },
];

export const secondaryNav: NavGroup[] = [
  {
    label: "Tents & shelters",
    href: "#gear",
    blurb: "Dome tents, expedition rigs, fly sheets and ground protection.",
    items: [
      { label: "2-person tents", href: "#gear" },
      { label: "4-person tents", href: "#gear" },
      { label: "Group shelters", href: "#gear" },
      { label: "Ground sheets", href: "#gear" },
    ],
    feature: {
      image: "/assets/product-tent.jpg",
      title: "Ridge 2P Tent",
      meta: "Rent from LKR 1,800 / day",
      href: "#gear",
    },
  },
  {
    label: "Packs & carry",
    href: "#gear",
    blurb: "Daypacks to expedition haulers — fitted before you leave the store.",
    items: [
      { label: "Daypacks", href: "#gear" },
      { label: "40–50L packs", href: "#gear" },
      { label: "55L and up", href: "#gear" },
      { label: "Rain covers", href: "#gear" },
    ],
    feature: {
      image: "/assets/product-pack.jpg",
      title: "Cloudline 45L",
      meta: "Rent from LKR 1,200 / day",
      href: "#gear",
    },
  },
  {
    label: "Sleep systems",
    href: "#gear",
    blurb: "Mats, pillows and liners for cold ridges and warm coasts.",
    items: [
      { label: "Sleeping mats", href: "#gear" },
      { label: "Pillows", href: "#gear" },
      { label: "Liners", href: "#gear" },
      { label: "Sleep bundles", href: "#gear" },
    ],
    feature: {
      image: "/assets/product-sleep.jpg",
      title: "Sleep System",
      meta: "Rent from LKR 1,100 / day",
      href: "#gear",
    },
  },
  {
    label: "Camp kitchen",
    href: "#gear",
    blurb: "Stoves, cook sets and the coffee kit that makes a wet morning better.",
    items: [
      { label: "Stoves & fuel", href: "#gear" },
      { label: "Cook sets", href: "#gear" },
      { label: "Coffee & tea", href: "#gear" },
      { label: "Cool boxes", href: "#gear" },
    ],
    feature: {
      image: "/assets/product-lantern.jpg",
      title: "Camp essentials",
      meta: "The small things that matter",
      href: "#gear",
    },
  },
  {
    label: "Apparel",
    href: "#rain-week",
    blurb: "Shells, layers and trail-ready clothing for every kind of weather.",
    items: [
      { label: "Rain shells", href: "#rain-week" },
      { label: "Insulation", href: "#rain-week" },
      { label: "Base layers", href: "#rain-week" },
      { label: "Trail trousers", href: "#rain-week" },
    ],
    feature: {
      image: "/assets/rain-orange.jpg",
      title: "The rain edit",
      meta: "Stay dry, stay out",
      href: "#rain-week",
    },
  },
  {
    label: "Footwear",
    href: "#gear",
    blurb: "Grip for tea-field mud, wet rock and long descents.",
    items: [
      { label: "Trail boots", href: "#gear" },
      { label: "Approach shoes", href: "#gear" },
      { label: "Camp sandals", href: "#gear" },
      { label: "Socks", href: "#gear" },
    ],
    feature: {
      image: "/assets/product-boot-trail.jpg",
      title: "Trail Boot",
      meta: "Rent from LKR 750 / day",
      href: "#gear",
    },
  },
  {
    label: "Lighting",
    href: "#gear",
    blurb: "Lanterns, head torches and power for after the sun drops.",
    items: [
      { label: "Lanterns", href: "#gear" },
      { label: "Head torches", href: "#gear" },
      { label: "Power banks", href: "#gear" },
      { label: "Camp lights", href: "#gear" },
    ],
    feature: {
      image: "/assets/product-lantern.jpg",
      title: "Hanging Lantern",
      meta: "Rent from LKR 450 / day",
      href: "#gear",
    },
  },
  {
    label: "The rain edit",
    href: "#rain-week",
    blurb: "Our monsoon shortlist — the pieces we reach for when the clouds drop.",
    items: [
      { label: "Waterproof shells", href: "#rain-week" },
      { label: "Dry bags", href: "#rain-week" },
      { label: "Tent upgrades", href: "#rain-week" },
      { label: "Wet-weather bundles", href: "#rain-week" },
    ],
    feature: {
      image: "/assets/rain-tea.jpg",
      title: "Rain week ready",
      meta: "A short list for a long monsoon",
      href: "#rain-week",
    },
  },
];

export const benefits = [
  {
    icon: "truck",
    title: "Island-wide delivery",
    copy: "From Colombo to the hills in 2–4 working days.",
  },
  {
    icon: "repeat",
    title: "Rent or own",
    copy: "Daily rates on the kit you only need once a year.",
  },
  {
    icon: "shield",
    title: "Trail-tested",
    copy: "Every piece earns its place on our own escapes.",
  },
  {
    icon: "compass",
    title: "Real advice",
    copy: "Message a guide, not a chatbot. We answer.",
  },
  {
    icon: "clock",
    title: "Open every day",
    copy: "4 AM starts? We are already up in Kahawatta.",
  },
];

export type Category = {
  id: string;
  index: string;
  title: string;
  line: string;
  activity: Activity;
  image: string;
  count: string;
};

export const categories: Category[] = [
  {
    id: "camping",
    index: "01",
    title: "Camping",
    line: "Pitch, sleep, repeat",
    activity: "Camp",
    image: "/assets/cat-camping.jpg",
    count: "42 pieces",
  },
  {
    id: "hiking",
    index: "02",
    title: "Hiking",
    line: "Miles of tea country",
    activity: "Hike",
    image: "/assets/cat-hiking.jpg",
    count: "31 pieces",
  },
  {
    id: "climbing",
    index: "03",
    title: "Climbing",
    line: "Up is a direction",
    activity: "Climb",
    image: "/assets/cat-climbing.jpg",
    count: "18 pieces",
  },
  {
    id: "waterfalls",
    index: "04",
    title: "Waterfalls",
    line: "Chase the cold water",
    activity: "Water",
    image: "/assets/cat-waterfalls.jpg",
    count: "24 pieces",
  },
  {
    id: "cycling",
    index: "05",
    title: "Cycling",
    line: "Two wheels, no plan",
    activity: "Ride",
    image: "/assets/cat-cycling.jpg",
    count: "16 pieces",
  },
  {
    id: "escapes",
    index: "06",
    title: "Escapes",
    line: "Sleep somewhere new",
    activity: "Escapes",
    image: "/assets/cat-escapes.jpg",
    count: "Guided",
  },
];

export type Product = {
  id: string;
  name: string;
  subtitle: string;
  category: Activity[];
  label: Activity;
  price: number;
  image: string;
  badge?: string;
  position?: string;
};

export const products: Product[] = [
  {
    id: "cloudline-45",
    name: "Cloudline 45L",
    subtitle: "Trekking pack · rain cover included",
    category: ["Hike", "Climb", "Ride"],
    label: "Hike",
    price: 1200,
    image: "/assets/product-pack.jpg",
    badge: "Staff pick",
    position: "center 48%",
  },
  {
    id: "ridge-2p",
    name: "Ridge 2P Tent",
    subtitle: "Two-person dome · 3-season",
    category: ["Camp", "Escapes"],
    label: "Camp",
    price: 1800,
    image: "/assets/product-tent.jpg",
    badge: "Most booked",
    position: "center 55%",
  },
  {
    id: "monsoon-shell",
    name: "Monsoon Shell",
    subtitle: "Packable rain layer · unisex",
    category: ["Water", "Ride", "Hike"],
    label: "Water",
    price: 950,
    image: "/assets/product-shell.jpg",
    badge: "Rain edit",
    position: "center 42%",
  },
  {
    id: "trail-boot",
    name: "Highland Boot",
    subtitle: "Waterproof leather · vibram grip",
    category: ["Hike", "Climb", "Water"],
    label: "Hike",
    price: 750,
    image: "/assets/product-boot-trail.jpg",
    position: "center 58%",
  },
  {
    id: "sleep-system",
    name: "Sleep System",
    subtitle: "Mat, pillow and liner · bundled",
    category: ["Camp", "Escapes"],
    label: "Camp",
    price: 1100,
    image: "/assets/product-sleep.jpg",
    badge: "Bundle",
    position: "center 52%",
  },
  {
    id: "hanging-lantern",
    name: "Hanging Lantern",
    subtitle: "Warm light · 40-hour burn",
    category: ["Camp", "Escapes", "Climb"],
    label: "Camp",
    price: 450,
    image: "/assets/product-lantern.jpg",
    position: "center 50%",
  },
];

export const productFilters: { label: string; value: Activity | "All" }[] = [
  { label: "All gear", value: "All" },
  { label: "Camp", value: "Camp" },
  { label: "Hike", value: "Hike" },
  { label: "Climb", value: "Climb" },
  { label: "Water", value: "Water" },
  { label: "Ride", value: "Ride" },
  { label: "Escapes", value: "Escapes" },
];

export const campaignCards = [
  {
    id: "shell",
    index: "01",
    kicker: "The shell edit",
    title: "Stay dry. Stay out.",
    copy: "Packable layers that shrug off a Kandy afternoon and still fit in the lid of your pack.",
    cta: "Shop rain shells",
    href: "#gear",
    image: "/assets/rain-orange.jpg",
    position: "center 42%",
    tone: "dark" as const,
  },
  {
    id: "tea",
    index: "02",
    kicker: "Tea country",
    title: "Wet, wild, worth it.",
    copy: "Mist on the ridges, colour in the fields. The highlands do not close for rain.",
    cta: "Explore the highlands",
    href: "#escapes",
    image: "/assets/rain-tea.jpg",
    position: "center 48%",
    tone: "light" as const,
  },
];

export const escapes = [
  {
    index: "01",
    title: "Hawagala — The Last Chapter",
    meta: "Matale · Dec 26–27 · 2D / 1N",
    price: "LKR 7,999",
    note: "per person",
    message:
      "Hi Travelgears! I'd like to book Hawagala — The Last Chapter (Dec 26–27). Can you share availability and the next steps?",
  },
  {
    index: "02",
    title: "La Vista — Waterfall Camp",
    meta: "Rathnapura hills · Dates on request",
    price: "On request",
    note: "small group",
    message:
      "Hi Travelgears! I'm interested in La Vista — the waterfall camping escape. What dates are coming up and what's included?",
  },
  {
    index: "03",
    title: "Your own wild — private camp",
    meta: "Anywhere we can pitch · 6–40 people",
    price: "Let's talk",
    note: "custom escape",
    message:
      "Hi Travelgears! I'd like to plan a private camping escape. Here's what I have in mind:",
  },
];

export const footerColumns = [
  {
    title: "Shop",
    links: [
      { label: "Camping", href: "#categories" },
      { label: "Hiking", href: "#categories" },
      { label: "Climbing", href: "#categories" },
      { label: "Waterfalls", href: "#categories" },
      { label: "Cycling", href: "#categories" },
      { label: "Guided escapes", href: "#escapes" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact us", href: `https://wa.me/${site.whatsapp}` },
      { label: "Delivery & returns", href: "#support" },
      { label: "Gear care", href: "#support" },
      { label: "Rental FAQ", href: "#support" },
      { label: "Size & fit", href: "#support" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our story", href: "#story" },
      { label: "The guides", href: "#story" },
      { label: "Field notes", href: "#escapes" },
      { label: "Community", href: site.socials.whatsappGroup },
      { label: "Careers", href: `https://wa.me/${site.whatsapp}` },
    ],
  },
];

export const searchSuggestions = [
  "Tents",
  "Rain shell",
  "Sleep system",
  "Hawagala",
  "Backpack",
];

export const marqueeItems = [
  "Rent the gear",
  "Find the trail",
  "Sleep outside",
  "Just feel it",
  "81K strong",
  "Kahawatta · Sri Lanka",
];
