"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { ChapterInterstitial } from "@/components/ui/ChapterInterstitial";
import { pulseQuillScrape } from "@/components/layout/SoundEngine";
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
    reachAt: 0.16,
    side: "left-bend",
  },
  {
    id: "software-dev",
    title: "Software Development",
    description:
      "Bespoke internal platforms, multi-role CRMs, and AI-integrated business systems engineered from the database up.",
    logoSrc: "/image/software_logo.png",
    reachAt: 0.50,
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

// Organic sweeping cartographer path traced from Group 30.jpg
const MAP_PATH_D =
  "M 910 0 C 820 120, 740 245, 580 260 C 420 275, 250 310, 240 490 C 230 660, 395 720, 385 880 C 375 1030, 265 1090, 295 1265 C 330 1470, 625 1445, 645 1595 C 665 1745, 425 1815, 360 1985 C 330 2065, 345 2145, 320 2200";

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
          pulseQuillScrape(self.getVelocity());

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

  const activeIndex = progress < 0.42 ? 0 : progress < 0.72 ? 1 : 2;

  return (
    <section id="services" ref={sectionRef} className="relative w-full bg-ice-100">
      <ChapterInterstitial
        chapterLabel="CHAPTER I"
        gothicTitle="What do we do?"
      />

      <div
        ref={mapContainerRef}
        className="relative w-full max-w-[1440px] mx-auto py-28 sm:py-36 md:py-44 px-5 sm:px-10 md:px-14 overflow-hidden"
        style={{ perspective: "1400px" }}
      >
        {/* Unified 3D Tabletop Map Plane (SVG Path + Floating Landmarks) */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-0 w-full h-full z-0"
          style={{
            transform: "rotateX(16deg) rotateZ(-1.5deg) translateZ(-40px)",
            transformOrigin: "center top",
            transformStyle: "preserve-3d",
          }}
        >
          <svg
            viewBox="0 0 1000 2200"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible drop-shadow-[0_24px_32px_rgba(9,10,13,0.12)]"
          >
            <path
              d={MAP_PATH_D}
              fill="none"
              stroke="#090A0D"
              strokeOpacity="0.09"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              ref={activePathRef}
              d={MAP_PATH_D}
              fill="none"
              stroke="#F25C05"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <g ref={nibGroupRef} style={{ opacity: 0 }}>
              <polygon points="-4,-5 8,-1 4,5 -9,1" fill="#F25C05" />
            </g>
          </svg>
        </div>

        {/* Paired Logo + Copy Blocks resting in 3D space along the map */}
        <div
          className="relative z-10 flex flex-col gap-44 sm:gap-56 md:gap-[20rem]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {landmarks.map((item, idx) => {
            const isReached = progress >= item.reachAt;
            const isFocused = idx === activeIndex;
            const isRightSide = item.side === "right-bend";

            return (
              <div
                key={item.id}
                className={cn(
                  "min-h-[45vh] flex items-center transition-all duration-700 ease-out",
                  isRightSide ? "justify-end md:pr-[4%]" : "justify-start md:pl-[4%]"
                )}
              >
                {/* Combined 3D Landmark Unit: Logo + Copy tightly paired */}
                <div
                  className={cn(
                    "group flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-9 max-w-3xl w-full transition-all duration-700 ease-out will-change-transform",
                    isRightSide && "sm:flex-row-reverse sm:text-right",
                    isFocused || isReached
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-20 pointer-events-none"
                  )}
                  style={{
                    transform: isReached
                      ? `rotateX(12deg) rotateZ(${isRightSide ? "1deg" : "-1deg"}) translateZ(24px) scale(1.02)`
                      : `rotateX(18deg) rotateZ(${isRightSide ? "1.5deg" : "-1.5deg"}) translateZ(0px) scale(0.96)`,
                  }}
                >
                  {/* Scaled-Up Embedded Map Crest */}
                  <div className="relative h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44 shrink-0 flex items-center justify-center">
                    <Image
                      src={item.logoSrc}
                      alt={`${item.title} crest`}
                      fill
                      sizes="(max-width: 640px) 112px, (max-width: 768px) 144px, 176px"
                      className={cn(
                        "object-contain mix-blend-multiply transition-all duration-700 ease-out",
                        isReached
                          ? "grayscale-0 opacity-100 drop-shadow-[0_22px_28px_rgba(9,10,13,0.22)]"
                          : "grayscale opacity-30 drop-shadow-none"
                      )}
                    />
                  </div>

                  {/* Scaled-Up Copy Locked Right Next to the Crest */}
                  <div
                    className={cn(
                      "flex flex-col gap-3.5",
                      isRightSide ? "sm:items-end" : "items-start"
                    )}
                  >
                    <h3
                      data-kinetic
                      className={cn(
                        "font-gothic font-normal tracking-wide leading-[0.94] text-[clamp(2.85rem,5.2vw,4.75rem)] transition-colors duration-700",
                        isReached ? "text-ink-950" : "text-ink-950/35"
                      )}
                    >
                      {item.title}
                      <span
                        className={cn(
                          "transition-colors duration-700",
                          isReached ? "text-nore-orange" : "text-ink-950/25"
                        )}
                      >
                        .
                      </span>
                    </h3>

                    <p
                      className={cn(
                        "text-base sm:text-lg md:text-[19px] leading-relaxed max-w-md transition-colors duration-700 font-medium",
                        isReached ? "text-ink-600" : "text-ink-600/35"
                      )}
                    >
                      {item.description}
                    </p>

                    <a
                      href="#contact"
                      className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm uppercase tracking-[0.18em] font-semibold text-ink-950 hover:text-nore-orange transition-colors"
                    >
                      Start a Project
                      <ArrowUpRight className="w-4 h-4 text-nore-orange" />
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