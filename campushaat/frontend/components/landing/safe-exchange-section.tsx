import { safetyPoints } from "./landing-content";
import { Reveal } from "./reveal";
import { IconDisc } from "./landing-icons";

/**
 * SafeExchangeSection — the trust model, and the target of the
 * header's "Safety" link.
 *
 * A photo column on the left (a gradient placeholder for now, in the
 * same background slot a real `<Image>` would fill later — see the
 * equivalent note on `WhyCampusHaatSection`'s `cardArt`) and a plain
 * checklist on the right, sitting directly on the page ground rather
 * than inside the `PixelPanel` card this used earlier — this is the
 * one editorial section in the reference that isn't boxed.
 */
export function SafeExchangeSection() {
  return (
    <section
      id="safety"
      className="scroll-mt-8 bg-[var(--lp-base)] py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 lg:px-8">
        <Reveal>
          {/* `items-center` keeps the shorter editorial column optically
              balanced against the five-item list rather than pooling all
              the slack under it. */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl lg:aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80"
                alt="Students on campus"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lp-olive)]">
                Safe campus exchange
              </p>
              <h2 className="font-black [-webkit-text-stroke:1px_currentColor] text-4xl leading-[1.05] tracking-tight text-[var(--lp-ink)] lg:text-5xl">
                You already share a campus.
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-[var(--lp-body)]">
                That is most of the safety story. The rest is knowing
                who you are messaging, where you are meeting, and that
                someone is listening if something goes wrong.
              </p>

              <div className="mt-9 flex flex-col gap-6">
                {safetyPoints.map((point) => (
                  <div key={point.title} className="flex items-center gap-4">
                    <IconDisc
                      name={point.icon}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--lp-disc)] text-[var(--lp-olive)]"
                    />
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-[var(--lp-ink)]">
                        {point.title}
                      </h3>
                      <p className="mt-0.5 text-[15px] leading-relaxed text-[var(--lp-body)]">
                        {point.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
