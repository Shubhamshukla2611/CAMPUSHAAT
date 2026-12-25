import { clsx } from "clsx";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

/**
 * InteractiveHoverButton — vendored from the 21st.dev registry and
 * adapted to this codebase.
 *
 * On hover a fill wipes across from the left, the resting label leaves
 * to the right, and the label returns behind the wipe with an arrow.
 *
 * Five deliberate departures from the upstream source:
 *
 *   1. Polymorphic. Upstream is a `<button>`, but every call site on the
 *      landing page navigates somewhere. Rendering navigation as a
 *      button would cost middle-click and cmd-click, "copy link
 *      address", crawlability, and would announce the wrong role — so
 *      `href` renders a Next `Link` (or a plain `<a>` for in-page
 *      anchors) and only a real action renders a `<button>`.
 *
 *   2. No `lucide-react`, no `cn`. This is not a shadcn project: there
 *      is no `components.json` and no `@/lib/utils`. Pulling in an icon
 *      package for one arrow — next to the inline SVGs and Material
 *      Symbols already here — and a `cn` wrapper over `clsx` +
 *      `tailwind-merge` would be two dependencies for no gain. The
 *      arrow is inline SVG and merging is plain `clsx`.
 *
 *   3. Themed by variant rather than by shadcn's `bg-background` /
 *      `bg-primary` / `text-primary-foreground`, which do not exist in
 *      the landing page's cream-and-olive palette.
 *
 *      The primary variants keep their solid fill at rest instead of
 *      taking upstream's outline-at-rest. The landing page's hierarchy
 *      depends on "Get Started" reading as a solid olive block before
 *      you touch it; the flood is a deeper olive over that, so the
 *      effect still plays without demoting the main call to action.
 *
 *   4. No fixed `w-32`. The labels here run from "Get Started" to
 *      "Login / Sign up", so width comes from padding, and the padding
 *      is wide enough that the hover layer's label-plus-arrow is not
 *      clipped by `overflow-hidden`.
 *
 *   5. The fill is a wipe, not upstream's expanding dot. The dot grew
 *      out of the middle of the control while the label was travelling
 *      right and the arrow was pointing right, so it read as a separate
 *      event rather than part of the same gesture.
 *
 * Honours `prefers-reduced-motion`: the labels and arrow swap without
 * sliding and the wipe does not play.
 */
type Variant =
  | "primary"
  | "secondary"
  | "inverse-primary"
  | "inverse-secondary";

const VARIANTS: Record<Variant, string> = {
  // Olive block on cream, inverting to white on hover — the mirror of
  // `secondary`, which goes the other way. The olive border is added on
  // hover on purpose: the page ground is #f9f6ef, so a white flood with
  // a transparent border would leave the control with no edge at all
  // and it would dissolve into the section behind it.
  primary:
    "border-transparent bg-[var(--lp-olive)] text-white shadow-[var(--lp-shadow-cta)] hover:border-[var(--lp-olive)] [--ihb-fill:#ffffff] [--ihb-fill-text:var(--lp-olive)]",
  // Outline on cream. Floods to olive, label flips to white.
  secondary:
    "border-[var(--lp-line-strong)] bg-transparent text-[var(--lp-olive)] [--ihb-fill:var(--lp-olive)] [--ihb-fill-text:#ffffff]",
  // White block on the olive sections. Floods to the page band.
  "inverse-primary":
    "border-transparent bg-white text-[var(--lp-olive)] shadow-[0_2px_4px_rgba(0,0,0,0.14),0_12px_28px_-12px_rgba(0,0,0,0.4)] [--ihb-fill:var(--lp-band)] [--ihb-fill-text:var(--lp-olive)]",
  // Outline on the olive sections. Floods white, label flips to olive.
  "inverse-secondary":
    "border-white/35 bg-transparent text-white [--ihb-fill:#ffffff] [--ihb-fill-text:var(--lp-olive)]",
};

type CommonProps = {
  text: string;
  variant?: Variant;
  className?: string;
};

type AsLink = CommonProps & {
  href: string;
  onClick?: never;
  type?: never;
};

type AsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type InteractiveHoverButtonProps = AsLink | AsButton;

function ArrowGlyph() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Inner({ text }: { text: string }): ReactNode {
  return (
    <>
      {/* The fill. A left-to-right wipe rather than upstream's expanding
          dot: everything else in this control already moves rightward —
          the label exits right, the arrow points right — so a bubble
          growing out of the middle fought that. `scale-x` from a left
          origin is also transform-only, so it composites on the GPU and
          never reflows. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 z-0 origin-left scale-x-0 bg-[var(--ihb-fill)] transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 motion-reduce:transition-none"
      />

      {/* Resting label. Leaves to the right as the wipe passes. */}
      <span className="relative z-20 inline-block transition-all duration-300 group-hover:translate-x-6 group-hover:opacity-0 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
        {text}
      </span>

      {/* Hover label. Enters from the left, following the wipe, so the
          whole control reads as one rightward movement.

          `aria-hidden` because it is a second copy of the same words:
          both labels live in the DOM at once, so without this every
          button announces its name twice ("Get Started Get Started").
          Upstream has the same duplication. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 z-20 flex -translate-x-6 items-center justify-center gap-2 text-[var(--ihb-fill-text)] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:translate-x-0 motion-reduce:transition-none"
      >
        <span>{text}</span>
        <ArrowGlyph />
      </span>
    </>
  );
}

const BASE =
  "group relative isolate inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border px-8 py-3.5 text-center font-semibold transition-colors";

export function InteractiveHoverButton(props: InteractiveHoverButtonProps) {
  const { text, variant = "primary", className } = props;
  const classes = clsx(BASE, VARIANTS[variant], className);

  if (props.href !== undefined) {
    // In-page anchors stay plain <a>; the router has nothing to do for
    // a same-document hash, and Link would only add overhead.
    const isHash = props.href.startsWith("#");
    if (isHash) {
      return (
        <a href={props.href} className={classes}>
          <Inner text={text} />
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        <Inner text={text} />
      </Link>
    );
  }

  // `text` / `variant` / `className` are this component's own API and
  // must not reach the DOM; everything else is a real button attribute.
  const domProps = { ...props } as Partial<AsButton>;
  delete domProps.text;
  delete domProps.variant;
  delete domProps.className;

  return (
    <button type="button" className={classes} {...domProps}>
      <Inner text={text} />
    </button>
  );
}

export default InteractiveHoverButton;
