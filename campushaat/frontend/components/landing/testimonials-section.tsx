import { BorderGlow } from "@/components/ui/border-glow";
import { testimonials } from "./landing-content";
import { Reveal } from "./reveal";
import "./testimonials-section.css";

/**
 * TestimonialsSection — what students say, on a continuous marquee.
 *
 * The quote list is rendered twice into one track that slides -50%
 * forever, which is what makes the loop seamless: the second copy
 * arrives exactly where the first started. Only the first copy is read
 * by assistive tech — the duplicate is `aria-hidden`, since it is the
 * same six quotes and hearing them twice would be noise.
 *
 * The marquee pauses on hover and on focus-within, so a quote can
 * actually be read and any focusable content inside stays reachable.
 *
 * These quotes are placeholder copy, not real students; see the note
 * over `testimonials` in `landing-content.ts`.
 */
export function TestimonialsSection() {
  const cards = testimonials.map((testimonial) => (
    <BorderGlow
      key={testimonial.name}
      backgroundColor="#ffffff"
      borderRadius={16}
      glowRadius={28}
      edgeSensitivity={25}
      className="mx-2.5 w-[320px] shrink-0 sm:w-[360px]"
      innerClassName="h-full justify-between p-6"
    >
      <figure>
        <blockquote className="text-[15px] leading-relaxed text-[var(--lp-body)]">
          “{testimonial.quote}”
        </blockquote>
        <figcaption className="mt-5 border-t border-[var(--lp-line)] pt-4">
          <span className="block text-sm font-semibold text-[var(--lp-ink)]">
            {testimonial.name}
          </span>
          <span className="mt-0.5 block text-[13px] text-[var(--lp-muted)]">
            {testimonial.detail}
          </span>
        </figcaption>
      </figure>
    </BorderGlow>
  ));

  return (
    <section
      aria-label="What students say"
      className="bg-[var(--lp-base)] py-20 lg:py-28"
    >
      <div className="mx-auto mb-12 w-full max-w-[1400px] px-6 lg:mb-16 lg:px-12">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lp-olive)]">
            What students say
          </p>
          <h2 className="max-w-2xl font-black [-webkit-text-stroke:1px_currentColor] text-4xl leading-[1.05] tracking-tight text-[var(--lp-ink)] lg:text-5xl">
            The people already doing this.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--lp-body)]">
            Every exchange on CampusHaat is two students and a short
            walk. Here is how that has gone.
          </p>
        </Reveal>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          <div className="flex">{cards}</div>
          <div className="flex" aria-hidden="true">
            {cards}
          </div>
        </div>
      </div>
    </section>
  );
}
