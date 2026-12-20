import { published } from "./types";

const DEFAULT_SITE_URL = "https://accesslineconsultancy.com";
const PHONE_E164 = "254727684443";
const phoneDisplay = `+${PHONE_E164.slice(0, 3)} ${PHONE_E164.slice(3, 6)} ${PHONE_E164.slice(6, 9)} ${PHONE_E164.slice(9)}`;

export const site = {
  name: "Accessline Consultancy Limited",
  legalName: "Accessline Consultancy Limited",
  shortName: "Accessline",
  tagline: "Lead the change.",
  positioning: "Nairobi PR and brand strategy consultancy.",
  description:
    "Nairobi PR and strategic communications agency. Media relations, brand strategy, SBCC, research and events for organisations across Africa.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, ""),
  locale: "en_KE",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@accesslineconsultancy.com",
  phone: phoneDisplay,
  phoneHref: `tel:+${PHONE_E164}`,
  whatsapp: `https://wa.me/${PHONE_E164}`,
  address: {
    street: "10th Floor, Ecobank Towers",
    locality: "Nairobi",
    country: "KE",
    countryName: "Kenya",
  },
  calUrl: process.env.NEXT_PUBLIC_CAL_URL || undefined,
  socials: {} as Partial<Record<"linkedin" | "x" | "instagram" | "facebook", string>>,
} as const;

export const sampleFacts = published([{ foundingYear: 2012, sample: true }])[0];

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", mega: true },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export const stats = published([
  { value: 12, suffix: "+", label: "Years shaping African narratives", sample: true },
  { value: 150, suffix: "+", label: "Campaigns delivered", sample: true },
  { value: 9, suffix: "", label: "Sectors served", sample: true },
  { value: 14, suffix: "", label: "Countries reached", sample: true },
]);

export const approach = [
  { title: "Listen", body: "We audit the audience, the media landscape, and the surrounding noise to uncover the truth worth telling." },
  { title: "Frame", body: "We build the core strategy, message architecture, and measurable objectives before producing a single asset." },
  { title: "Mobilise", body: "We orchestrate earned media, owned platforms, and community channels so every voice reinforces the same purpose." },
  { title: "Measure", body: "We report on the outcomes that matter to leadership, tracking public trust, media sentiment, behaviour, and commercial growth." },
] as const;

export const servicePillars = [
  { id: "reputation", label: "Reputation and Strategy", slugs: ["pr-media-relations", "strategic-communications", "strategic-planning", "business-development"] },
  { id: "behaviour", label: "Behaviour, Research and Evidence", slugs: ["sbcc", "research-market-intelligence", "monitoring-evaluation-learning"] },
  { id: "experience", label: "Experience, Creative and Capability", slugs: ["events", "creative-multimedia", "capacity-building-training"] },
] as const;
