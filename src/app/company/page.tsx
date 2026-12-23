import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import HeaderGlow from "@/components/landing/HeaderGlow";
import FloatingImage from "@/components/landing/FloatingImage";
import Footer from "@/components/landing/Footer";
import Testimonials from "@/components/landing/Testimonials";
import ClientPills from "@/components/landing/ClientPills";
import BehindTheScenes from "@/components/landing/BehindTheScenes";
import ValuesRow from "@/components/landing/ValuesRow";
import PatternCard from "@/components/landing/PatternCard";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { SITE_NAME } from "@/lib/site";
import { TEAM } from "@/lib/team";
import { CASES, CLIENTS, GALLERY, GALLERY_HERO, STORY, TESTIMONIALS, VALUES } from "@/lib/company";

const title = "About ToteDrive — Meet the Tezzeract Team";
const description = "Meet the Tezzeract team behind ToteDrive, pay-as-you-go cloud storage.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/company" },
  openGraph: { title, description, url: "/company", siteName: SITE_NAME, type: "website" },
};

const WIDE = "mx-auto max-w-5xl xl:max-w-6xl";
const CARD = "rounded-[24px] border border-white/10 bg-white/[0.03] sm:rounded-[28px]";

function SectionHeading({ children, intro }: { children: ReactNode; intro?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h2 className="tz-heading text-3xl md:text-[40px] md:leading-[1.15]">{children}</h2>
      {intro && (
        <TezzeractText as="p" className="mx-auto mt-3 max-w-md opacity-70">
          {intro}
        </TezzeractText>
      )}
    </div>
  );
}

const SHOW_CLIENT_SECTIONS: boolean = false;
const SHOW_BEHIND_THE_SCENES: boolean = false;

