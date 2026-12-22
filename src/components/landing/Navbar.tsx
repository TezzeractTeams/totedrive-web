"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { NAV_LINKS, NAV_MENUS, type NavGroup, type NavMenu } from "@/lib/navigation";

const LINK = "opacity-80 transition-opacity hover:opacity-100";

function Soon() {
  return (
    <span className="ml-2 rounded-full border border-[#00A9EE]/40 bg-[#00A9EE]/10 px-1.5 py-px align-middle text-[10px] font-medium uppercase tracking-wide text-[#B6E6FA]">
      Soon
    </span>
  );
}

/** One column of a menu: its heading and its links. Shared by the desktop panel and the phone menu. */
function Group({ group, onNavigate }: { group: NavGroup; onNavigate: () => void }) {
  return (
    <div>
      <p className="px-2 text-sm font-medium text-white/45">{group.heading}</p>
      <ul className="mt-4 space-y-1.5">
        {group.items.map(({ label, href, soon, icon: Icon }) => (
          <li key={label}>
            <Link
              href={href}
              onClick={onNavigate}
              className="group flex min-h-11 items-center gap-3.5 rounded-xl px-2 py-1.5 text-[15px] font-light text-white transition-colors hover:bg-white/[0.07]"
            >
              {Icon && (
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center rounded-[10px] border border-white/10 bg-white/[0.06] text-[#B6E6FA] transition-colors group-hover:text-white"
                >
                  <Icon className="size-4" strokeWidth={1.5} />
                </span>
              )}
              <span>
                {label}
                {soon && <Soon />}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A top-bar menu that opens a full-width panel: on hover with a mouse, and on click or Enter otherwise. */
function DesktopMenu({
  menu,
  open,
  setOpen,
  onNavigate,
}: {
  menu: NavMenu;
  open: boolean;
  setOpen: (open: boolean) => void;
  onNavigate: () => void;
}) {
  const hovering = useRef(false);
  const panelId = `${menu.id}-menu`;

  return (
    // The negative margin makes the hover area reach the panel, so it does not close on the way down.
    <div
      data-menu={menu.id}
      className="-my-4 hidden py-4 md:block"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className={`flex items-center gap-1 text-base tracking-[-0.03em] text-white ${LINK}`}>
        {menu.href && (
          <Link href={menu.href} onClick={onNavigate}>
            {menu.label}
          </Link>
        )}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={menu.href ? `${menu.label} menu` : undefined}
          // A mouse click must not close what hovering has just opened.
          onClick={(e) => setOpen(e.detail > 0 && hovering.current ? true : !open)}
          className="flex cursor-pointer items-center gap-1"
        >
          {!menu.href && menu.label}
          <ChevronDown aria-hidden className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      {/* Always in the page (only hidden), so search engines can follow the links. */}
      <div
        id={panelId}
        className={`absolute inset-x-0 top-full mt-2 rounded-[15px] tz-menu-panel border border-white/10 bg-[rgba(17,17,17,0.72)] shadow-[0_16px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-200 before:absolute before:inset-x-0 before:-top-2 before:h-2 before:content-[''] ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-12 px-6 py-9">
          {menu.groups.map((group) => (
            <Group key={group.heading} group={group} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    </div>
  );
}

function TopLink({ label, href }: { label: string; href: string }) {
  return (
    <TezzeractText as="span" className={`${LINK} hidden md:inline`}>
      <Link href={href}>{label}</Link>
    </TezzeractText>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<NavMenu["id"] | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<NavMenu["id"] | null>(null);
  const navRef = useRef<HTMLElement>(null);
  // The pill is 80% wide at the top of the page and narrows to 56% as you scroll (both on desktop).
  const [e, setE] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / 160));
      setE(p * p * (3 - 2 * p));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  const lerp = (a: number, b: number) => a + (b - a) * 1;
  

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  useEffect(closeAll, [pathname]);

  useEffect(() => {
    if (!openMenu && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (openMenu) navRef.current?.querySelector<HTMLButtonElement>(`[data-menu="${openMenu}"] button`)?.focus();
      closeAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openMenu, mobileOpen]);

  const desktopMenu = (menu: NavMenu) => (
    <DesktopMenu
      key={menu.id}
      menu={menu}
      open={openMenu === menu.id}
      setOpen={(open) => setOpenMenu((current) => (open ? menu.id : current === menu.id ? null : current))}
      onNavigate={closeAll}
    />
  );
  const [product, solutions] = NAV_MENUS;

  return (
    <div className="relative z-50 h-0">
    <nav
      ref={navRef}
      aria-label="Main"
      style={{
        top: lerp(0, 20),
        height: lerp(68, 50),
        width: `calc(var(--pw0) + (var(--pw) - var(--pw0)) * ${e})`,
        borderRadius: lerp(0, 15),
        paddingLeft: lerp(24, 20),
        paddingRight: lerp(24, 5),
      }}
      className="fixed left-1/2 z-50 flex gap-6 -translate-x-1/2 items-center justify-between [--pw0:94%] [--pw:94%] lg:[--pw0:max(80%,770px)] lg:[--pw:max(56%,770px)]"
    >
      {/* The pill's glass is its own layer: a backdrop-filter on the nav would stop the menus inside it from blurring. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 border border-solid"
        style={{
          borderRadius: "inherit",
          background: `rgba(17, 17, 17, ${lerp(0, 0.8)})`,
          backdropFilter: `blur(${lerp(0, 10)}px)`,
          borderColor: `rgba(255, 255, 255, ${lerp(0, 0.1)})`,
          boxShadow: `0 16px 48px rgba(0, 0, 0, ${lerp(0, 0.5)}), 0 1px 0 rgba(255, 255, 255, ${lerp(0, 0.08)}) inset`,
        }}
      />
      <Link href="/">
        <img src="/images/brand/totedrive-full-gradient-icon-white-text.svg" alt="ToteDrive" width={103} height={16} className="tz-logo-dark h-4 w-auto shrink-0" />
        <img src="/images/brand/totedrive-full-gradient.svg" alt="ToteDrive" width={103} height={16} className="tz-logo-light h-4 w-auto shrink-0" />
      </Link>

      <div className="flex items-center gap-4 text-sm md:gap-6">
        {NAV_LINKS.before.map((link) => (
          <TopLink key={link.href} {...link} />
        ))}
        {desktopMenu(product)}
        {NAV_LINKS.between.map((link) => (
          <TopLink key={link.href} {...link} />
        ))}
        {desktopMenu(solutions)}
        {NAV_LINKS.after.map((link) => (
          <TopLink key={link.href} {...link} />
        ))}
        <a href="/waitlist">
          <TezzeractButton className="h-9 max-h-9 px-4 py-2 text-base font-normal tracking-[-0.03em] before:rounded-[inherit]" style={{ borderRadius: lerp(12, 15) }}>Join the waitlist</TezzeractButton>
        </a>
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((open) => !open)}
          className="flex h-9 w-9 cursor-pointer items-center justify-center text-white md:hidden"
        >
          {mobileOpen ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
        </button>
      </div>

      {/* Phone menu: the plain links, with Product and Solutions as sections that expand in place. */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full mt-2 max-h-[calc(100svh-96px)] overflow-y-auto rounded-[15px] tz-menu-panel border border-white/10 bg-[rgba(17,17,17,0.72)] shadow-[0_16px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl backdrop-saturate-150 px-5 py-3 md:hidden"
        >
          <ul>
            {[NAV_LINKS.before, [product], NAV_LINKS.between, [solutions], NAV_LINKS.after].map((part, i) => (
              <Fragment key={i}>
                {part.map((entry) =>
                  "groups" in entry ? (
                    <li key={entry.id} className="border-b border-white/10">
                      <div className="flex items-center justify-between text-base text-white">
                        {entry.href && (
                          <Link href={entry.href} onClick={closeAll} className="flex-1 py-3">
                            {entry.label}
                          </Link>
                        )}
                        <button
                          type="button"
                          aria-expanded={mobileSection === entry.id}
                          aria-controls={`mobile-${entry.id}`}
                          aria-label={entry.href ? `${entry.label} menu` : undefined}
                          onClick={() => setMobileSection((s) => (s === entry.id ? null : entry.id))}
                          className={`flex cursor-pointer items-center py-3 ${entry.href ? "pl-6" : "w-full justify-between"}`}
                        >
                          {!entry.href && entry.label}
                          <ChevronDown
                            aria-hidden
                            className={`h-4 w-4 transition-transform duration-300 ${mobileSection === entry.id ? "rotate-180" : ""}`}
                          />
                        </button>
                      </div>
                      {mobileSection === entry.id && (
                        <div id={`mobile-${entry.id}`} className="space-y-5 pb-5 pl-1">
                          {entry.groups.map((group) => (
                            <Group key={group.heading} group={group} onNavigate={closeAll} />
                          ))}
                        </div>
                      )}
                    </li>
                  ) : (
                    <li key={entry.href} className="border-b border-white/10">
                      <Link href={entry.href} onClick={closeAll} className="block py-3 text-base text-white">
                        {entry.label}
                      </Link>
                    </li>
                  ),
                )}
              </Fragment>
            ))}
          </ul>
        </div>
      )}
    </nav>
    </div>
  );
}
