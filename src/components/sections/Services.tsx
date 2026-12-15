"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { ChapterInterstitial } from "@/components/ui/ChapterInterstitial";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface MapLandmark {
  id: string;
  title: string;
  description: string;
  logoSrc: string;
  reachAt: number;
  side: "left-bend" | "right-bend" | "bottom-left-bend";
}

const landmarks: MapLandmark[] = [
  {
    id: "website-dev",
    title: "Website Development",
    description:
      "Flagship digital experiences, interactive brand sites, and conversion-engineered storefronts built with surgical typography and 60fps motion.",
    logoSrc: "/image/website_logo.png",
    reachAt: 0.14,
    side: "left-bend",
  },
  {
    id: "software-dev",
    title: "Software Development",
    description:
      "Bespoke internal platforms, multi-role CRMs, and AI-integrated business systems engineered from the database up.",
    logoSrc: "/image/software_logo.png",
    reachAt: 0.48,
    side: "right-bend",
  },
  {
    id: "social-media",
    title: "Social Media Managing",
    description:
      "Cohesive visual direction, launch campaigns, and strategic content systems crafted to build lasting brand authority.",
    logoSrc: "/image/socialmedia_logo.png",
    reachAt: 0.80,
    side: "bottom-left-bend",
  },
];

// Tuned winding S-curve path (viewBox 0 0 1000 2200) routed cleanly AROUND the 3 content zones
const MAP_PATH_D =
  "M 470 0 C 440 160, 465 320, 525 460 C 605 640, 515 780, 485 1030 C 455 1280, 555 1440, 520 1720 C 495 1910, 450 2060, 410 2200";

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const nibGroupRef = useRef<SVGGElement>(null);

  const [progress, setProgress] = useState(0);

  useGSAP(
    () => {
      const container = mapContainerRef.current;
      const path = activePathRef.current;
      const nib = nibGroupRef.current;
      if (!container || !path) return;

      const totalLength = path.getTotalLength();

      path.style.strokeDasharray = `${totalLength}`;
      path.style.strokeDashoffset = `${totalLength}`;

      ScrollTrigger.create({
        trigger: container,
        start: "top 55%",
        end: "bottom 75%",
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);

          const currentLen = totalLength * p;
          path.style.strokeDashoffset = `${totalLength - currentLen}`;

          if (nib) {
            const pt = path.getPointAtLength(currentLen);
            const lookAhead = path.getPointAtLength(
              Math.min(totalLength, currentLen + 4)
            );
            const angleDeg =
              (Math.atan2(lookAhead.y - pt.y, lookAhead.x - pt.x) * 180) /
              Math.PI;

            nib.setAttribute(
              "transform",
              `translate(${pt.x}, ${pt.y}) rotate(${angleDeg})`
            );
            nib.style.opacity = p > 0.005 && p < 0.995 ? "1" : "0";
          }
        },
      });
    },
    { scope: sectionRef }
  );

  const activeIndex = progress < 0.42 ? 0 : progress < 0.74 ? 1 : 2;

  return (
    <section id="services" ref={sectionRef} className="relative w-full bg-ice-100">
      {/* Movie-Title Darkness Emergence -> Sharp Black Curtain Exit */}
      <ChapterInterstitial
        chapterLabel="CHAPTER I"
        gothicTitle="What do we do?"
      />

      {/* ====================================================================
          CARTOGRAPHER'S WINDING MAP STAGE
         ==================================================================== */}
      <div
        ref={mapContainerRef}
        className="relative w-full max-w-[1440px] mx-auto py-28 sm:py-36 md:py-44 px-5 sm:px-10 md:px-14 overflow-hidden"
      >
        {/* Background Winding Calligraphic Ink SVG (Centered spine curving gently around content) */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-0 w-full h-full z-0"
        >
          <svg
            viewBox="0 0 1000 2200"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
          >
            {/* Faint Parchment Preview Path */}
            <path
              d={MAP_PATH_D}
              fill="none"
              stroke="#090A0D"
              strokeOpacity="0.09"
              strokeWidth="7"
              strokeLinecap="butt"
            />

            {/* Active Thick Calligraphic Burnt-Orange Stroke */}
            <path
              ref={activePathRef}
              d={MAP_PATH_D}
              fill="none"
              stroke="#F25C05"
              strokeWidth="8"
              strokeLinecap="butt"
            />

            {/* Seamless 45-Degree Chiseled Burnt-Orange Calligraphic Tip */}
            <g ref={nibGroupRef} style={{ opacity: 0 }}>
              <polygon
                points="-4,-4.5 7,-1 3,4.5 -8,1"
                fill="#F25C05"
              />
            </g>
          </svg>
        </div>

        {/* ====================================================================
            THREE MAP LANDMARKS (Positioned cleanly to the side of the curve)
           ==================================================================== */}
        <div className="relative z-10 flex flex-col gap-56 sm:gap-72 md:gap-[24rem]">
          {landmarks.map((item, idx) => {
            const isReached = progress >= item.reachAt;
            const isFocused = idx === activeIndex;
            const isRightSide = item.side === "right-bend";

            return (
              <div
                key={item.id}
                className={cn(
                  "min-h-[45vh] flex items-center transition-all duration-700 ease-out",
                  isRightSide
                    ? "justify-end md:pl-[54%]"
                    : "justify-start md:pr-[54%]"
                )}
              >
                <div
                  className={cn(
                    "w-full flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6",
                    isRightSide && "sm:flex-row-reverse sm:text-right"
                  )}
                >
                  {/* Map-Embedded Crest Logo: Muted ink when unreached -> True color when reached */}
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 shrink-0 flex items-center justify-center">
                    <img
                      src={item.logoSrc}
                      alt={`${item.title} crest`}
                      className={cn(
                        "w-full h-full object-contain mix-blend-multiply transition-all duration-700 ease-out",
                        isReached
                          ? "grayscale-0 opacity-100 scale-105"
                          : "grayscale opacity-25 scale-95"
                      )}
                    />
                  </div>

                  {/* Clean Unboxed Title + Subtext */}
                  <div
                    className={cn(
                      "flex flex-col gap-3 transition-all duration-600 ease-out",
                      isRightSide ? "sm:items-end" : "items-start",
                      isFocused
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-15 translate-y-2 pointer-events-none"
                    )}
                  >
                    <h3
                      data-kinetic
                      className="font-gothic font-normal tracking-wide leading-[0.96] text-ink-950 text-[clamp(2.4rem,4.4vw,4rem)]"
                    >
                      {item.title}
                      <span className="text-nore-orange">.</span>
                    </h3>

                    <p className="text-sm sm:text-base text-ink-600 leading-relaxed max-w-md">
                      {item.description}
                    </p>

                    <a
                      href="#contact"
                      className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] font-semibold text-ink-950 hover:text-nore-orange transition-colors"
                    >
                      Start a Project
                      <ArrowUpRight className="w-3.5 h-3.5 text-nore-orange" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}