export default function CompanyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="relative overflow-x-clip px-6 pt-32 pb-10 text-center md:pt-36">
        <HeaderGlow />

        {/* Decorative renders beside the headline, as on the contact page; hidden on small screens. */}
        <FloatingImage
          src="/images/how-it-works/signup.webp"
          alt=""
          priority
          className="hidden h-[clamp(150px,17.5vw,260px)] w-[clamp(150px,17.5vw,260px)] lg:block left-[0.4%] top-1"
        />
        <FloatingImage
          src="/images/contact/chat.webp"
          alt=""
          index={1}
          priority
          className="hidden h-[clamp(160px,18.5vw,270px)] w-[clamp(160px,18.5vw,270px)] lg:block right-[1%] top-[110px]"
        />
        <div className="relative mx-auto max-w-3xl">
          <h1 className="tz-heading text-4xl font-light leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
            The people behind ToteDrive
          </h1>
          <TezzeractText
            as="p"
            className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed opacity-75 sm:text-lg"
          >
            ToteDrive is made by the team at Tezzeract. These are the people who design it, build it, and
            read the messages you send us.
          </TezzeractText>
        </div>
      </section>

      {/* Our story: the founders' own words, heading on the left on wide screens. */}
      <section className="px-6 py-16">
        <div className={`${WIDE} grid gap-8 md:grid-cols-[1fr_2fr] md:gap-14`}>
          {/* The Tezzeract mark stands in for the "Our story" text; the words stay for screen readers. */}
          <h2>
            <span className="sr-only">{STORY.heading}: Tezzeract</span>
            <Image
              src="/images/brand/tezzeract-mark.png"
              alt=""
              width={280}
              height={313}
              className="mx-auto h-auto w-[170px] md:mx-0 md:w-[min(100%,250px)]"
            />
          </h2>
          <div className="space-y-5 text-base font-light leading-relaxed text-white/75 sm:text-lg">
            {STORY.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="pt-2 text-sm font-medium text-white">— {STORY.signature}</p>
            <Image
              src="/images/brand/tezzeract-wordmark.png"
              alt="Tezzeract"
              width={645}
              height={89}
              className="h-auto w-[210px]"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section>
        <ValuesRow
          values={VALUES}
          heading={<SectionHeading intro="Four promises we hold ourselves to.">What we believe</SectionHeading>}
        />
      </section>

      {/* Team wall: portrait cards; each one's personal line rises in on hover or focus. On touch
          screens, which cannot hover, the line is always shown under the name. */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading intro="The faces behind every folder, invoice and reply.">Meet the team</SectionHeading>
        {/* Three to a row from tablet up; a little narrower than the page so the portraits stay a sensible height. */}
        <ul aria-label="Our team" className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3 sm:gap-4">

          {TEAM.map((person, i) => (
            <li
              key={`${person.name}-${i}`}
              tabIndex={0}
              className="group relative aspect-[2/3] w-[calc((100%-0.75rem)/2)] overflow-hidden sm:w-[calc((100%-2rem)/3)] rounded-[24px] border border-transparent outline-none transition-[border-color] duration-500 hover:border-[#00A9EE]/50 focus-visible:border-[#00A9EE] focus-visible:ring-2 focus-visible:ring-[#00A9EE] motion-reduce:transition-none sm:rounded-[28px]"
            >
              {/* Spotlight behind the person; shows through photos with the background removed. */}
              <span
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(ellipse_95%_48%_at_50%_74%,#1A5AFF_0%,#00378A_50%,transparent_100%)] origin-bottom opacity-80 transition-[opacity,scale] duration-700 ease-out group-hover:scale-y-[1.15] group-hover:opacity-100 group-focus:scale-y-[1.15] group-focus:opacity-100 motion-reduce:transition-none"
              />

              {person.photo ? (
                <Image
                  src={person.photo}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
                  // Black and white at rest, colour on hover, keyboard focus or a tap.
                  className="object-cover object-bottom grayscale transition-[filter,scale] duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0 group-focus:grayscale-0 motion-reduce:transition-none"
                />
              ) : (
                // Head-and-shoulders stand-in until there is a photo.
                <svg
                  aria-hidden
                  viewBox="0 0 300 400"
                  preserveAspectRatio="xMidYMax slice"
                  className="absolute inset-0 h-full w-full fill-[#0b1736] transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                >
                  <circle cx="150" cy="140" r="68" />
                  <path d="M25 400c0-100 52-160 125-160s125 60 125 160z" />
                </svg>
              )}

              {/* Fade at the bottom so the name stays readable on any photo. */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-[linear-gradient(180deg,transparent_0%,rgba(5,11,31,0.92)_85%)] [@media(hover:none)]:h-3/5"
              />

              <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(135deg,#00000000_0%,#00000000_100%)] p-4 text-left sm:p-5">
                <p className="text-base font-medium leading-tight text-white sm:text-lg">{person.name}</p>
                <p className="mt-0.5 text-xs text-white/60 sm:text-sm">{person.role}</p>
                {person.line && (
                  <p className="mt-2 text-xs font-light leading-relaxed text-white/80 sm:text-sm [@media(hover:hover)]:max-h-0 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:transition-all [@media(hover:hover)]:duration-500 [@media(hover:hover)]:group-hover:max-h-24 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:max-h-24 [@media(hover:hover)]:group-focus-visible:translate-y-0 [@media(hover:hover)]:group-focus-visible:opacity-100">
                    “{person.line}”
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Hidden for now: candid photos in a loose grid. Set SHOW_BEHIND_THE_SCENES to true to bring it back. */}
      {SHOW_BEHIND_THE_SCENES && (
        <section className="pt-16">
          <div className="px-4">
            <SectionHeading intro="A look at the days that go into ToteDrive.">Behind the scenes</SectionHeading>
          </div>
          <BehindTheScenes hero={GALLERY_HERO} photos={GALLERY} />
        </section>
      )}

      {/* Hidden for now: client logos, testimonials and client stories. Set SHOW_CLIENT_SECTIONS
          to true to bring them back. */}
      {SHOW_CLIENT_SECTIONS && (
        <>
          {/* Client logos */}
          <section className="px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading>Trusted by our clients</SectionHeading>
            <ClientPills clients={CLIENTS} />
          </section>

          {/* Testimonials */}
          <section className="px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading>What our clients say</SectionHeading>
            <Testimonials items={TESTIMONIALS} />
          </section>

          {/* Client stories */}
          <section className="px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading intro="A few of the teams we've worked with, and what changed for them.">
              Client stories
            </SectionHeading>
            <ul className={`${WIDE} mt-10 grid gap-3 sm:gap-4 md:grid-cols-3`}>
              {CASES.map((story, i) => (
                <li key={`${story.client}-${i}`} className={`${CARD} flex flex-col p-6 sm:p-8`}>
                  <p className="text-lg font-medium text-white">{story.client}</p>
                  <dl className="mt-5 space-y-4 text-sm leading-relaxed">
                    <div>
                      <dt className="text-xs font-medium text-white/40">The need</dt>
                      <dd className="mt-1 font-light text-white/75">{story.need}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-white/40">What we did</dt>
                      <dd className="mt-1 font-light text-white/75">{story.did}</dd>
                    </div>
                  </dl>
                  <div className="mt-auto pt-6">
                    <p className="border-t border-dashed border-white/15 pt-5 text-xl font-light tracking-tight text-[#B6E6FA]">
                      {story.result}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      <section className="px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <PatternCard className={`${WIDE} flex min-h-[40svh] flex-col items-center justify-center rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,#131313_0%,#00245a_100%)] px-6 py-12 text-center shadow-2xl shadow-black/60 sm:rounded-[36px] sm:px-10 lg:rounded-[40px]`}>
          <h2 className="tz-heading text-3xl md:text-[40px] md:leading-[1.15]">Come say hello</h2>
          <TezzeractText as="p" className="mx-auto mt-3 max-w-md opacity-70">
            A question, an idea, or feedback on ToteDrive. It lands with one of us, and we reply within a day.
          </TezzeractText>
          <Link href="/contact" className="mt-8 inline-block">
            <TezzeractButton>Talk to the team</TezzeractButton>
          </Link>
        </PatternCard>
      </section>

      <Footer />
    </main>
  );
}
