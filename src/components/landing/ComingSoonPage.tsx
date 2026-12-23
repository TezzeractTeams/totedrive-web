import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import HeaderGlow from "@/components/landing/HeaderGlow";
import Footer from "@/components/landing/Footer";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { TezzeractButtonLight } from "@/components/ui/TezzeractButtonLight";
import { TezzeractText } from "@/components/ui/TezzeractText";
import type { ComingSoonFeature } from "@/lib/comingSoon";

/** A page for a planned feature: what it is, what we're aiming for, and a way to ask about it. */
export default function ComingSoonPage({ feature }: { feature: ComingSoonFeature }) {
  const Icon = feature.icon;
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="relative overflow-hidden px-6 pb-24 pt-32 text-center md:pt-40">
        <HeaderGlow />

        <div className="relative mx-auto max-w-3xl">
          <span className="mx-auto grid size-20 place-items-center rounded-3xl border border-white/10 bg-white/[0.05] text-[#B6E6FA] shadow-[0_0_60px_rgba(0,169,238,0.25)]">
            <Icon className="size-9" strokeWidth={1.25} aria-hidden />
          </span>

          <p className="mt-7 flex items-center justify-center gap-3 text-sm font-light text-white/60">
            {feature.name}
            <span className="rounded-full border border-[#00A9EE]/40 bg-[#00A9EE]/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-[#B6E6FA]">
              Coming soon
            </span>
          </p>

          <h1 className="tz-heading mt-5 text-4xl font-light leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
            {feature.heading}
          </h1>
          <TezzeractText
            as="p"
            className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed opacity-75 sm:text-lg"
          >
            {feature.lead}
          </TezzeractText>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact">
              <TezzeractButton>Contact us</TezzeractButton>
            </Link>
            <Link href="/waitlist">
              <TezzeractButtonLight>Join the waitlist</TezzeractButtonLight>
            </Link>
          </div>
        </div>

        <div className="relative mx-auto mt-20 max-w-5xl">
          <h2 className="text-sm font-light uppercase text-white/45">What we&apos;re aiming for</h2>
          <ul className="mt-6 grid gap-4 text-left sm:grid-cols-3">
            {feature.aims.map((aim) => (
              <li key={aim.title} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6">
                <h3 className="text-lg font-normal">{aim.title}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-white/65">{aim.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-xs font-light text-white/45">
            This feature isn&apos;t built yet. Plans can change, and nothing here is final.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
