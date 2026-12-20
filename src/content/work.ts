import { published, type CaseStudy, type ClientLogo, type Testimonial } from "./types";

/**
 * Illustrative programme structures. Client names, permissions and audited metrics
 * are withheld until Accessline leadership confirms them.
 */
const allCaseStudies: CaseStudy[] = [
  {
    slug: "national-immunisation-drive",
    client: "Illustrative health programme",
    title: "Closing the immunisation gap across twelve counties",
    summary: "Formative caregiver research, local-language radio drama, and community health promoter toolkits designed to rebuild household confidence in routine immunisation.",
    services: ["sbcc", "research-market-intelligence", "creative-multimedia"],
    industry: "health",
    year: 2024,
    challenge: "Uptake of routine immunisation had stalled in hard-to-reach counties, driven by misinformation, distance and low trust in facilities.",
    approach: [
      "Formative research with caregivers and community health promoters across the target counties.",
      "Co-created radio dramas and community dialogues in local languages.",
      "Equipped community health promoters with conversation toolkits.",
    ],
    metrics: [],
    publicationStatus: "Illustrative case structure awaiting verified client name and audited county uptake figures before live launch.",
  },
  {
    slug: "fintech-market-entry",
    client: "Illustrative financial services launch",
    title: "Building market trust for a new East African entrant",
    summary: "Launch media relations, tier-one business press briefings, and regulator roundtables positioning a challenger financial services provider around practical inclusion outcomes in Kenya.",
    services: ["pr-media-relations", "strategic-communications", "events"],
    industry: "financial-services",
    year: 2023,
    challenge: "A well-capitalised financial services entrant needed credibility with regulators, business editors and everyday savers.",
    approach: [
      "Narrative and message house built around financial inclusion outcomes.",
      "Exclusive launch briefings with tier-one business media.",
      "Executive thought-leadership programme and regulator roundtables.",
    ],
    metrics: [],
    publicationStatus: "Illustrative case structure awaiting verified client name, earned coverage audit, and sentiment benchmarks before live launch.",
  },
  {
    slug: "county-climate-dialogues",
    client: "Illustrative public sector programme",
    title: "County climate dialogues grounded in local accountability",
    summary: "Plain-language narrative framing, facilitated county forums, and media accountability tracking that bridged technical national climate policy with community priorities.",
    services: ["strategic-communications", "events", "capacity-building-training"],
    industry: "environment-sustainability",
    year: 2024,
    challenge: "County climate action plans were technically sound but unknown to the communities expected to implement them.",
    approach: [
      "Plain-language summaries and visual explainers of county plans.",
      "Facilitated ward-level dialogues with farmers, youth and women's groups.",
      "Trained county communication officers to sustain engagement.",
    ],
    metrics: [],
    publicationStatus: "Illustrative case structure awaiting verified client name, attendance records, and policy adoption figures before live launch.",
  },
];

export const caseStudies = published(allCaseStudies);
export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

export const testimonials: Testimonial[] = published([
  { quote: "Accessline understood our audiences better than we did. Coverage, sentiment and enquiries all moved in the same quarter.", author: "Head of Corporate Affairs", role: "Corporate Affairs", organisation: "Regional bank", sample: true },
  { quote: "Rigorous, culturally fluent and fast. They turned a complex programme into a story donors and communities both believed.", author: "Country Director", role: "Leadership", organisation: "International NGO", sample: true },
  { quote: "Our spokespeople went from dreading interviews to asking for them.", author: "Communications Manager", role: "Communications", organisation: "Public agency", sample: true },
]);

export const clientLogos: ClientLogo[] = published([
  { name: "Partner One", sample: true },
  { name: "Partner Two", sample: true },
  { name: "Partner Three", sample: true },
  { name: "Partner Four", sample: true },
  { name: "Partner Five", sample: true },
  { name: "Partner Six", sample: true },
]);
