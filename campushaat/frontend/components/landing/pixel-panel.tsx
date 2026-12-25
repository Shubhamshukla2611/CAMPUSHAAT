import { clsx } from "clsx";
import type { CSSProperties, ReactNode } from "react";
import { PixelCard } from "@/components/ui/pixel-card";

/**
 * PixelPanel — the landing page's large rounded panels, on `PixelCard`.
 *
 * The trust strip, "Why CampusHaat", "Safe campus exchange" and the
 * seller block are all the same object: a `rounded-3xl` panel with a
 * hairline and a soft shadow, differing only in ground colour and
 * padding. They share the pixel treatment too, so the configuration
 * lives here once rather than four times.
 *
 * `gap` is 12 rather than the 6 the category cards use. These panels
 * run the full 1216px rail and several hundred pixels tall; at gap 6
 * that is roughly 20,000 Pixel instances, every one of them stepped and
 * filled on each of 60 frames a second. Gap 12 quarters that to around
 * 5,000 and is visually indistinguishable at this size, because the
 * pixels are 2px against a panel this large either way.
 *
 * Padding is applied to the card itself, not an inner wrapper: the
 * canvas is taken out of flow and pinned to the border box, so it
 * ignores padding and still covers the whole panel, while the content
 * grid item respects it exactly as the original `div` did.
 */
export type PixelPanelProps = {
  /** Which ground the panel sits on. `olive` is the seller block. */
  tone?: "neutral" | "olive";
  /** Panel-level classes — padding, and any layout the caller needs. */
  className?: string;
  children: ReactNode;
};

export function PixelPanel({
  tone = "neutral",
  className,
  children,
}: PixelPanelProps) {
  return (
    <PixelCard
      gap={12}
      speed={35}
      colors="#dce4c6,#a8bd82,#5c6d3b"
      noFocus
      className={clsx(
        "h-auto w-full !aspect-auto place-items-stretch rounded-3xl shadow-[var(--lp-shadow-card)]",
        "[&_.pixel-canvas]:absolute [&_.pixel-canvas]:inset-0",
        className,
      )}
      style={
        {
          "--pixel-card-border": "var(--lp-line)",
          "--pixel-card-background":
            tone === "olive"
              ? "var(--lp-panel-olive)"
              : "var(--lp-panel)",
          "--pixel-card-active-color":
            tone === "olive" ? "#eaf1d6" : "#f0ecd9",
        } as CSSProperties
      }
    >
      <div className="relative z-10">{children}</div>
    </PixelCard>
  );
}
