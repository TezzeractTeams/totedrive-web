import Link from "next/link";
import { CornerArrow } from "@/components/ui/CornerArrow";
import FloatingImage from "@/components/landing/FloatingImage";
import RelatedSolutions from "@/components/landing/RelatedSolutions";
import Navbar from "@/components/landing/Navbar";
import HeaderGlow from "@/components/landing/HeaderGlow";
import Footer from "@/components/landing/Footer";
import Cta from "@/components/landing/Cta";
import CostCalculator from "@/components/landing/CostCalculator";
import Faq from "@/components/landing/Faq";
import TeamWeek from "@/components/landing/TeamWeek";
import InShort from "@/components/landing/InShort";
import { TEAM_ICONS } from "@/components/landing/teamIcons";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { TezzeractButtonLight } from "@/components/ui/TezzeractButtonLight";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { TEAMS, teamPath, type TeamPage as Team } from "@/lib/teams";
import { INDUSTRIES, industryPath } from "@/lib/industries";

const isIndustry = (page: Team) => page.section === "industries";
/** Where a page lives: team pages under /solutions/teams, industry pages under /solutions/industries. */
const pathOf = (page: Team) => (isIndustry(page) ? industryPath(page.slug) : teamPath(page.slug));
/** The breadcrumb step above the page. */
const groupOf = (page: Team) =>
  isIndustry(page)
    ? { name: "Industries", path: "/solutions#industries" }
    : { name: "Teams", path: "/solutions#teams" };

// The template every /solutions/teams/<slug> and /solutions/industries/<slug> page uses; all of its
// words come from lib/teams and lib/industries.
// Built around the team's working week, with a short direct answer near the top and FAQ answers
// marked up for search engines and AI assistants.

function SectionHeading({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="tz-heading text-3xl md:text-[40px] md:leading-[1.15]">{children}</h2>
      {sub && <p className="mt-4 text-base font-light leading-relaxed text-white/60">{sub}</p>}
    </div>
  );
}

const abs = (path: string) => new URL(path, SITE_URL).toString();

/** Breadcrumb, page and FAQ markup, so search engines and assistants can read the page's structure. */
function structuredData(team: Team) {
  const url = abs(pathOf(team));
  const trail = [
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
    groupOf(team),
    { name: team.name, path: pathOf(team) },
  ];
  return JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: trail.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: abs(item.path),
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: team.metaTitle,
      description: team.metaDescription,
      url,
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: abs("/") },
      audience: { "@type": "BusinessAudience", audienceType: team.audience },
      about: {
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web browser",
      },
      abstract: team.answer,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: team.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ]);
}

const ART = [
  "/images/how-it-works/upload.webp",
  "/images/how-it-works/signup.webp",
  "/images/how-it-works/pay.webp",
  "/images/security/shield.webp",
  "/images/contact/chat.webp",
  "/images/contact/at.webp",
];
/** A stable picture per page, so the same team always shows the same art. */
/** Pages that have their own render, as "<folder>/<slug>" for public/images/<folder>/<slug>.webp. Add
 *  an entry when a render is saved; every other page keeps a stand-in until then. */
const OWN_RENDER = new Set<string>(["industries/education"]);
const ownRender = (page: Team) => {
  const key = `${isIndustry(page) ? "industries" : "teams"}/${page.slug}`;
  return OWN_RENDER.has(key) ? `/images/${key}.webp` : undefined;
};

const artFor = (slug: string, offset = 0) =>
  ART[([...slug].reduce((n, c) => n + c.charCodeAt(0), 0) + offset) % ART.length]!;

export default function TeamPage({ team }: { team: Team }) {
  const group = groupOf(team);
  const siblings = isIndustry(team) ? INDUSTRIES : TEAMS;
  const related = team.related
    .map((slug) => siblings.find((p) => p.slug === slug))
    .filter((t): t is Team => Boolean(t));

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(team) }} />
      <Navbar />

      <section className="relative overflow-hidden px-6 pt-32 pb-20 text-center md:pt-36">
        <HeaderGlow />
        <div className="relative mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-xs text-white/45">
            <ol className="flex flex-wrap items-center justify-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/solutions" className="transition-colors hover:text-white">
                  Solutions
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={group.path} className="transition-colors hover:text-white">
                  {group.name}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white/75">
                {team.name}
              </li>
            </ol>
          </nav>

          <h1 className="tz-heading mt-8 text-balance text-4xl font-light leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
            {team.heading}
          </h1>
          <TezzeractText
            as="p"
            className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed opacity-75 sm:text-lg"
          >
            {team.intro}
          </TezzeractText>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="/waitlist">
              <TezzeractButton>Get started free</TezzeractButton>
            </a>
            <a href="#calculator">
              <TezzeractButtonLight>Estimate your cost</TezzeractButtonLight>
            </a>
          </div>
        </div>

        {/* Centred stage, as on the solution pages: one large floating visual. */}
        <div className="relative mx-auto mt-12 h-[260px] max-w-3xl sm:h-[360px] md:h-[420px]">
          <div
            aria-hidden="true"
            className="absolute inset-x-[12%] bottom-[8%] top-[18%] rounded-full bg-[radial-gradient(ellipse,#1A5AFF_0%,#00378A_45%,transparent_72%)] opacity-40 blur-3xl"
          />
          <FloatingImage
            src={ownRender(team) ?? artFor(team.slug, 3)}
            alt=""
            priority
            sizes="(min-width: 768px) 420px, 80vw"
            className="inset-0 z-auto"
          />
        </div>
      </section>

      {/* The short answer: what a search engine or assistant would quote for "storage for <team>". */}
      <InShort answer={team.answer} facts={team.facts} />

      <section className="px-6 py-16">
        <SectionHeading sub="Five moments from a real week, and what ToteDrive does about each one.">
          {team.weekHeading}
        </SectionHeading>
        <TeamWeek week={team.week} />
      </section>

      <section className="px-6 py-16">
        <SectionHeading>{team.featuresHeading}</SectionHeading>
        <ul className="mx-auto mt-10 grid max-w-5xl gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:max-w-6xl">
          {team.features.map(({ icon, title, body, link }) => {
            const Icon = TEAM_ICONS[icon];
            return (
              <li
                key={title}
                className="flex flex-col rounded-[24px] border border-white/10 bg-white/[0.03] p-6 sm:rounded-[28px] sm:p-8"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00A9EE]/15 text-[#00A9EE]">
                  <Icon aria-hidden className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-medium text-white">{title}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-white/60">{body}</p>
                {link && (
                  <Link
                    href={link.href}
                    className="group mt-auto flex w-fit items-center gap-2.5 pt-4 text-sm font-thin text-[#B6E6FA] transition-colors hover:text-white"
                  >
                    {link.label} <CornerArrow />
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Opens on this team's example; keyed so moving between teams resets it. */}
      <CostCalculator
        key={team.slug}
        initialGb={team.example.gb}
        intro={`Set to ${team.example.scenario}. Slide to match your own.`}
      />

      <Faq items={team.faqs} intro={team.faqIntro} />

      <section className="overflow-x-clip px-6 py-16">
        <SectionHeading>{isIndustry(team) ? "Other industries on ToteDrive" : "Other teams on ToteDrive"}</SectionHeading>
        <RelatedSolutions
          key={team.slug}
          items={related.slice(0, 2).map((t, i) => ({ slug: t.slug, name: t.name, summary: t.summary, href: pathOf(t), image: ownRender(t) ?? artFor(team.slug, i) }))}
        />
      </section>

      <Cta />
      <Footer />
    </main>
  );
}
