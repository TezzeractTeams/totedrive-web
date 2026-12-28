import type { Metadata } from "next";
import Navbar from "@/components/landing/Navbar";
import { JsonLd, breadcrumbs, pageMeta } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import HeaderGlow from "@/components/landing/HeaderGlow";
import Footer from "@/components/landing/Footer";
import ContactForm from "@/components/landing/ContactForm";
import Cta from "@/components/landing/Cta";
import FloatingImage from "@/components/landing/FloatingImage";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/contact";
import { IconClock, IconMail, IconMessageCircleQuestion } from "@tabler/icons-react";
import {
  RiFacebookFill,
  RiInstagramFill,
  RiLinkedinBoxFill,
  RiTwitterXFill,
} from "@remixicon/react";

// Social icons come from Remix Icon (filled); the rest of the page uses Tabler.
const SOCIAL_ICONS = {
  LinkedIn: RiLinkedinBoxFill,
  Facebook: RiFacebookFill,
  Instagram: RiInstagramFill,
  X: RiTwitterXFill,
};

export const metadata: Metadata = pageMeta({
  title: "Contact ToteDrive — Talk to the Tezzeract Team",
  description:
    "Questions about pricing, a problem with your files, or just an idea? Write to the Tezzeract team and a real person will reply within a day.",
  path: "/contact",
});

const DETAILS = [
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, Icon: IconMail },
  { label: "Reply time", value: "Within a day", Icon: IconClock },
  { label: "Common questions", value: "See the FAQ", href: "/#faq", Icon: IconMessageCircleQuestion },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <JsonLd
        data={[
          breadcrumbs([["Home", "/"], ["Contact", "/contact"]]),
          { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact ToteDrive", url: new URL("/contact", SITE_URL).toString() },
        ]}
      />
      <Navbar />

      <section className="relative overflow-hidden px-6 pt-32 pb-24 md:pt-36">
        <HeaderGlow />

        {/* Decorative renders in the marked spots; hidden on small screens where they would crowd the form. */}
        <FloatingImage
          src="/images/contact/chat.webp"
          alt=""
          priority
          className="hidden h-[clamp(150px,17.5vw,260px)] w-[clamp(150px,17.5vw,260px)] lg:block left-[0.4%] top-1"
        />
        <FloatingImage
          src="/images/contact/at.webp"
          alt=""
          index={1}
          priority
          className="hidden h-[clamp(160px,18.5vw,270px)] w-[clamp(160px,18.5vw,270px)] lg:block right-[1%] top-[214px]"
        />

        <div className="relative mx-auto max-w-4xl text-center">
          <h1 className="tz-heading text-4xl font-light leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
            We&apos;d love to hear from you
          </h1>
          <TezzeractText
            as="p"
            className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed opacity-75 sm:text-lg"
          >
            A question about pricing, a problem with your files, or just an idea. Send us a note and a
            real person will reply.
          </TezzeractText>
        </div>

        <div className="relative mx-auto mt-14 grid w-full max-w-5xl gap-6 rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,#131313_0%,#00245a_100%)] p-6 shadow-2xl shadow-black/60 sm:rounded-[36px] sm:p-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14 lg:rounded-[40px] lg:p-14 xl:max-w-6xl">
          <div className="flex flex-col gap-10 text-left">
            <div>
              <h2 className="text-2xl font-light tracking-tight text-white sm:text-3xl">Talk to the team</h2>
              <p className="mt-3 max-w-sm text-base font-light leading-relaxed text-white/60">
                Tell us a bit about what you need and we&apos;ll point you in the right direction. We
                reply within a day.
              </p>
            </div>

            <dl className="grid gap-5">
              {DETAILS.map(({ label, value, href, Icon }) => (
                <div key={label} className="flex items-center gap-4">
                  {/* White outline icon in a small round glass chip. */}
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md">
                    <Icon aria-hidden className="h-[22px] w-[22px] text-white" stroke={1.25} />
                  </span>
                  <div>
                    <dt className="text-xs font-medium text-white/40">{label}</dt>
                    <dd className="mt-0.5 text-base font-light text-white">
                      {href ? (
                        <a className="transition-colors hover:text-[#B6E6FA]" href={href}>
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            {/* Social links, pinned to the bottom of the column. */}
            <div className="mt-auto">
              <p className="text-xs font-medium text-white/40">Follow us</p>
              <ul className="mt-1 flex items-center gap-3">
                {SOCIAL_LINKS.map(({ name, href }) => {
                  const Icon = SOCIAL_ICONS[name];
                  return (
                    <li key={name}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${name} (opens in a new tab)`}
                        className="block transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_12px_rgba(0,169,238,0.8)]"
                      >
                        <Icon aria-hidden className="h-7 w-7 text-white" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <Cta calculatorHref="/#calculator" />
      <Footer />
    </main>
  );
}
