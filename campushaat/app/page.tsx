import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/landing-page";

export const metadata: Metadata = {
  title: "CampusHaat - The Marketplace Exclusively for Students",
  description: "Buy, sell and exchange items within your campus.",
};

/**
 * Home ("/") — the public landing screen.
 *
 * Stitch: "CampusHaat Dashboard",
 * projects/7622826422898736329/screens/1224f04288804ab598e01994a5f10736.
 *
 * The export is static marketing content end to end — no listings,
 * users or campuses appear on it — so this route renders the
 * presentational `LandingPage` directly and touches no repository.
 * The authenticated browsing experience lives at `/dashboard`. (An
 * earlier `/marketplace` feed route has been removed; everything that
 * pointed at it now points at the dashboard.)
 */
export default function Home() {
  return <LandingPage />;
}
