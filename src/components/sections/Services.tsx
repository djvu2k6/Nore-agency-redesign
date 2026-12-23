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

      gsap.utils.toArray<HTMLElement>(".service-preview").forEach((preview) => {
        gsap.fromTo(
          preview,
          { opacity: 0, y: 18, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: preview,
              start: "top 82%",
              once: true,
            },
          }
        );
      });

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

  const activeIndex = progress < 0.42 ? 0 : progress < 0.74 ? 1 : 2;

  return (
    <section id="services" ref={sectionRef} className="relative w-full bg-ice-100">
      <ChapterInterstitial
        chapterLabel="CHAPTER I"
        gothicTitle="What do we do?"
      />

      <div
        ref={mapContainerRef}
        className="relative w-full max-w-[1440px] mx-auto py-28 sm:py-36 md:py-44 px-5 sm:px-10 md:px-14 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-0 w-full h-full z-0"
        >
          <svg
            viewBox="0 0 1000 2200"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
          >
            <path
              d={MAP_PATH_D}
              fill="none"
              stroke="#090A0D"
              strokeOpacity="0.09"
              strokeWidth="7"
              strokeLinecap="butt"
            />

            <path
              ref={activePathRef}
              d={MAP_PATH_D}
              fill="none"
              stroke="#F25C05"
              strokeWidth="8"
              strokeLinecap="butt"
            />

            <g ref={nibGroupRef} style={{ opacity: 0 }}>
              <polygon points="-4,-4.5 7,-1 3,4.5 -8,1" fill="#F25C05" />
            </g>
          </svg>
        </div>

        <div className="relative z-10 flex flex-col gap-36 sm:gap-48 md:gap-[16rem]">
          {landmarks.map((item, idx) => {
            const isReached = progress >= item.reachAt;
            const isFocused = idx === activeIndex;
            const isRightSide = item.side === "right-bend";

            return (
              <div
                key={item.id}
                className="grid min-h-[45vh] grid-cols-1 items-center gap-5 transition-all duration-700 ease-out md:grid-cols-12 md:gap-6"
              >
                <div
                  className={cn(
                    "flex flex-col gap-3",
                    isRightSide
                      ? "md:col-start-8 md:col-span-5 md:items-end md:text-right"
                      : "items-start md:col-start-1 md:col-span-5"
                  )}
                >
                  <div
                    className={cn(
                      "flex flex-col gap-3 transition-all duration-600 ease-out",
                      isRightSide && "md:items-end",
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

                <div
                  className={cn(
                    "service-preview relative h-24 w-24 shrink-0 justify-self-center sm:h-28 sm:w-28 md:h-32 md:w-32",
                    isRightSide
                      ? "md:col-start-4 md:col-span-2"
                      : "md:col-start-8 md:col-span-2"
                  )}
                >
                  <Image
                    src={item.logoSrc}
                    alt={`${item.title} crest`}
                    fill
                    sizes="(max-width: 640px) 96px, (max-width: 768px) 112px, 128px"
                    className={cn(
                      "object-contain transition-all duration-700 ease-out",
                      isReached
                        ? "grayscale-0 opacity-100 scale-105"
                        : "grayscale opacity-25 scale-95"
                    )}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}