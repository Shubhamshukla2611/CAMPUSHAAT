import Link from "next/link";
import type { CategoryViewModel } from "@/backend/categories/mappers/category-to-view-model";

/**
 * CategoryRail — the horizontal category strip of the finalized
 * Stitch "CampusHaat User Dashboard" screen.
 *
 * A horizontally scrolling row of 90px columns, each an 80px white
 * tile with a 16px radius and a hairline border, with a small label
 * beneath it.
 *
 * The tiles carry `CategoryViewModel.icon` — the Material Symbol the
 * view model already names — rather than its `emoji`. The export drew
 * emoji, but rendered in the app they came out as full-colour vendor
 * artwork beside an otherwise olive-on-cream, line-drawn interface,
 * which read as clip-art dropped into an editorial page. The symbol
 * set is the one every other screen here uses, so the rail now matches
 * the rest of the app and inherits the brand olive.
 *
 * The eight tiles are not hardcoded here — they are the eight
 * canonical `Category` records, and both the icon and the label come
 * off `CategoryViewModel`, so the rail stays in step with the category
 * taxonomy rather than restating it.
 *
 * This is not `CategoryNav`: that component renders the marketplace
 * feed's caps filter chips, a different control entirely.
 */
export type CategoryRailProps = {
  categories: readonly CategoryViewModel[];
};

export function CategoryRail({ categories }: CategoryRailProps) {
  return (
    <section className="mb-12" aria-label="Categories">
      {/* Centred from `lg`, where the eight tiles (944px including gaps)
          comfortably clear the narrowest `lg` canvas. Below that they
          outgrow the width and the row scrolls, so it stays
          `justify-start` there — centring an overflowing flex row pushes
          its first items past the scroll origin, where they cannot be
          reached. */}
      <div className="flex justify-start gap-4 overflow-x-auto pb-4 lg:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            className="group flex w-[90px] shrink-0 flex-col items-center gap-3"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#e4e0d3] bg-white text-[#4a5d23] shadow-sm transition-all group-hover:border-[#4a5d23]/35 group-hover:bg-[#f4f2e9] group-hover:shadow-md">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[30px] leading-none"
              >
                {category.icon}
              </span>
            </div>
            <span className="text-xs font-bold text-gray-600 transition-colors group-hover:text-[#4a5d23]">
              {category.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
