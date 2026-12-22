import type { Metadata } from "next";
import Navbar from "@/components/landing/Navbar";
import HeaderGlow from "@/components/landing/HeaderGlow";
import Footer from "@/components/landing/Footer";
import FloatingImage from "@/components/landing/FloatingImage";
import RiseFromBehind from "@/components/landing/RiseFromBehind";
import WaitlistProof from "@/components/landing/WaitlistProof";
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
          className="hidden h-[clamp(150px,17.5vw,260px)] w-[clamp(150px,17.5vw,260px)] lg:block left-[0.4%] top-1"
        />
        <FloatingImage
          src="/images/how-it-works/upload.webp"
          alt=""
          index={1}
          priority
          className="hidden h-[clamp(160px,18.5vw,270px)] w-[clamp(160px,18.5vw,270px)] lg:block right-[1%] top-[70px]"
        />

        <div className="relative mx-auto max-w-3xl">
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

        {/* The card runs down behind the app window (drawn in front), so it looks like it comes from behind it. */}
        <RiseFromBehind className="tz-beam relative z-0 mx-auto mt-10 w-full max-w-lg rounded-[28px] border border-white/10 bg-[linear-gradient(30deg,#131313_0%,#00245a_100%)] p-6 pb-24 shadow-2xl shadow-black/60 sm:rounded-[32px] sm:p-9 sm:pb-28">
          <WaitlistProof />
          <WaitlistForm />
        </RiseFromBehind>

        {/* A look at the app below the form, fading out at the bottom. */}
        <div aria-hidden className="relative z-10 mx-auto -mt-12 w-full max-w-[1000px]">
          <div className="pointer-events-none absolute left-1/2 top-[8%] h-[70%] w-[80%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,169,238,0.35),rgba(0,55,138,0.15)_60%,transparent)] blur-2xl" />
          <div
            className="td-frame relative h-[340px] overflow-hidden rounded-[22px] border border-white/10 p-1 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] sm:h-[420px] md:rounded-[30px] md:p-1.5"
            style={{ maskImage: FADE, WebkitMaskImage: FADE }}
          >
            <DriveApp className="rounded-[18px] md:rounded-[24px]" />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
