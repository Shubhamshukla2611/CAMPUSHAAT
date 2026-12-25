import type { JSX } from "react";

/**
 * Landing-page icon set.
 *
 * Every glyph is an inline SVG drawn on the same 24×24 grid with a
 * 2px round-joined stroke and no fill — exactly the treatment the
 * Stitch hero's trust strip uses, so the sections below the fold read
 * as the same drawing hand. No icon font and no illustration set is
 * introduced.
 */
export type LandingIconName =
  | "shield-check"
  | "lock"
  | "chat"
  | "archive"
  | "compass"
  | "handshake"
  | "textbooks"
  | "electronics"
  | "dorm"
  | "clothing"
  | "misc"
  | "verified"
  | "profile"
  | "campus"
  | "report"
  | "tag";

const paths: Record<LandingIconName, JSX.Element> = {
  "shield-check": (
    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  ),
  lock: (
    <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  ),
  chat: (
    <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  ),
  archive: (
    <path d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" />
    </>
  ),
  handshake: (
    <path d="M8 13l2.5 2.5a1.5 1.5 0 002.12 0L18 10.5M4 9l3-3 3 1.5L13 5l3 1.5 4 1.5M4 9v6l3 3M20 8v7l-2 2" />
  ),
  textbooks: (
    <path d="M4 5.5A1.5 1.5 0 015.5 4H10a2 2 0 012 2v13a2 2 0 00-2-2H5.5A1.5 1.5 0 014 15.5v-10zM20 5.5A1.5 1.5 0 0018.5 4H14a2 2 0 00-2 2v13a2 2 0 012-2h4.5a1.5 1.5 0 001.5-1.5v-10z" />
  ),
  electronics: (
    <path d="M4 6a1 1 0 011-1h14a1 1 0 011 1v9H4V6zM2 19h20M9.5 15v4M14.5 15v4" />
  ),
  dorm: (
    <path d="M3 18v-6a2 2 0 012-2h14a2 2 0 012 2v6M3 18h18M3 18v2M21 18v2M6 10V7a1 1 0 011-1h4a1 1 0 011 1v3" />
  ),
  clothing: (
    <path d="M9 4l3 2 3-2 5 3-2.5 3.5L16 10v10H8V10l-1.5.5L4 7l5-3z" />
  ),
  misc: (
    <>
      <circle cx="7" cy="17" r="3" />
      <circle cx="17" cy="17" r="3" />
      <path d="M10 17h4M7 17l3.5-8H9M14.5 9L17 17M13 9h4" />
    </>
  ),
  verified: (
    <path d="M12 3l2.5 1.8 3-.2 1 2.9 2.4 1.8-1.2 2.8 1.2 2.8-2.4 1.8-1 2.9-3-.2L12 21l-2.5-1.8-3 .2-1-2.9L3.1 14.7 4.3 12 3.1 9.2l2.4-1.8 1-2.9 3 .2L12 3zM9.4 12.2l1.9 1.9 3.5-3.9" />
  ),
  profile: (
    <path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20a7.5 7.5 0 0115 0" />
  ),
  campus: (
    <path d="M3 10.2L12 6l9 4.2L12 14.4 3 10.2zM6.5 11.9v3.4c0 .9 2.46 2 5.5 2s5.5-1.1 5.5-2v-3.4M21 10.2V14" />
  ),
  report: (
    <path d="M12 9v4m0 3.5v.01M10.3 4.2L2.9 17a2 2 0 001.7 3h14.8a2 2 0 001.7-3L13.7 4.2a2 2 0 00-3.4 0z" />
  ),
  tag: (
    <>
      <path d="M20.6 12.6L12 21.2 3.4 12.6A2 2 0 012.8 11V4.8A2 2 0 014.8 2.8H11a2 2 0 011.6.6l8 8a2 2 0 010 2.8z" />
      <circle cx="7.5" cy="7.5" r="1.2" />
    </>
  ),
};

type LandingIconProps = {
  name: LandingIconName;
  className?: string;
};

export function LandingIcon({ name, className }: LandingIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className ?? "h-6 w-6"}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      {paths[name]}
    </svg>
  );
}

/**
 * The 48px `#E5E2D8` disc the trust strip puts its glyphs in, reused
 * verbatim so every icon below the fold sits in the same container.
 */
export function IconDisc({
  name,
  className,
}: {
  name: LandingIconName;
  className?: string;
}) {
  return (
    <div
      className={
        className ??
        "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--lp-disc)] text-[var(--lp-olive)]"
      }
    >
      <LandingIcon name={name} />
    </div>
  );
}
