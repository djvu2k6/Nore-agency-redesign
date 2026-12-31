"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { WebGLBurnTransition } from "@/components/ui/WebGLBurnTransition";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);
  const burnProgressRef = useRef(0); // 100% clean at scrollY = 0

  useGSAP(
    () => {
      const hero = heroRef.current;
      if (!hero) return;

      // 1. Masked entrance for headline & CTA
      const tl = gsap.timeline({
        delay: 0.2,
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

      // 2. Subtle Shopify-style 2.5D Mouse Parallax
      const bgX = gsap.quickTo(bgRef.current, "x", { duration: 1.1, ease: "power3.out" });
      const bgY = gsap.quickTo(bgRef.current, "y", { duration: 1.1, ease: "power3.out" });

      const midX = gsap.quickTo(midRef.current, "x", { duration: 0.85, ease: "power3.out" });
      const midY = gsap.quickTo(midRef.current, "y", { duration: 0.85, ease: "power3.out" });

      const fgX = gsap.quickTo(fgRef.current, "x", { duration: 0.65, ease: "power3.out" });
      const fgY = gsap.quickTo(fgRef.current, "y", { duration: 0.65, ease: "power3.out" });

      const handleMove = (e: MouseEvent) => {
        const rect = hero.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

        bgX(nx * -10);
        bgY(ny * -6);
        midX(nx * -18);
        midY(ny * -10);
        fgX(nx * -28);
        fgY(ny * -14);
      };

      const handleLeave = () => {
        bgX(0); bgY(0);
        midX(0); midY(0);
        fgX(0); fgY(0);
      };

      hero.addEventListener("mousemove", handleMove);
      hero.addEventListener("mouseleave", handleLeave);

      // 3. Scroll-linked painting drift + WebGL organic burn sweep
      gsap.to(mediaRef.current, {
        yPercent: 4,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom+=25% top",
          scrub: true,
          onUpdate: (self) => {
            const delayed = Math.max(0, (self.progress - 0.12) / 0.88);
            burnProgressRef.current = delayed;
          },
        },
      });

      return () => {
        hero.removeEventListener("mousemove", handleMove);
        hero.removeEventListener("mouseleave", handleLeave);
      };
    },
    { scope: heroRef }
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
          <div ref={bgRef} className="absolute -inset-[5%] z-0 will-change-transform">
            <img
              src="/hero/layer-0-background.webp"
              alt=""
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div ref={midRef} className="absolute -inset-[5%] z-10 will-change-transform">
            <img
              src="/hero/layer-1-midground.webp"
              alt=""
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div ref={fgRef} className="absolute -inset-[5%] z-20 will-change-transform">
            <img
              src="/hero/layer-2-foreground.webp"
              alt=""
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[42%] z-25 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
          />
        </div>
      </div>

      <section
        ref={heroRef}
        data-navbar-surface="dark"
        className="relative z-10 flex h-[max(100svh,640px)] w-full select-none flex-col justify-between overflow-x-clip bg-transparent"
      >
        <div className="relative z-20 mt-auto w-full max-w-[1440px] mx-auto px-6 pb-16 sm:px-10 sm:pb-20 md:px-14 md:pb-24 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <h1
            data-kinetic
            className="font-gothic font-normal text-white leading-[0.94] tracking-wide text-[clamp(3.25rem,7.8vw,7rem)] drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]"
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

        {/* Full-Width GPU WebGL Burn Seam with longer vertical travel */}
        <div className="pointer-events-none absolute inset-x-0 -bottom-[2px] z-30 h-[65vh] sm:h-[75vh] md:h-[85vh] w-full">
          <WebGLBurnTransition progressRef={burnProgressRef} />
        </div>
      </section>
    </>
  );
}