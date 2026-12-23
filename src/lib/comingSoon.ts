// Features that are planned but not in the product yet. Each gets a "coming soon" page at
// /coming-soon/<slug> (linked from the navigation's Product menu). Keep the wording to intent only:
// no dates, no region lists, no promises about how it works until it is built.
import { Globe, Sparkles, type LucideIcon } from "lucide-react";

export interface ComingSoonFeature {
  slug: string;
  name: string;
  icon: LucideIcon;
  /** Page headline. */
  heading: string;
  /** One or two sentences under the headline. */
  lead: string;
  /** What we are aiming for, as short statements. */
  aims: { title: string; text: string }[];
  metaDescription: string;
}

export const COMING_SOON: ComingSoonFeature[] = [
  {
    slug: "ai-search",
    name: "AI Search",
    icon: Sparkles,
    heading: "Find any file by describing it",
    lead: "We're building search that goes beyond file names, so you can find the file you mean without remembering what you called it.",
    aims: [
      { title: "Search in your own words", text: "Describe what you're looking for instead of guessing the name or the folder." },
      { title: "Less digging", text: "Spend less time browsing folders and more time on the work the file is for." },
      { title: "Built into your drive", text: "It would work on the files you already store, with nothing extra to set up." },
    ],
    metaDescription: "AI Search is coming to ToteDrive: find files by describing them. Get in touch to hear when it's ready.",
  },
  {
    slug: "store-in-a-selected-region",
    name: "Store in a selected region",
    icon: Globe,
    heading: "Choose where your files are stored",
    lead: "We're working on letting you pick the region your files live in, for teams that care where their data sits.",
    aims: [
      { title: "You pick the region", text: "Choose the place your files are stored instead of leaving it to us." },
      { title: "Closer to your people", text: "Keep files near the team and the clients who use them." },
      { title: "Still one price", text: "The aim is to keep ToteDrive's pay-for-what-you-store pricing as it is." },
    ],
    metaDescription:
      "Choosing the region your files are stored in is coming to ToteDrive. Get in touch to hear when it's ready.",
  },
];

export const comingSoonPath = (slug: string) => `/coming-soon/${slug}`;
export const getComingSoon = (slug: string) => COMING_SOON.find((f) => f.slug === slug);
