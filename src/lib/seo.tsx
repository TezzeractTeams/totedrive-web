import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// Helpers shared by pages that set their own search and social tags.

/** Title, description, canonical link and Open Graph / Twitter tags for a page at `path`. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** A breadcrumb trail as schema.org JSON. `items` is [name, path] pairs, starting at Home. */
export function breadcrumbs(items: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: new URL(path, SITE_URL).toString(),
    })),
  };
}

/** Writes structured data into the page. */
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
