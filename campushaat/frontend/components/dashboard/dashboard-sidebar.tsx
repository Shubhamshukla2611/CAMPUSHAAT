import Link from "next/link";
import { clsx } from "clsx";
import type { CampusViewModel } from "@/backend/campuses/mappers/campus-to-view-model";

/**
 * DashboardSidebar — the fixed 256px rail of the finalized Stitch
 * "CampusHaat User Dashboard" screen.
 *
 * Reproduced verbatim from that export: an `#f1efe8` column with a
 * hairline right border, holding the plant mark and stacked
 * wordmark, a primary nav whose active row is a filled olive pill,
 * a secondary nav, then — pinned to the bottom — the "Post an Item"
 * button and the campus card with the campus photograph washed to
 * 20% behind it.
 *
 * The export draws its glyphs with Phosphor Icons. They are rendered
 * here with Material Symbols, the icon font this project already
 * loads app-wide in the root layout, so the screen does not pull in
 * a second icon library for one route.
 */
type NavItem = {
  label: string;
  icon: string;
  /**
   * Destination, or `null` for a row the export draws but this build
   * has no screen for. Those render as inert items rather than links,
   * so the rail still matches the design without shipping a link that
   * 404s.
   */
  href: string | null;
  badge?: string;
};

export type DashboardSidebarProps = {
  campus: CampusViewModel;
  /** Unread chat messages, rendered as the "My Chats" badge. */
  unreadChatsLabel: string | null;
  /** Whether the rail is showing. Toggled by the topbar's brand mark. */
  open: boolean;
  /** Closes the rail when a link is followed on small screens, where it
   *  overlays the content rather than sitting beside it. */
  onNavigate: () => void;
  /** Dismisses the drawer. Bound to the in-drawer close control, which
   *  small screens need because the drawer covers the topbar's toggle. */
  onClose: () => void;
  className?: string;
};

const secondaryNav: readonly NavItem[] = [
  { label: "Notifications", icon: "notifications", href: null, badge: "4" },
  { label: "Profile", icon: "person", href: "/profile" },
  { label: "Settings", icon: "settings", href: null },
];

function NavRow({
  item,
  active = false,
  onNavigate,
}: {
  item: NavItem;
  active?: boolean;
  onNavigate?: () => void;
}) {
  const className = clsx(
    "flex items-center rounded-xl px-4 py-2.5 text-sm font-bold transition-colors",
    item.badge ? "justify-between" : "gap-3",
    active ? "bg-[#4a5d23] text-white" : "text-gray-700",
    item.href ? "hover:bg-[#e6e3d8]" : "cursor-default opacity-60",
  );

  const content = (
    <>
      {item.badge ? (
        <>
          <span className="flex items-center gap-3">
            <span aria-hidden="true" className="material-symbols-outlined text-lg leading-none">
              {item.icon}
            </span>
            {item.label}
          </span>
          <span className="rounded-full bg-[#dcd9cc] px-2 py-0.5 text-xs font-bold">
            {item.badge}
          </span>
        </>
      ) : (
        <>
          <span aria-hidden="true" className="material-symbols-outlined text-lg leading-none">
            {item.icon}
          </span>
          {item.label}
        </>
      )}
    </>
  );

  if (!item.href) {
    return (
      <span aria-disabled="true" className={className}>
        {content}
      </span>
    );
  }

  return (
    <Link href={item.href} className={className} onClick={onNavigate}>
      {content}
    </Link>
  );
}

export function DashboardSidebar({
  campus,
  unreadChatsLabel,
  open,
  onNavigate,
  onClose,
  className,
}: DashboardSidebarProps) {
  const primaryNav: readonly NavItem[] = [
    { label: "Home", icon: "home", href: "/dashboard" },
    { label: "Browse", icon: "search", href: "/dashboard" },
    { label: "Categories", icon: "grid_view", href: "/dashboard" },
    {
      label: "My Chats",
      icon: "chat_bubble",
      href: "/messages",
      ...(unreadChatsLabel ? { badge: unreadChatsLabel } : {}),
    },
    { label: "My Listings", icon: "list", href: "/profile" },
    /* The profile screen carries the "Saved Items" tab; there is no
       standalone `/saved` route, and pointing at one 404'd. */
    { label: "Saved Items", icon: "favorite", href: "/profile" },
  ];

  return (
    <aside
      id="dashboard-nav"
      inert={!open || undefined}
      className={clsx(
        /* Two layouts from one element. At `lg`+ it is a normal 256px
           flex column and hiding it lets the feed reclaim the width. On
           a phone 256px of a 390px screen would leave the feed 134px, so
           there it overlays the content as a drawer and slides out of
           frame when closed rather than compressing anything. */
        "w-64 shrink-0 flex-col justify-between overflow-y-auto border-r border-gray-200/50 bg-[#f1efe8] p-6",
        "fixed inset-y-0 left-0 z-40 flex transition-transform duration-200 ease-out",
        "lg:static lg:z-auto lg:translate-x-0 lg:transition-none",
        open ? "translate-x-0" : "-translate-x-full lg:hidden",
        className,
      )}
    >
      <div>
        {/* Below `lg` the drawer covers the topbar, taking its brand-mark
            toggle with it — so the drawer carries its own header with the
            mark and an explicit close control. At `lg`+ the rail sits
            beside the topbar and this would just repeat the logo already
            a few pixels away, so it is dropped there. */}
        <div className="mb-8 flex items-center justify-between lg:hidden">
          <span className="flex items-center gap-2 text-[#4a5d23]">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-3xl leading-none"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              potted_plant
            </span>
            <span className="text-xl font-semibold leading-none tracking-wider">
              CAMPUSHAAT
            </span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-1 text-gray-600 transition-colors hover:bg-[#e6e3d8] hover:text-gray-900"
          >
            <span aria-hidden="true" className="material-symbols-outlined block text-xl leading-none">
              close
            </span>
          </button>
        </div>

        <nav aria-label="Main" className="mb-8 space-y-1">
          {primaryNav.map((item, index) => (
            <NavRow key={item.label} item={item} active={index === 0} onNavigate={onNavigate} />
          ))}
        </nav>

        <nav aria-label="Account" className="space-y-1">
          {secondaryNav.map((item) => (
            <NavRow key={item.label} item={item} onNavigate={onNavigate} />
          ))}
        </nav>
      </div>

      <div className="mt-8 space-y-4">
        <Link
          href="/listings/new"
          onClick={onNavigate}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#3c4a1c] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4a5d23]"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-lg leading-none">
            add
          </span>
          Post an Item
        </Link>

        <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 pb-16 shadow-sm">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url('${campus.heroImageUrl}')`,
              backgroundSize: "cover",
              backgroundPosition: "bottom",
            }}
          />
          <div className="relative z-10 flex items-start justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-800">
                {campus.displayName}
              </h3>
              <p className="mt-0.5 text-xs text-gray-500">Change Campus</p>
            </div>
            <button
              type="button"
              aria-label="Expand campus card"
              className="text-gray-400 transition-colors hover:text-gray-600"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-lg leading-none">
                open_in_full
              </span>
            </button>
          </div>
        </div>

      </div>
    </aside>
  );
}
