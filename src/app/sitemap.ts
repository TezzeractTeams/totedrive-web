import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { COMPETITORS, comparisonPath } from "@/lib/comparison";
import { SOLUTIONS, solutionPath } from "@/lib/solutions";
import { PRODUCT_PAGES } from "@/lib/product";
import { TEAMS, teamPath } from "@/lib/teams";
import { INDUSTRIES, industryPath } from "@/lib/industries";
import { LEGAL_DOCS, LEGAL_DRAFT } from "@/lib/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/pricing", "/contact", "/waitlist", "/company", "/features", "/solutions",
    ...COMPETITORS.map((c) => comparisonPath(c.slug)),
    ...SOLUTIONS.map((s) => solutionPath(s.slug)),
    ...PRODUCT_PAGES.map((p) => `/product/${p.slug}`),
    ...TEAMS.map((t) => teamPath(t.slug)),
    ...INDUSTRIES.map((p) => industryPath(p.slug)),
    // Listed once approved; until then they're marked noindex.
    ...(LEGAL_DRAFT ? [] : LEGAL_DOCS.map((d) => `/${d.slug}`)),
  ];
  const lastModified = new Date();
  return paths.map((path) => ({ url: new URL(path, SITE_URL).toString(), lastModified }));
}
