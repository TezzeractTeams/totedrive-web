import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import HeaderGlow from "@/components/landing/HeaderGlow";
import Footer from "@/components/landing/Footer";
import Cta from "@/components/landing/Cta";
import CostCalculator from "@/components/landing/CostCalculator";
import Faq from "@/components/landing/Faq";
import FloatingImage from "@/components/landing/FloatingImage";
import SlideIn from "@/components/landing/SlideIn";
import RelatedSolutions from "@/components/landing/RelatedSolutions";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { TezzeractButtonLight } from "@/components/ui/TezzeractButtonLight";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { SITE_URL } from "@/lib/site";
import { pagePath, type Solution } from "@/lib/solutions";
import { findPage } from "@/lib/product";
import { SOLUTION_GUIDES } from "@/lib/solutionGuides";

// The one template every /solutions/<slug> page uses; all of its words come from lib/solutions.

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="tz-heading text-center text-3xl md:text-[40px] md:leading-[1.15]">{children}</h2>
  );
}

/** The middle step of the trail: product pages sit under Product, the rest under Solutions. */
const parentOf = (solution: Solution) =>
  solution.section === "product"
    ? { name: "Product", path: "/features" }
    : { name: "Solutions", path: "/solutions" };

/** Tells search engines where the page sits: Home > Solutions (or Product) > this page. */
function breadcrumbJson(solution: Solution) {
  const trail = [
    { name: "Home", path: "/" },
    parentOf(solution),
    { name: solution.name, path: pagePath(solution) },
  ];
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: new URL(item.path, SITE_URL).toString(),
    })),
  });
}

export default function SolutionPage({ solution }: { solution: Solution }) {
  const guide = SOLUTION_GUIDES[solution.slug];
  const parent = parentOf(solution);
  const related = solution.related.map(findPage).filter((s): s is Solution => Boolean(s));

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJson(solution) }} />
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
                <Link href={parent.path} className="transition-colors hover:text-white">
                  {parent.name}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white/75">
                {solution.name}
              </li>
            </ol>
          </nav>

          <h1 className="tz-heading mt-8 text-balance text-4xl font-light leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
            {solution.heading}
          </h1>
          <TezzeractText
            as="p"
            className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed opacity-75 sm:text-lg"
          >
            {solution.intro}
          </TezzeractText>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href={solution.cta?.href ?? "/waitlist"}>
              <TezzeractButton>{solution.cta?.label ?? "Get started free"}</TezzeractButton>
            </a>
            <a href="#calculator">
              <TezzeractButtonLight>Estimate your cost</TezzeractButtonLight>
            </a>
          </div>
        </div>

        {/* Centred stage: the one large visual that sets each page apart. */}
        <div className="relative mx-auto mt-12 h-[260px] max-w-3xl sm:h-[360px] md:h-[420px]">
          <div
            aria-hidden="true"
            className="absolute inset-x-[12%] bottom-[8%] top-[18%] rounded-full bg-[radial-gradient(ellipse,#1A5AFF_0%,#00378A_45%,transparent_72%)] opacity-40 blur-3xl"
          />
          <FloatingImage
            src={solution.image}
            alt=""
            priority
            sizes="(min-width: 768px) 420px, 80vw"
            className="inset-0 z-auto"
          />
        </div>
      </section>

      <section className="px-6 py-16">
        <SectionHeading>{solution.problemsHeading}</SectionHeading>
        <ul className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3 xl:max-w-6xl">
          {solution.problems.map((problem) => (
            <li
              key={problem}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-base font-light leading-relaxed text-white/75"
            >
              {problem}
            </li>
          ))}
        </ul>
      </section>

      {/* overflow-x-clip hides the image cards while they wait off to the side. */}
      <section className="overflow-x-clip px-6 py-16">
        <SectionHeading>{solution.helpsHeading}</SectionHeading>
        <div className="mx-auto mt-12 max-w-5xl space-y-6 md:space-y-10 xl:max-w-6xl">
          {solution.helps.map((help, i) => (
            <div key={help.title} className="grid items-center gap-6 md:grid-cols-2 md:gap-14">
              <div className={`text-center md:text-left ${i % 2 ? "md:order-2" : ""}`}>
                <h3 className="font-sans text-2xl font-light tracking-tight text-white sm:text-3xl lg:text-4xl">
                  {help.title}
                </h3>
                <p className="mx-auto mt-4 max-w-md text-base font-light leading-relaxed text-white/65 md:mx-0 md:text-lg">
                  {help.body}
                </p>
              </div>
              {/* Each card slides in from the side it sits on: right on even rows, left on odd ones. */}
              <SlideIn from={i % 2 ? "left" : "right"}>
              <div className="relative h-[240px] overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,#131313_0%,#00245a_100%)] shadow-2xl shadow-black/60 sm:h-[300px] lg:h-[340px] lg:rounded-[40px]">
                <FloatingImage
                  src={help.image}
                  alt=""
                  index={i}
                  sizes="(min-width: 768px) 300px, 70vw"
                  className="inset-[10%] z-auto"
                />
              </div>
              </SlideIn>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-16">
        <SectionHeading>{guide.title}</SectionHeading>
        <div className="mx-auto mt-10 max-w-5xl border-t border-white/10 xl:max-w-6xl">
          {guide.sections.map((section) => (
            <div
              key={section.heading}
              className="grid gap-4 border-b border-white/10 py-8 md:grid-cols-[1fr_2fr] md:gap-12 md:py-10"
            >
              <h3 className="font-sans text-xl font-light tracking-tight text-white sm:text-2xl">
                {section.heading}
              </h3>
              <div className="space-y-4 text-base font-light leading-relaxed text-white/65">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Opens on this page's example; keyed so moving between solutions resets it. */}
      <CostCalculator
        key={solution.slug}
        initialGb={solution.example.gb}
        intro={`Set to ${solution.example.scenario}. Slide to match your own.`}
      />

      <Faq
        items={[...solution.faqs, ...guide.faqs]}
        intro={solution.faqIntro}
      />

      <section className="overflow-x-clip px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading>Related solutions</SectionHeading>
        {/* Keyed so the first panel is the open one again on each page. */}
        <RelatedSolutions
          key={solution.slug}
          items={related.map((s) => ({ slug: s.slug, name: s.name, summary: s.summary, href: pagePath(s), image: s.image }))}
        />
      </section>

      <Cta />
      <Footer />
    </main>
  );
}
