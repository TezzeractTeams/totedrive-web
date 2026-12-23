import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ComingSoonPage from "@/components/landing/ComingSoonPage";
import { COMING_SOON, comingSoonPath, getComingSoon } from "@/lib/comingSoon";
import { JsonLd, breadcrumbs } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Every page is built ahead of time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return COMING_SOON.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const feature = getComingSoon((await params).slug);
  if (!feature) return {};
  const title = `${feature.name} — coming soon | ${SITE_NAME}`;
  const description = feature.metaDescription;
  const url = comingSoonPath(feature.slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, type: "website" },
    // Thin by design until the feature ships, so keep it out of search results (and the sitemap).
    robots: { index: false, follow: true },
  };
}

export default async function Page({ params }: Props) {
  const feature = getComingSoon((await params).slug);
  if (!feature) notFound();
  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Features", "/features"], [feature.name, comingSoonPath(feature.slug)]])} />
      <ComingSoonPage feature={feature} />
    </>
  );
}
