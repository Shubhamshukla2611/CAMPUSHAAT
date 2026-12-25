import type { Metadata } from "next";
import { DM_Serif_Display, Manrope, Caveat } from "next/font/google";
import "@/styles/globals.css";

// Editorial / display face — used for hero headings, page headings,
// section headings, and important editorial titles. Regular weight only.
const displayFont = DM_Serif_Display({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

// UI / body face — used for navigation, buttons, search, product titles,
// prices, labels, body text, forms, chat, metadata, stats, captions.
const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const handwritingFont = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CampusHaat | Verified Student Marketplace",
  description:
    "Buy, sell, and trade with verified students within your campus community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Icon font rendered via `.material-symbols-outlined` spans across
            the dashboard, profile, messaging and listing screens. Not
            covered by `next/font/google` here because it's an icon font with
            variable axes, not a text typeface — loaded the same way the
            finalized Stitch export loads it. The `no-page-custom-font`
            rule below is a Pages-Router check that doesn't apply to the
            single App Router root layout — this link already loads
            app-wide. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* `display=block`, not `swap`. These glyphs are addressed by
            ligature name ("more_horiz", "arrow_back"), so with `swap` the
            fallback face renders the *word* until the icon font lands —
            a ~110px span where a 20px glyph belongs, which flashed as
            text and pushed the profile and listing-detail layouts into
            horizontal scroll on first paint. `block` keeps the glyph
            invisible for that moment instead. */}
        {/* `google-font-display` is disabled deliberately, not casually:
            it wants `swap` so text is never invisible, which is right for
            a text face and wrong for this one. Swapping in a fallback for
            an icon font paints the ligature *name*, not a glyph. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font, @next/next/google-font-display */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body
        className={`${displayFont.variable} ${bodyFont.variable} ${handwritingFont.variable}`}
      >
        {children}
      </body>
    </html>
  );
}