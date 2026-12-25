import Link from "next/link";
import { AutoHideHeader } from "@/components/layout/auto-hide-header";
import type { UserSummaryViewModel } from "@/backend/users/mappers/user-to-view-model";

/**
 * DashboardTopbar — the sticky search bar of the finalized Stitch
 * "CampusHaat User Dashboard" screen.
 *
 * Reproduced verbatim from that export: a `p-6` row that fades out
 * over the canvas with a `from-[#faf8f3] to-transparent` gradient,
 * a `max-w-xl` pill search field on white with a leading magnifier
 * and a trailing filter control, then chat and notification buttons
 * as white circles and the viewer's avatar ringed in white.
 *
 * The app's `SearchInput` / `IconButton` primitives are not used:
 * this screen's field is borderless on white with a `py-3` pill and
 * two inset controls, and its buttons are white shadowed circles —
 * neither matches those primitives.
 */
export type DashboardTopbarProps = {
  viewer: UserSummaryViewModel;
  searchPlaceholder: string;
  /** Whether the nav rail is currently showing — drives `aria-expanded`. */
  navOpen: boolean;
  onToggleNav: () => void;
};

export function DashboardTopbar({
  viewer,
  searchPlaceholder,
  navOpen,
  onToggleNav,
}: DashboardTopbarProps) {
  return (
    <AutoHideHeader className="flex items-center gap-4 bg-[#faf8f3] p-6 shadow-sm/0 data-[scrolled=true]:shadow-sm">
      {/* Brand mark doubles as the nav toggle. It lives here rather than
          in the rail because the rail is the thing being hidden — a
          control inside it could not bring it back. */}
      <button
        type="button"
        onClick={onToggleNav}
        aria-expanded={navOpen}
        aria-controls="dashboard-nav"
        aria-label={navOpen ? "Hide navigation" : "Show navigation"}
        className="group flex shrink-0 items-center gap-2 rounded-xl px-2 py-1.5 text-[#4a5d23] transition-colors hover:bg-[#ece9df] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5d23]/40"
      >
        <span
          aria-hidden="true"
          className="material-symbols-outlined text-3xl leading-none"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          potted_plant
        </span>
        <span className="hidden text-left sm:block">
          <span className="block text-xl font-semibold leading-none tracking-wider">
            CAMPUSHAAT
          </span>
          <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] opacity-80">
            Your Campus Marketplace
          </span>
        </span>
      </button>

      {/* `min-w-0` so the field can shrink past its intrinsic width — a
          flex item defaults to `min-width: auto`, which on a phone kept
          it wide enough to push the icon cluster off-screen. */}
      <div className="relative w-full min-w-0 max-w-xl">
        <span
          aria-hidden="true"
          className="material-symbols-outlined pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg leading-none text-gray-500"
        >
          search
        </span>
        <input
          type="text"
          placeholder={searchPlaceholder}
          aria-label="Search listings"
          className="w-full rounded-full border-none bg-white py-3 pl-12 pr-12 text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4a5d23]/20"
        />
        <button
          type="button"
          aria-label="Filters"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-gray-700"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-lg leading-none">
            tune
          </span>
        </button>
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-3">
        {/* The rail can now be hidden at any width, so "Post an Item" —
            which the export only puts in the rail — is surfaced here
            (icon-only, same olive fill) so it is never unreachable. */}
        <Link
          href="/listings/new"
          aria-label="Post an item"
          className="rounded-full bg-[#3c4a1c] p-2.5 text-white shadow-sm transition-colors hover:bg-[#4a5d23]"
        >
          <span aria-hidden="true" className="material-symbols-outlined block text-lg leading-none">
            add
          </span>
        </Link>
        <Link
          href="/messages"
          aria-label="Messages"
          className="rounded-full bg-white p-2.5 text-gray-600 shadow-sm transition-colors hover:text-gray-900"
        >
          <span aria-hidden="true" className="material-symbols-outlined block text-lg leading-none">
            chat_bubble
          </span>
        </Link>
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-full bg-white p-2.5 text-gray-600 shadow-sm transition-colors hover:text-gray-900"
        >
          <span aria-hidden="true" className="material-symbols-outlined block text-lg leading-none">
            notifications
          </span>
          <span
            aria-hidden="true"
            className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"
          />
        </button>
        <Link
          href="/profile"
          aria-label={viewer.name}
          className="ml-2 block h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm"
        >
          {viewer.avatarSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              alt={viewer.avatarAlt}
              className="h-full w-full object-cover"
              src={viewer.avatarSrc}
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center bg-[#e6e3d8] text-sm font-semibold text-[#4a5d23]">
              {viewer.initials}
            </span>
          )}
        </Link>
      </div>
    </AutoHideHeader>
  );
}
