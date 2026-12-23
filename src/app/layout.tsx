import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./light-preview.css";
import { Figtree } from "next/font/google";
import { cn } from "@/lib/utils";
import SmoothScroll from "@/components/SmoothScroll";
import HeadingReveal from "@/components/HeadingReveal";
import CustomCursor from "@/components/landing/CustomCursor";
import { SITE_URL } from "@/lib/site";

// Brand primary typeface. It also backs --font-manrope (see globals.css), which the
// component-library headings and a few scenes still reference by that name.
const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" });

export const viewport: Viewport = { themeColor: "#111111" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ToteDrive — Pay-as-you-go file storage",
  description:
    "Store and share your files with ToteDrive. No subscriptions, no tiers — just pay for the space you actually use.",
};

const THEME_SCRIPT = `try{if(localStorage.getItem("tz-theme")==="light")document.documentElement.classList.add("tz-light")}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The theme script adds .tz-light before React loads, so the class can differ from the server's.
    <html lang="en" className={cn("dark font-sans", figtree.variable)} suppressHydrationWarning>
      <head>
        {/* Applies the saved theme before the first paint, so light mode does not flash dark. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <SmoothScroll />
        <CustomCursor />
        <HeadingReveal />
        {children}
      </body>
    </html>
  );
}
