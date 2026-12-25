"use client";

import { clsx } from "clsx";
import { gsap } from "gsap";
import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
} from "react";
import type { CSSProperties, ReactNode, RefObject } from "react";
import "./magic-bento.css";

/**
 * MagicBento — vendored from React Bits (reactbits.dev), ported to
 * TypeScript for this codebase.
 *
 * Upstream ships one orchestrator component (`MagicBento`) that hides
 * a hardcoded six-card demo grid, a `ParticleCard` and a plain-`div`
 * fallback for when particles are off, and a `useMobileDetection`
 * hook baked in. Split here into three primitives instead — real
 * content and device/motion gating are this codebase's job, not this
 * file's:
 *
 *   - `MagicBentoCard` — one interactive tile: a border glow and
 *     drifting particles on hover, a 3D tilt and a slight pull toward
 *     the cursor, and a click ripple. Upstream's `ParticleCard` and
 *     particle-less fallback `div` are folded into this one component
 *     — `enableStars` just gates whether hover spawns particles,
 *     rather than the caller choosing between two implementations
 *     that otherwise duplicate the tilt/magnetism/click wiring.
 *   - `MagicBentoSpotlight` — the cursor-following glow across a
 *     whole grid, mounted once per grid via `gridRef`.
 *   - `MagicBentoGrid` — the bento layout itself. The `nth-child`
 *     spans in `magic-bento.css` give two cards a 2×2 footprint among
 *     four uniform ones, which only produces the intended shape for
 *     exactly six children; this is deliberately not generalised for
 *     an arbitrary count.
 *
 * Neither this file nor `magic-bento.css` disables itself under
 * `prefers-reduced-motion` or on touch devices on its own — every
 * upstream default here is pointer-driven, so the caller is expected
 * to pass `disableAnimations` for both. The stylesheet does drop the
 * static border-glow ring under reduced motion regardless, since that
 * one keeps a hover state and isn't purely decorative motion.
 */
const DEFAULT_PARTICLE_COUNT = 10;
const DEFAULT_SPOTLIGHT_RADIUS = 280;
const DEFAULT_GLOW_COLOR = "62, 78, 32";

function createParticleElement(x: number, y: number, color: string) {
  const el = document.createElement("div");
  el.className = "magic-bento-particle";
  el.style.cssText = `
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(${color}, 1);
    box-shadow: 0 0 6px rgba(${color}, 0.6);
    left: ${x}px;
    top: ${y}px;
  `;
  return el;
}

function calculateSpotlightValues(radius: number) {
  return {
    proximity: radius * 0.5,
    fadeDistance: radius * 0.75,
  };
}

function updateCardGlowProperties(
  card: HTMLElement,
  mouseX: number,
  mouseY: number,
  glow: number,
  radius: number,
) {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;

  card.style.setProperty("--glow-x", `${relativeX}%`);
  card.style.setProperty("--glow-y", `${relativeY}%`);
  card.style.setProperty("--glow-intensity", glow.toString());
  card.style.setProperty("--glow-radius", `${radius}px`);
}

export type MagicBentoCardProps = {
  children: ReactNode;
  className?: string;
  /** Optional decorative art behind the content — sized, positioned
   *  and given its own opacity/color entirely by the caller; this
   *  component only guarantees it stays behind `children` and outside
   *  the content's flex layout. */
  background?: ReactNode;
  backgroundColor?: string;
  borderColor?: string;
  borderRadius?: number;
  disableAnimations?: boolean;
  particleCount?: number;
  glowColor?: string;
  enableTilt?: boolean;
  enableStars?: boolean;
  enableBorderGlow?: boolean;
  enableMagnetism?: boolean;
  clickEffect?: boolean;
};

