// The main navigation's two menus. Each item is its own link: when a page is built for an item,
// change its href here and the navbar (desktop panel and phone menu) follows.

import {
  Archive,
  Briefcase,
  Building2,
  Clapperboard,
  CodeXml,
  Cpu,
  DraftingCompass,
  FolderTree,
  Globe,
  GraduationCap,
  HardDriveUpload,
  Laptop,
  Megaphone,
  Newspaper,
  Palette,
  Settings2,
  Share2,
  Sparkles,
  Store,
  TrendingUp,
  UserRound,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  icon?: LucideIcon;
  href: string;
  /** Shows a "Soon" tag: the feature is planned but not in the product yet. */
  soon?: boolean;
}

export interface NavGroup {
  heading: string;
  items: NavItem[];
}

export interface NavMenu {
  id: "product" | "solutions";
  label: string;
  /** If set, clicking the menu's name goes here (the dropdown still opens on hover). */
  href?: string;
  groups: NavGroup[];
}

export const NAV_MENUS: NavMenu[] = [
  {
    id: "product",
    label: "Product",
    href: "/features",
    groups: [
      {
        heading: "Use cases",
        items: [
          { label: "Store large files", icon: HardDriveUpload, href: "/solutions/send-large-files" },
          { label: "Share files", icon: Share2, href: "/product/share-files" },
          { label: "Archive old files", icon: Archive, href: "/solutions/file-archive-storage" },
        ],
      },
      {
        heading: "Features",
        items: [
          { label: "AI Search", icon: Sparkles, href: "/coming-soon/ai-search", soon: true },
          { label: "Store in a selected region", icon: Globe, href: "/coming-soon/store-in-a-selected-region", soon: true },
          { label: "Collaborate", icon: Users, href: "/product/collaborate" },
          { label: "Organize", icon: FolderTree, href: "/product/organize" },
        ],
      },
      {
        heading: "Compare",
        items: [
          { label: "vs OneDrive", href: "/features/tote-vs-onedrive" },
          { label: "vs Google Drive", href: "/features/tote-vs-google-drive" },
          { label: "vs Dropbox", href: "/features/tote-vs-dropbox" },
          { label: "vs WeTransfer", href: "/features/tote-vs-wetransfer" },
          { label: "vs Mega", href: "/features/tote-vs-mega" },
        ],
      },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    groups: [
      {
        heading: "Teams",
        items: [
          { label: "Creative", icon: Palette, href: "/solutions/teams/creative" },
          { label: "Production", icon: Clapperboard, href: "/solutions/teams/production" },
          { label: "Marketing", icon: Megaphone, href: "/solutions/teams/marketing" },
          { label: "Operations", icon: Settings2, href: "/solutions/teams/operations" },
          { label: "Sales", icon: TrendingUp, href: "/solutions/teams/sales" },
          { label: "Technology", icon: Cpu, href: "/solutions/teams/technology" },
          { label: "Development / IT", icon: CodeXml, href: "/solutions/teams/it" },
          { label: "HR", icon: UserRound, href: "/solutions/teams/hr" },
        ],
      },
      {
        heading: "Industries",
        items: [
          { label: "Technology", icon: Cpu, href: "/solutions/industries/technology" },
          { label: "Creative", icon: Palette, href: "/solutions/creative-studios" },
          { label: "Media", icon: Newspaper, href: "/solutions/industries/media" },
          { label: "AV Production", icon: Video, href: "/solutions/industries/av-production" },
          { label: "Professional Services", icon: Briefcase, href: "/solutions/industries/professional-services" },
          { label: "Education", icon: GraduationCap, href: "/solutions/industries/education" },
          { label: "Construction / Architecture", icon: DraftingCompass, href: "/solutions/architecture-construction" },
        ],
      },
      {
        heading: "Who it's for",
        items: [
          { label: "Small business", icon: Store, href: "/solutions/small-business" },
          { label: "Freelancers", icon: Laptop, href: "/solutions/freelancers" },
          { label: "Enterprise", icon: Building2, href: "/solutions/enterprise" },
        ],
      },
    ],
  },
];

/** Plain links in the top bar, in order around the two menus. */
export const NAV_LINKS = {
  before: [{ label: "Home", href: "/" }],
  between: [{ label: "Pricing", href: "/pricing" }],
  after: [
    { label: "Company", href: "/company" },
    { label: "Contact", href: "/contact" },
  ],
};
