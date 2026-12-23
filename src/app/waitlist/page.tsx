import type { Metadata } from "next";
import Navbar from "@/components/landing/Navbar";
import HeaderGlow from "@/components/landing/HeaderGlow";
import Footer from "@/components/landing/Footer";
import Countdown from "@/components/landing/Countdown";
import FloatingImage from "@/components/landing/FloatingImage";
import RiseFromBehind from "@/components/landing/RiseFromBehind";
import WaitlistForm from "@/components/landing/WaitlistForm";
import DriveApp from "@/components/product/DriveApp";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { SITE_NAME } from "@/lib/site";

const title = "Join the waitlist — ToteDrive";
const description = "Be first in line for ToteDrive, cloud storage where you only pay for what you store.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/waitlist" },
  openGraph: { title, description, url: "/waitlist", siteName: SITE_NAME, type: "website" },
};

// The app window is cut off at the bottom and fades out into the page.
const FADE = "linear-gradient(to bottom, #000 0%, #000 60%, transparent 100%)";

export default function WaitlistPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="relative overflow-x-clip px-6 pb-24 pt-32 text-center md:pt-36">
        <HeaderGlow />

        {/* 3D renders around the headline and form. They float and lean toward the cursor
            (FloatingImage); hidden on small screens where they would crowd the form. */}
        <FloatingImage
          src="/images/how-it-works/signup.webp"
          alt=""
          priority
          className="hidden h-[clamp(180px,22vw,330px)] w-[clamp(180px,22vw,330px)] lg:block left-[0.5%] top-[150px]"
        />
        <FloatingImage
          src="/images/how-it-works/upload.webp"
          alt=""
          index={1}
          priority
          className="hidden h-[clamp(190px,23vw,340px)] w-[clamp(190px,23vw,340px)] lg:block right-[0.5%] top-[250px]"
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Launch countdown above the headline, with a launch-date chip. It builds in first. */}
          <RiseFromBehind className="mb-8 flex flex-col items-center gap-4" delay={0.1} distance={40} duration={1}>
            <span className="rounded-full border border-[#00A9EE]/40 bg-[#00A9EE]/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-[#B6E6FA]">
              Launching 20 January 2027
            </span>
            <Countdown />
          </RiseFromBehind>
          <h1 className="tz-heading text-4xl font-light leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
            Be first in line for ToteDrive
          </h1>
          <TezzeractText
            as="p"
            className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed opacity-75 sm:text-lg"
          >
            Cloud storage where you only pay for the space you fill. Join the waitlist and we&apos;ll
            email you the moment it opens.
          </TezzeractText>
        </div>

        {/* The form rises from behind the app window (drawn in front). The card has no fill or border now. */}
        <RiseFromBehind className="relative z-0 mx-auto mt-2 w-full max-w-lg p-6 pb-20 sm:p-9 sm:pb-24" delay={0.6}>
          {/* Breathing blue glow behind the fields. */}
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-125px] -z-10 h-[440px] w-[min(900px,170%)] -translate-x-1/2">
            <div className="tz-breathe size-full rounded-full bg-[radial-gradient(closest-side,rgba(0,169,238,0.8),rgba(0,100,230,0.42)_55%,transparent)] blur-3xl" />
          </div>
          <WaitlistForm />
        </RiseFromBehind>

        {/* A look at the app below the form, fading out at the bottom. */}
        <RiseFromBehind hidden className="relative z-10 mx-auto -mt-12 w-full max-w-[1000px]" delay={1.3} distance={90} duration={1.2}>
          <div className="pointer-events-none absolute left-1/2 top-[8%] h-[70%] w-[80%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,169,238,0.35),rgba(0,55,138,0.15)_60%,transparent)] blur-2xl" />
          <div
            className="td-frame relative h-[340px] overflow-hidden rounded-[22px] border border-white/10 p-1 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] sm:h-[420px] md:rounded-[30px] md:p-1.5"
            style={{ maskImage: FADE, WebkitMaskImage: FADE }}
          >
            <DriveApp className="rounded-[18px] md:rounded-[24px]" />
          </div>
        </RiseFromBehind>
      </section>

      <Footer />
    </main>
  );
}
