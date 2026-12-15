"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface ChapterInterstitialProps {
  chapterLabel: string;
  gothicTitle: string;
  subtitle?: string;
}

export function ChapterInterstitial({
  chapterLabel,
  gothicTitle,
  subtitle,
}: ChapterInterstitialProps) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!triggerRef.current || !contentRef.current) return;

      // Movie-title choreography: Emerges from total darkness -> Holds -> Fades back into dark
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=135%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        contentRef.current,
        {
          opacity: 0,
          scale: 0.95,
          filter: "blur(10px)",
        },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.45,
          ease: "power2.out",
        }
      )
        // Brief dramatic hold in center screen
        .to(contentRef.current, {
          opacity: 1,
          scale: 1.02,
          duration: 0.3,
          ease: "none",
        })
        // Fades back into the dark before scrolling into the next section
        .to(contentRef.current, {
          opacity: 0,
          scale: 1.05,
          filter: "blur(8px)",
          duration: 0.35,
          ease: "power2.in",
        });
    },
    { scope: triggerRef }
  );

  return (
    <div className="relative w-full bg-ink-950 -mt-[2px] z-20">
      {/* 1. 100% Pure Pitch-Black Pinned Theater Stage (No zig-zag intruding during title reveal) */}
      <div
        ref={triggerRef}
        className="relative w-full h-screen bg-ink-950 text-ice-50 flex items-center justify-center px-6 sm:px-10 md:px-14 overflow-hidden select-none"
      >
        <div
          ref={contentRef}
          className="relative z-10 max-w-[1440px] mx-auto flex flex-col items-center text-center gap-4 will-change-[opacity,transform,filter]"
        >
          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.34em] text-nore-orange font-semibold">
            {chapterLabel}
          </span>

          <h2
            data-kinetic
            className="font-gothic tracking-wide leading-[1.02] text-white text-[clamp(3rem,7.8vw,6.85rem)]"
          >
            {gothicTitle}
          </h2>

          {subtitle && (
            <p className="mt-2 max-w-md text-xs sm:text-sm text-white/55 font-sans">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* 2. Extended Black Buffer + Sharp Torn-Paper Edge positioned BELOW the pinned title stage */}
      <div className="w-full bg-ice-100 -mt-[1px]">
        <div className="chapter-edge-bottom w-full h-14 sm:h-20 bg-ink-950" />
      </div>
    </div>
  );
}