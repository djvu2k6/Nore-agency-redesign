"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export interface HeroProps {
  /** Optional B&W showreel video URL */
  videoSrc?: string;
  posterSrc?: string;
}

export function Hero({ videoSrc = "", posterSrc = "" }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // 1. Single Horizontal & Single Vertical Medieval Ink Lines draw across
      tl.fromTo(
        ".hero-ink-h",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.15, transformOrigin: "left center" }
      )
        .fromTo(
          ".hero-ink-v",
          { scaleY: 0 },
          { scaleY: 1, duration: 1.15, transformOrigin: "top center" },
          "<0.1"
        )
        // 2. Full Pirata One Gothic Headline & Transparent Border CTA
        .fromTo(
          ".hero-text-reveal",
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.1 },
          "-=0.8"
        )
        .fromTo(
          ".hero-cta-reveal",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        );

      // 3. Subtle Cinema Parallax Drift on Scroll
      gsap.to(mediaRef.current, {
        yPercent: 16,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: heroRef }
  );

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full h-svh min-h-[640px] bg-ink-950 overflow-hidden flex flex-col justify-between select-none"
    >
      <Navbar />

      {/* ====================================================================
          FULL-BLEED B&W BACKGROUND VIDEO / VISUAL SLOT
         ==================================================================== */}
      <div
        ref={mediaRef}
        className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
      >
        {videoSrc ? (
          <video
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover grayscale contrast-125 brightness-90"
          />
        ) : (
          <div className="w-full h-full bg-[#101114] relative">
            <div
              className="w-full h-full opacity-80 grayscale contrast-150"
              style={{
                background:
                  "radial-gradient(circle at 65% 38%, rgba(255,255,255,0.22) 0%, rgba(45,48,55,0.45) 38%, rgba(9,10,13,0.98) 78%)",
              }}
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full border border-white/15 bg-black/40 backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.25em] text-white/45">
              [ Full-Bleed B&W Showreel Video ]
            </div>
          </div>
        )}

        {/* Cinema Vignette & Bottom Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-black/25 to-black/40" />
      </div>

      {/* ====================================================================
          TWO INTERSECTING MEDIEVAL INK LINES (1 Horizontal + 1 Vertical)
         ==================================================================== */}
     
      {/* ====================================================================
          BOTTOM CONTENT LOCKUP: Pure Pirata One Left + Transparent Border CTA Right
         ==================================================================== */}
      <div className="relative z-20 mt-auto w-full max-w-[1440px] mx-auto px-6 pb-9 sm:px-10 sm:pb-12 md:px-14 md:pb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
        {/* Bottom-Left Pure Pirata One Gothic Headline */}
        <h1
          data-kinetic
          className="font-gothic font-normal text-white leading-[0.94] tracking-wide text-[clamp(3.25rem,7.8vw,7rem)]"
        >
          <span className="block overflow-hidden pb-1">
            <span className="hero-text-reveal block">Built beyond</span>
          </span>
          <span className="block overflow-hidden pb-1">
            <span className="hero-text-reveal block">
              ordinary<span className="text-nore-orange">.</span>
            </span>
          </span>
        </h1>

        {/* Bottom-Right Transparent Fill + Burnt Orange Border CTA */}
        <div className="hero-cta-reveal">
          <MagneticButton
            variant="glass"
            strength={0.28}
            onClick={scrollToContact}
            className="h-12 sm:h-13 px-7 bg-transparent hover:bg-nore-orange/15 border border-nore-orange text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-300"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4 text-nore-orange" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}