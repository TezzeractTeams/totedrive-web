import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import FloatingImage from "@/components/landing/FloatingImage";
import HeaderGlow from "@/components/landing/HeaderGlow";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { TezzeractText } from "@/components/ui/TezzeractText";
import {
  COMPETITORS,
  DIFFERENCES,
  ROWS,
  comparisonPath,
  type Cell,
  type Competitor,
} from "@/lib/comparison";

/** The contact-style hero shared by /features and the one-to-one comparison pages. */
export function ComparisonHero({
  title,
  intro,
  secondary,
}: {
  title: ReactNode;
  intro: string;
  secondary: ReactNode;
}) {
  return (
    <section className="relative overflow-x-clip px-6 pt-32 pb-10 text-center md:pt-36">
      <HeaderGlow />

      {/* Decorative renders beside the headline, as on the contact page; hidden on small screens. */}
      <FloatingImage
        src="/images/security/shield.webp"
        alt=""
        priority
        className="hidden h-[clamp(150px,17.5vw,260px)] w-[clamp(150px,17.5vw,260px)] lg:block left-[0.4%] top-1"
      />
      <FloatingImage
        src="/images/how-it-works/pay.webp"
        alt=""
        index={1}
        priority
        className="hidden h-[clamp(160px,18.5vw,270px)] w-[clamp(160px,18.5vw,270px)] lg:block right-[1%] top-[214px]"
      />
      <div className="relative mx-auto max-w-3xl">
        <h1 className="tz-heading text-4xl font-light leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <TezzeractText
          as="p"
          className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed opacity-75 sm:text-lg"
        >
          {intro}
        </TezzeractText>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="/waitlist">
            <TezzeractButton>Get started free</TezzeractButton>
          </a>
          {secondary}
        </div>
      </div>
    </section>
  );
}

/** "Where ToteDrive is different": three numbered cards. */
export function Differences({ items = DIFFERENCES }: { items?: readonly { title: string; body: string }[] }) {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="tz-heading text-center text-3xl md:text-[40px] md:leading-[1.15]">
        Where ToteDrive is different
      </h2>
      <ul className="mx-auto mt-10 grid max-w-5xl gap-3 sm:gap-4 md:grid-cols-3 xl:max-w-6xl">
        {items.map((item, i) => (
          <li
            key={item.title}
            className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6 sm:rounded-[28px] sm:p-8"
          >
            <span className="text-sm font-medium text-[#00A9EE]">0{i + 1}</span>
            <h3 className="mt-3 text-xl font-light tracking-tight text-white sm:text-2xl">{item.title}</h3>
            <p className="mt-2 text-base font-light leading-relaxed text-white/65">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Value({ value, highlight }: { value: Cell; highlight?: boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <>
        <Check aria-hidden className={`mx-auto h-5 w-5 ${highlight ? "text-[#00A9EE]" : "text-white/60"}`} />
        <span className="sr-only">Yes</span>
      </>
    ) : (
      <>
        <X aria-hidden className="mx-auto h-5 w-5 text-white/40" />
        <span className="sr-only">No</span>
      </>
    );
  }
  return <span className={highlight ? "text-white" : "text-white/60"}>{value}</span>;
}

const names = (list: readonly Competitor[]) =>
  list.length === 1
    ? list[0]!.name
    : `${list.slice(0, -1).map((c) => c.name).join(", ")} and ${list[list.length - 1]!.name}`;

/** ToteDrive against one or more competitors. Several columns scroll sideways on phones, with the
 *  feature names pinned on the left. */
export default function ComparisonTable({ competitors }: { competitors: readonly Competitor[] }) {
  const wide = competitors.length > 1;
  const featureWidth = wide ? 24 : 40;
  const columnWidth = (100 - featureWidth) / (competitors.length + 1);

  return (
    <>
      {/* `relative` keeps the screen-reader labels inside the scrolling box. */}
      <div className="relative mx-auto max-w-5xl overflow-x-auto rounded-[28px] border border-white/10 bg-[#161616] sm:rounded-[36px] lg:rounded-[40px] xl:max-w-6xl">
        <table
          className={`w-full table-fixed border-collapse text-left text-sm sm:text-base ${wide ? "min-w-[760px]" : ""}`}
        >
          <caption className="sr-only">ToteDrive compared with {names(competitors)}</caption>
          <colgroup>
            <col style={{ width: `${featureWidth}%` }} />
            {Array.from({ length: competitors.length + 1 }, (_, i) => (
              <col key={i} style={{ width: `${columnWidth}%` }} />
            ))}
          </colgroup>
          <thead>
            <tr className="border-b border-white/10">
              <th scope="col" className="sticky left-0 z-10 bg-[#161616] p-4 text-xs font-medium text-white/40 sm:p-6 sm:text-sm">
                Feature
              </th>
              <th scope="col" className="bg-[#00A9EE]/10 p-4 text-center text-base font-medium text-white sm:p-6 sm:text-lg">
                ToteDrive
              </th>
              {competitors.map((c) => (
                <th key={c.key} scope="col" className="p-4 text-center text-xs font-medium text-white/60 sm:p-6 sm:text-sm">
                  {c.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.feature} className="border-b border-white/10 last:border-b-0">
                <th scope="row" className="sticky left-0 z-10 bg-[#161616] p-4 font-light text-white/80 sm:px-6">
                  {row.feature}
                </th>
                <td className="bg-[#00A9EE]/10 p-4 text-center sm:px-6">
                  <Value value={row.tote} highlight />
                </td>
                {competitors.map((c) => (
                  <td key={c.key} className="p-4 text-center text-sm sm:px-5">
                    <Value value={row[c.key]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mx-auto mt-4 max-w-5xl px-2 text-center text-xs text-white/40 xl:max-w-6xl">
        Based on each provider&apos;s published plans, checked in December 2026. Plans differ by country
        and change over time. {names(competitors)} {competitors.length > 1 ? "are trademarks" : "is a trademark"}{" "}
        of {competitors.length > 1 ? "their" : "its"} owners.
      </p>
    </>
  );
}

/** Links to the one-to-one comparison pages, leaving out the page you're on. */
export function ComparisonLinks({ exclude }: { exclude?: string }) {
  const list = COMPETITORS.filter((c) => c.key !== exclude);
  return (
    <ul
      className={`mx-auto mt-10 grid max-w-5xl gap-3 sm:gap-4 xl:max-w-6xl ${list.length === 3 || list.length === 5 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
    >
      {list.map((c) => (
        <li key={c.key}>
          <Link
            href={comparisonPath(c.slug)}
            className="group flex items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-white/[0.03] px-6 py-6 transition-colors hover:border-[#00A9EE]/50 hover:bg-white/[0.06] sm:rounded-[28px] sm:px-8"
          >
            <span className="text-xl font-light tracking-tight text-white sm:text-2xl">
              ToteDrive <span className="text-white/40">vs.</span> {c.name}
            </span>
            <ArrowRight
              aria-hidden
              className="h-5 w-5 shrink-0 text-white/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#00A9EE]"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
