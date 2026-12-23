import Hero from "@/components/landing/HeroNew";
import Features from "@/components/landing/FeaturesNew";
import HowItWorks from "@/components/landing/HowItWorksNew";
import Pricing from "@/components/landing/Pricing";
import CostCalculator from "@/components/landing/CostCalculator";
import Faq from "@/components/landing/Faq";
import Cta from "@/components/landing/Cta";
import Footer from "@/components/landing/Footer";
import Navbar from "@/components/landing/Navbar";
import type { Metadata } from "next";
import { JsonLd, pageMeta } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "ToteDrive — Pay-as-you-go file storage",
  description: "Store and share your files with ToteDrive. No subscriptions, no tiers — just pay for the space you actually use.",
  path: "/",
});

const SITE_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Tezzeract",
    url: SITE_URL,
    logo: new URL("/images/brand/tezzeract-mark.png", SITE_URL).toString(),
    brand: { "@type": "Brand", name: SITE_NAME },
  },
  { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
];

export default function Home() {
  return (
    <main>
      <JsonLd data={SITE_SCHEMA} />
      <Navbar />
      <Hero />
      <Features />
      <CostCalculator />
      <HowItWorks />
      <Pricing />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
