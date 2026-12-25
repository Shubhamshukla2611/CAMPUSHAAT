import { faqs } from "./landing-content";
import { Reveal } from "./reveal";
import "./faq-section.css";

/**
 * FaqSection — the questions a first-time seller actually stops on.
 *
 * Native `<details>` / `<summary>`, not a JS disclosure: it is keyboard
 * operable, announces its expanded state correctly, is reachable by
 * find-on-page, and works with JavaScript off. The stylesheet only adds
 * the opening animation and the chevron.
 *
 * The items are deliberately left independent rather than made into a
 * single-open accordion — comparing two answers is a normal thing to
 * want here, and forcing one shut to read another is friction with no
 * benefit.
 */
export function FaqSection() {
  return (
    <section
      aria-label="Frequently asked questions"
      className="bg-[linear-gradient(to_bottom,var(--lp-base)_0%,var(--lp-band)_70px,var(--lp-band)_calc(100%-70px),var(--lp-base)_100%)] py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lp-olive)]">
              Questions
            </p>
            <h2 className="font-black [-webkit-text-stroke:1px_currentColor] text-4xl leading-[1.05] tracking-tight text-[var(--lp-ink)] lg:text-5xl">
              Before you list your first thing.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[var(--lp-body)]">
              The short answers. If something here is not covered, the
              contact link at the bottom of the page reaches a person.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div>
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className={
                    index === 0
                      ? "faq-item group py-5"
                      : "faq-item group border-t border-[var(--lp-line)] py-5"
                  }
                >
                  <summary className="flex items-start justify-between gap-6 text-base font-semibold text-[var(--lp-ink)] transition-colors hover:text-[var(--lp-olive)]">
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className="faq-chevron mt-0.5 shrink-0 text-[var(--lp-olive)]"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M6 9l6 6 6-6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </summary>
                  <p className="faq-answer mt-3 max-w-2xl pr-10 text-[15px] leading-relaxed text-[var(--lp-body)]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
