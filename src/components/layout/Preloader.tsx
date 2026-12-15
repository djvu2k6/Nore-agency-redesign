"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const orangeFillRef = useRef<SVGGElement>(null);
  const whiteLogoRef = useRef<SVGGElement>(null);
  const orangeFloodRef = useRef<HTMLDivElement>(null);
  const logoWrapperRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  const [isDone, setIsDone] = useState(false);

  useGSAP(
    () => {
      // Lock scroll while preloader runs
      document.body.style.overflow = "hidden";

      const progressObj = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          setIsDone(true);
        },
      });

      // 1. Fill the recessed grey "N." with burnt orange from bottom to top (0% -> 100%)
      tl.to(orangeFillRef.current, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.45,
        ease: "power2.inOut",
      })
        .to(
          progressObj,
          {
            value: 100,
            duration: 1.45,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = `${Math.round(progressObj.value)
                  .toString()
                  .padStart(3, "0")}`;
              }
            },
          },
          "<"
        )

        // 2. Tactile compression right at 100% before the pop
        .to(logoWrapperRef.current, {
          scale: 0.92,
          duration: 0.14,
          ease: "power2.in",
        })

        // 3. The Pop: Burnt orange explodes outward across the ice-white screen,
        //    and "N." flips cleanly to pure white (matching Group 2 (4).png)
        .to(
          orangeFloodRef.current,
          {
            scale: 1,
            duration: 0.65,
            ease: "expo.out",
          },
          "pop"
        )
        .to(
          whiteLogoRef.current,
          {
            opacity: 1,
            duration: 0.2,
            ease: "power1.out",
          },
          "pop+=0.05"
        )
        .to(
          logoWrapperRef.current,
          {
            scale: 1.06,
            duration: 0.35,
            ease: "back.out(2.2)",
          },
          "pop"
        )
        .to(
          logoWrapperRef.current,
          {
            scale: 1,
            duration: 0.25,
            ease: "power2.out",
          },
          "pop+=0.35"
        )
        .to(
          counterRef.current,
          {
            opacity: 0,
            y: -8,
            duration: 0.25,
            ease: "power2.out",
          },
          "pop"
        )

        // 4. Hold the iconic burnt-orange + white "N." frame briefly, then curtain-wipe up
        .to(containerRef.current, {
          yPercent: -100,
          duration: 0.85,
          ease: "power4.inOut",
          delay: 0.35,
        });
    },
    { scope: containerRef }
  );

  if (isDone) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-ice-50 flex flex-col items-center justify-center overflow-hidden select-none"
    >
      {/* Expanding Burnt Orange Flood Layer (starts scaled to 0 behind the N.) */}
      <div
        ref={orangeFloodRef}
        style={{ transform: "scale(0)" }}
        className="pointer-events-none absolute w-[220vmax] h-[220vmax] rounded-full bg-nore-orange will-change-transform"
      />

      {/* Center N. Monogram Stage */}
      <div
        ref={logoWrapperRef}
        className="relative z-10 w-32 sm:w-40 md:w-44 aspect-[160/120] flex items-center justify-center will-change-transform"
      >
        <svg
          viewBox="0 0 164 116"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible"
        >
          {/* Shared Vector Geometry for Slanted Heavy "N." matching Group 2 (4).png */}
          <defs>
            <g id="nore-monogram">
              {/* Slanted Bold N */}
              <path d="M22 104L39 12H62L83 68L93.5 12H115.5L98.5 104H76L54.5 47L44 104H22Z" />
              {/* Circular Period Dot */}
              <circle cx="131" cy="91.5" r="13.5" />
            </g>
          </defs>

          {/* Layer 1: Vacant Recessed Ice-Grey Cavity */}
          <use
            href="#nore-monogram"
            fill="#DCE3EC"
            className="transition-colors"
          />

          {/* Layer 2: Rising Burnt Orange Liquid Fill (clipped from bottom to top) */}
          <g
            ref={orangeFillRef}
            style={{ clipPath: "inset(100% 0% 0% 0%)" }}
          >
            <use href="#nore-monogram" fill="#F25C05" />
          </g>

          {/* Layer 3: Pure White Inverted Monogram (illuminates on the orange pop) */}
          <g ref={whiteLogoRef} style={{ opacity: 0 }}>
            <use href="#nore-monogram" fill="#FFFFFF" />
          </g>
        </svg>
      </div>

      {/* Minimal Bottom Monospace Counter */}
      <div className="absolute bottom-8 sm:bottom-10 z-10 flex items-center gap-2 font-mono text-[11px] tracking-[0.25em] text-ink-600/70">
        <span ref={counterRef}>000</span>
      </div>
    </div>
  );
}