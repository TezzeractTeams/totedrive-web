import { cn } from "@/lib/utils";
import Link from "next/link";
import BackToTop from "@/components/landing/BackToTop";
import FooterMark from "@/components/landing/FooterMark";
import { SOLUTIONS, solutionPath } from "@/lib/solutions";
import { PRODUCT_PAGES } from "@/lib/product";

// Layout after bloop.wtf's footer, in dark: a big two-line headline with an icon tile set into it,
// three link columns spread across the width, a slim legal row, then the giant ToteDrive wordmark.

const COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "/features" },
      ...PRODUCT_PAGES.map((p) => ({ label: p.name, href: `/product/${p.slug}` })),
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      ...SOLUTIONS.map((s) => ({ label: s.name, href: solutionPath(s.slug) })),
      { label: "All solutions", href: "/solutions" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/company" },
      { label: "Contact", href: "/contact" },
      { label: "Cost calculator", href: "/#calculator" },
    ],
  },
];

const LINK = "text-[15px] text-white/75 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 pt-24 md:pt-32">
        {/* Headline */}
        <h2
          className="tz-heading text-center text-[clamp(1.9rem,8.4vw,7rem)] leading-[1.04] tracking-[-0.04em]"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          Storage that follows
          <span className="flex items-center justify-center gap-[0.18em]">
            <FooterMark />
            <span>your files</span>
          </span>
        </h2>

        {/* Link columns: spread across the full width, lined up with the legal row below (left, centre, right). */}
        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 md:mt-24">
          {COLUMNS.map((col, i) => (
            <nav
              key={col.heading}
              aria-label={col.heading}
              // On phones the long Solutions list spans two rows, so Company tucks in under Product.
              className={cn(
                col.heading === "Solutions" && "row-span-2 sm:row-span-1",
                i === 1 && "sm:justify-self-center",
                i === 2 && "sm:justify-self-end",
              )}
            >
              <h3 className="text-[15px] text-white/40">{col.heading}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={LINK}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

        </div>

        {/* Legal row */}
        <div className="mt-16 flex flex-col items-center gap-5 text-sm md:mt-24 md:grid md:grid-cols-3 md:gap-0">
          <div className="md:justify-self-start">
            <BackToTop />
          </div>
          <nav aria-label="Legal" className="flex gap-6 text-white/45 md:justify-self-center">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </nav>
          <p className="text-white/45 md:justify-self-end">© {new Date().getFullYear()} Tezzeract. All rights reserved.</p>
        </div>
      </div>

      <div className="relative mt-10 md:mt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/2 h-[60%] w-[70%] -translate-x-1/2 translate-y-1/2 rounded-full bg-[radial-gradient(circle,#00A9EE_0%,#00378A_60%,transparent_85%)] opacity-30 blur-3xl"
        />
        <div aria-hidden className="pointer-events-none relative mx-auto w-[88%] max-w-[1400px] select-none pb-6">
          <img src="/images/brand/totedrive-wordmark-white.svg" alt="" width={1182} height={219} className="tz-logo-dark h-auto w-full opacity-15" />
          <img src="/images/brand/totedrive-wordmark-gradient.svg" alt="" width={1182} height={219} className="tz-logo-light h-auto w-full opacity-20" />
        </div>
      </div>
    </footer>
  );
}
