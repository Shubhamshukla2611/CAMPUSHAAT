/**
 * Landing-page artwork.
 *
 * `heroArtwork` is the high-resolution CampusHaat still-life supplied by
 * the project owner: 1514×1039 native, kept at full size (never resized
 * or cropped) and served through `next/image`, which emits AVIF/WebP
 * variants sized to each viewport and pixel density.
 *
 * It replaces the earlier asset, which had to be extracted from the
 * Stitch "CampusHaat Dashboard" screen's `hero-bg` plate — a 496×382
 * flat mockup of the whole page whose still-life carried only ~281×242
 * real pixels. Stitch serves no larger version of that plate, so this
 * supplied asset is the first genuinely sharp source for the hero.
 *
 * The file is used as delivered apart from two integration steps, both
 * of which the approved hero design already relied on and neither of
 * which sharpens, blurs or crops it:
 *
 *   - a uniform tone shift of (-6, -1, +4), which maps the photo's left
 *     background onto the page cream `#F8F5EF` so the artwork meets the
 *     text column invisibly. The photo's own vignette is left intact, so
 *     the lower right still reads as natural shadow.
 *   - the artboard's own left-to-right wash reproduced as alpha (α 0.168
 *     at the artwork's left edge, clearing to 1.0 by CSS x=768), plus a
 *     6% top/bottom feather, so the generous cream negative space on the
 *     left is preserved exactly as approved.
 */
export const landingAssets = {
  heroArtwork: "/hero-still-life-2k.png",
};
