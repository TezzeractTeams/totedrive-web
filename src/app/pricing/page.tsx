import type { Metadata } from "next";
import Navbar from "@/components/landing/Navbar";
import { JsonLd, breadcrumbs, pageMeta } from "@/lib/seo";
import HeaderGlow from "@/components/landing/HeaderGlow";
import Footer from "@/components/landing/Footer";
import PricingComparison from "@/components/landing/Pricing";
import CostCalculator from "@/components/landing/CostCalculator";
import Faq from "@/components/landing/Faq";
import Cta from "@/components/landing/Cta";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import ProductFeatures from "@/components/landing/ProductFeatures";

export const metadata: Metadata = pageMeta({
  title: "ToteDrive Pricing — Pay Only for the Storage You Use",
  description: "Simple, pay-as-you-go file storage. No subscriptions, no tiers, no minimums.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <JsonLd data={breadcrumbs([["Home", "/"], ["Pricing", "/pricing"]])} />
      <Navbar />

      {/* Hero Header */}
      {/* overflow-x-clip, not overflow-hidden: the glow may run on below the hero and fade out behind the
          calculator instead of stopping at a hard line. */}
      <section className="relative overflow-x-clip px-6 pt-32 pb-10 text-center md:pt-36 md:pb-12">
        {/* Subtle radial ambient glow */}
        <HeaderGlow />

        <div className="relative mx-auto max-w-4xl">
          <h1 className="tz-heading text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.12]">
            Only pay for the storage you actually use
          </h1>
          <TezzeractText as="p" className="mx-auto mt-5 max-w-xl text-base sm:text-lg opacity-75 font-light leading-relaxed">
            Forget fixed tiers, unused gigabytes, and recurring subscription lock-ins. ToteDrive scales automatically with your files.
          </TezzeractText>
        </div>
      </section>

      {/* Interactive Cost Calculator, straight under the hero (the hero already says what it's for). */}
      <CostCalculator bare />

      {/* Side-by-Side Comparison with interactive magnetic chips */}
      <PricingComparison />

      <ProductFeatures />

      {/* FAQ Section */}
      <Faq />

      {/* CTA & Footer */}
      <Cta />
      <Footer />
    </main>
  );
}
