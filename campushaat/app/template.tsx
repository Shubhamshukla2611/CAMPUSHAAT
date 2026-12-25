/**
 * Root template — the page-entrance transition.
 *
 * `template.tsx` (rather than `layout.tsx`) because templates are given
 * a fresh key per route segment, so this wrapper remounts on every
 * navigation and re-runs its CSS entrance animation. A layout persists
 * and would animate only once, on first load.
 *
 * The animation itself lives in `globals.css` as `.page-transition`, a
 * ~240ms opacity fade with a 6px rise. It is deliberately short and
 * small: navigation should feel settled rather than animated, and a
 * longer or larger move reads as the page arriving late.
 *
 * Note the transform is transient — no `animation-fill-mode: forwards`
 * — so the wrapper holds no transform once the animation ends. That
 * matters because a transformed ancestor becomes the containing block
 * for `position: fixed` / `sticky` descendants (the listing detail
 * screen has both). During the animation they ride in with the page,
 * which is the intent; afterwards they anchor to the viewport again.
 *
 * `prefers-reduced-motion: reduce` drops the motion and the fade.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
