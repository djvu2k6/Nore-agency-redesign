"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export interface HeroProps {
  /** Optional showreel video URL */
  videoSrc?: string;
  posterSrc?: string;
}

export function Hero({ videoSrc = "", posterSrc = "" }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const [mediaStarted, setMediaStarted] = useState(false);

  useEffect(() => {
    if (!videoSrc || mediaStarted) return;
    const timeout = window.setTimeout(() => setMediaStarted(true), 3000);
    return () => window.clearTimeout(timeout);
  }, [mediaStarted, videoSrc]);

  useGSAP(
    () => {
      if (videoSrc && !mediaStarted) return;

      const tl = gsap.timeline({
        delay: videoSrc ? 0 : 0.45,
        defaults: { ease: "power4.out" },
      });

      tl.fromTo(
        ".hero-text-reveal",
        {
          yPercent: 110,
          xPercent: -8,
          rotateX: -18,
          opacity: 0,
          clipPath: "inset(0 0 100% 0)",
        },
        {
          yPercent: 0,
          xPercent: 0,
          rotateX: 0,
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          duration: 1.1,
          stagger: 0.16,
          ease: "expo.out",
        }
      ).fromTo(
        ".hero-cta-reveal",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.45"
      );

      gsap.to(mediaRef.current, {
        yPercent: 4,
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
    { dependencies: [mediaStarted, videoSrc], scope: heroRef }
  );

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="sticky top-0 z-0 h-[max(100svh,640px)] -mb-[max(100svh,640px)] overflow-hidden bg-ink-950 pointer-events-none">
        <div
          ref={mediaRef}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          {videoSrc ? (
            <video
              src={videoSrc}
              poster={posterSrc}
              autoPlay
              muted
              loop
              playsInline
              onPlaying={() => setMediaStarted(true)}
              onError={() => setMediaStarted(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="relative w-full h-full bg-[#101114]">
              <div
                className="w-full h-full opacity-80"
                style={{
                  background:
                    "radial-gradient(circle at 65% 38%, rgba(255,255,255,0.22) 0%, rgba(45,48,55,0.45) 38%, rgba(9,10,13,0.98) 78%)",
                }}
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full border border-white/15 bg-black/40 backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.25em] text-white/45">
                [ Showreel Preview ]
              </div>
            </div>
          )}
        </div>
      </div>

      <section
        ref={heroRef}
        data-navbar-surface="dark"
        className="relative z-10 flex h-[max(100svh,640px)] w-full select-none flex-col justify-between overflow-hidden bg-transparent"
      >
        <div className="relative z-20 mt-auto w-full max-w-[1440px] mx-auto px-6 pb-9 sm:px-10 sm:pb-12 md:px-14 md:pb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <h1
            data-kinetic
            className="font-gothic font-normal text-white leading-[0.94] tracking-wide text-[clamp(3.25rem,7.8vw,7rem)]"
          >
            <span className="block overflow-hidden pb-1">
              <span className="hero-text-reveal inline-block">Built</span>{" "}
              <span className="hero-text-reveal inline-block">beyond</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-text-reveal inline-block">
                ordinary<span className="text-nore-orange">.</span>
              </span>
            </span>
          </h1>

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
    </>
  );
}