export function MagicBentoCard({
  children,
  className = "",
  background,
  backgroundColor = "#ffffff",
  borderColor = "rgba(0, 0, 0, 0.08)",
  borderRadius = 20,
  disableAnimations = false,
  particleCount = DEFAULT_PARTICLE_COUNT,
  glowColor = DEFAULT_GLOW_COLOR,
  enableTilt = true,
  enableStars = true,
  enableBorderGlow = true,
  enableMagnetism = true,
  clickEffect = true,
}: MagicBentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const isHoveredRef = useRef(false);
  const memoizedParticles = useRef<HTMLDivElement[]>([]);
  const particlesInitialized = useRef(false);
  const magnetismAnimationRef = useRef<gsap.core.Tween | null>(null);

  const initializeParticles = useCallback(() => {
    if (particlesInitialized.current || !cardRef.current) return;

    const { width, height } = cardRef.current.getBoundingClientRect();
    memoizedParticles.current = Array.from({ length: particleCount }, () =>
      createParticleElement(Math.random() * width, Math.random() * height, glowColor),
    );
    particlesInitialized.current = true;
  }, [particleCount, glowColor]);

  const clearAllParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    magnetismAnimationRef.current?.kill();

    particlesRef.current.forEach((particle) => {
      gsap.to(particle, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: "back.in(1.7)",
        onComplete: () => {
          particle.parentNode?.removeChild(particle);
        },
      });
    });
    particlesRef.current = [];
  }, []);

  const animateParticles = useCallback(() => {
    if (!cardRef.current || !isHoveredRef.current) return;

    if (!particlesInitialized.current) {
      initializeParticles();
    }

    memoizedParticles.current.forEach((particle, index) => {
      const timeoutId = setTimeout(() => {
        if (!isHoveredRef.current || !cardRef.current) return;

        const clone = particle.cloneNode(true) as HTMLDivElement;
        cardRef.current.appendChild(clone);
        particlesRef.current.push(clone);

        gsap.fromTo(
          clone,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.7)" },
        );

        gsap.to(clone, {
          x: (Math.random() - 0.5) * 100,
          y: (Math.random() - 0.5) * 100,
          rotation: Math.random() * 360,
          duration: 2 + Math.random() * 2,
          ease: "none",
          repeat: -1,
          yoyo: true,
        });

        gsap.to(clone, {
          opacity: 0.3,
          duration: 1.5,
          ease: "power2.inOut",
          repeat: -1,
          yoyo: true,
        });
      }, index * 100);

      timeoutsRef.current.push(timeoutId);
    });
  }, [initializeParticles]);

  useEffect(() => {
    const element = cardRef.current;
    if (disableAnimations || !element) return;

    const handleMouseEnter = () => {
      isHoveredRef.current = true;
      if (enableStars) animateParticles();

      if (enableTilt) {
        gsap.to(element, {
          rotateX: 5,
          rotateY: 5,
          duration: 0.3,
          ease: "power2.out",
          transformPerspective: 1000,
        });
      }
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
      if (enableStars) clearAllParticles();

      if (enableTilt) {
        gsap.to(element, { rotateX: 0, rotateY: 0, duration: 0.3, ease: "power2.out" });
      }

      if (enableMagnetism) {
        gsap.to(element, { x: 0, y: 0, duration: 0.3, ease: "power2.out" });
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!enableTilt && !enableMagnetism) return;

      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      if (enableTilt) {
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;
        gsap.to(element, {
          rotateX,
          rotateY,
          duration: 0.1,
          ease: "power2.out",
          transformPerspective: 1000,
        });
      }

      if (enableMagnetism) {
        const magnetX = (x - centerX) * 0.05;
        const magnetY = (y - centerY) * 0.05;
        magnetismAnimationRef.current = gsap.to(element, {
          x: magnetX,
          y: magnetY,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    const handleClick = (event: MouseEvent) => {
      if (!clickEffect) return;

      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const maxDistance = Math.max(
        Math.hypot(x, y),
        Math.hypot(x - rect.width, y),
        Math.hypot(x, y - rect.height),
        Math.hypot(x - rect.width, y - rect.height),
      );

      const ripple = document.createElement("div");
      ripple.style.cssText = `
        position: absolute;
        width: ${maxDistance * 2}px;
        height: ${maxDistance * 2}px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(${glowColor}, 0.35) 0%, rgba(${glowColor}, 0.16) 30%, transparent 70%);
        left: ${x - maxDistance}px;
        top: ${y - maxDistance}px;
        pointer-events: none;
        z-index: 1000;
      `;

      element.appendChild(ripple);

      gsap.fromTo(
        ripple,
        { scale: 0, opacity: 1 },
        {
          scale: 1,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          onComplete: () => ripple.remove(),
        },
      );
    };

    element.addEventListener("mouseenter", handleMouseEnter);
    element.addEventListener("mouseleave", handleMouseLeave);
    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("click", handleClick);

    return () => {
      isHoveredRef.current = false;
      element.removeEventListener("mouseenter", handleMouseEnter);
      element.removeEventListener("mouseleave", handleMouseLeave);
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("click", handleClick);
      clearAllParticles();
    };
  }, [
    disableAnimations,
    enableTilt,
    enableStars,
    enableMagnetism,
    clickEffect,
    glowColor,
    animateParticles,
    clearAllParticles,
  ]);

  return (
    <div
      ref={cardRef}
      className={clsx("magic-bento-card", enableBorderGlow && "magic-bento-card--border-glow", className)}
      style={
        {
          background: backgroundColor,
          border: `1px solid ${borderColor}`,
          borderRadius,
          "--glow-color": glowColor,
        } as CSSProperties
      }
    >
      {background ? (
        <div className="magic-bento-card__background" aria-hidden="true">
          {background}
        </div>
      ) : null}
      <div className="magic-bento-card__content">{children}</div>
    </div>
  );
}

export type MagicBentoSpotlightProps = {
  gridRef: RefObject<HTMLElement | null>;
  disableAnimations?: boolean;
  spotlightRadius?: number;
  glowColor?: string;
};

/** Renders nothing itself — it mounts a `position: fixed` glow onto
 *  `document.body` for the lifetime of the effect and drives it from
 *  a document-level pointer listener, matching upstream. Scoped to
 *  `gridRef`'s nearest `.magic-bento-section` ancestor, so the glow
 *  only appears while the pointer is over that grid even though the
 *  listener itself is global. */
export function MagicBentoSpotlight({
  gridRef,
  disableAnimations = false,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  glowColor = DEFAULT_GLOW_COLOR,
}: MagicBentoSpotlightProps) {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (disableAnimations || !gridRef.current) return;

    const spotlight = document.createElement("div");
    spotlight.className = "magic-bento-spotlight";
    spotlight.style.cssText = `
      width: 700px;
      height: 700px;
      background: radial-gradient(circle,
        rgba(${glowColor}, 0.16) 0%,
        rgba(${glowColor}, 0.08) 15%,
        rgba(${glowColor}, 0.04) 25%,
        rgba(${glowColor}, 0.02) 40%,
        rgba(${glowColor}, 0.01) 65%,
        transparent 70%
      );
    `;
    document.body.appendChild(spotlight);
    spotlightRef.current = spotlight;

    const handleMouseMove = (event: MouseEvent) => {
      const grid = gridRef.current;
      const spot = spotlightRef.current;
      if (!grid || !spot) return;

      const section = grid.closest(".magic-bento-section");
      const rect = section?.getBoundingClientRect();
      const mouseInside =
        !!rect &&
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      const cards = grid.querySelectorAll<HTMLElement>(".magic-bento-card");

      if (!mouseInside) {
        gsap.to(spot, { opacity: 0, duration: 0.3, ease: "power2.out" });
        cards.forEach((card) => card.style.setProperty("--glow-intensity", "0"));
        return;
      }

      const { proximity, fadeDistance } = calculateSpotlightValues(spotlightRadius);
      let minDistance = Infinity;

      cards.forEach((card) => {
        const cardRect = card.getBoundingClientRect();
        const centerX = cardRect.left + cardRect.width / 2;
        const centerY = cardRect.top + cardRect.height / 2;
        const distance =
          Math.hypot(event.clientX - centerX, event.clientY - centerY) -
          Math.max(cardRect.width, cardRect.height) / 2;
        const effectiveDistance = Math.max(0, distance);
        minDistance = Math.min(minDistance, effectiveDistance);

        let glowIntensity = 0;
        if (effectiveDistance <= proximity) {
          glowIntensity = 1;
        } else if (effectiveDistance <= fadeDistance) {
          glowIntensity = (fadeDistance - effectiveDistance) / (fadeDistance - proximity);
        }

        updateCardGlowProperties(card, event.clientX, event.clientY, glowIntensity, spotlightRadius);
      });

      gsap.to(spot, { left: event.clientX, top: event.clientY, duration: 0.1, ease: "power2.out" });

      const targetOpacity =
        minDistance <= proximity
          ? 0.8
          : minDistance <= fadeDistance
            ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8
            : 0;

      gsap.to(spot, {
        opacity: targetOpacity,
        duration: targetOpacity > 0 ? 0.2 : 0.5,
        ease: "power2.out",
      });
    };

    const handleDocumentLeave = () => {
      gridRef.current?.querySelectorAll<HTMLElement>(".magic-bento-card").forEach((card) => {
        card.style.setProperty("--glow-intensity", "0");
      });
      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3, ease: "power2.out" });
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleDocumentLeave);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleDocumentLeave);
      spotlightRef.current?.parentNode?.removeChild(spotlightRef.current);
      spotlightRef.current = null;
    };
  }, [gridRef, disableAnimations, spotlightRadius, glowColor]);

  return null;
}

export type MagicBentoGridProps = {
  children: ReactNode;
  className?: string;
};

/** The bento layout. `magic-bento.css`'s `nth-child` spans are
 *  tailored to exactly six children — two land in a 2×2 footprint
 *  among four uniform ones, which is what makes the shape read as
 *  bento rather than an even grid. Pass a different count and the
 *  grid still lays out (auto-flow fills the rest), just not into that
 *  intended silhouette. */
export const MagicBentoGrid = forwardRef<HTMLDivElement, MagicBentoGridProps>(
  function MagicBentoGrid({ children, className }, ref) {
    return (
      <div ref={ref} className={clsx("magic-bento-grid magic-bento-section", className)}>
        {children}
      </div>
    );
  },
);
