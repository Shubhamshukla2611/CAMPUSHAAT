"use client";

import { useState } from "react";
import { WarpText } from "@/components/ui/warp-text";

const HEADLINE = "The Marketplace\nExclusively for\nStudents.";

export function HeroHeadline() {
  const [warpSupported, setWarpSupported] = useState(true);

  if (!warpSupported) {
    return (
      <h1 className="mb-6 flex flex-col items-start font-[family-name:var(--font-display)] text-[2.75rem] leading-[1.05] tracking-tight text-[var(--lp-ink)] sm:text-6xl lg:text-7xl">
        <span className="block">The Marketplace</span>
        <span className="block text-[var(--lp-olive)]">Exclusively for</span>
        <span className="relative block mt-1">
          Students.
          <svg
            className="absolute -bottom-2 left-0 w-[140px] text-[var(--lp-olive)] opacity-80 sm:-bottom-3 sm:w-[200px] lg:-bottom-4 lg:w-[240px]"
            viewBox="0 0 140 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 14C32 6 85 2 136 5"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M50 11C68 14.5 90 15 108 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </h1>
    );
  }

  return (
    <h1 className="relative mb-6 flex flex-col items-start font-[family-name:var(--font-display)] text-[2.75rem] leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
      <span aria-hidden="true" className="invisible flex flex-col items-start">
        <span className="block">The Marketplace</span>
        <span className="block">Exclusively for</span>
        <span className="relative block mt-1">
          Students.
          <svg
            className="visible absolute -bottom-2 left-0 w-[140px] text-[var(--lp-olive-soft)] opacity-80 sm:-bottom-3 sm:w-[200px] lg:-bottom-4 lg:w-[240px]"
            viewBox="0 0 140 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 14C32 6 85 2 136 5"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M50 11C68 14.5 90 15 108 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </span>
      <WarpText
        text={HEADLINE}
        color="#1c1910"
        lineColors={["#1c1910", "#5c6d3b", "#1c1910"]}
        fontWeight={400}
        fontFamily="inherit"
        fontSize="inherit"
        letterSpacing="-0.02em"
        lineHeight={1.05}
        align="left"
        warpStrength={0.05}
        warpScale={1.6}
        speed={0.4}
        pointerInfluence={0.5}
        pointerStrength={0.3}
        refraction={0.012}
        ripple
        className="absolute inset-0"
        onUnsupported={() => setWarpSupported(false)}
      />
    </h1>
  );
}
