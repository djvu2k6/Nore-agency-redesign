"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface StatementSegment {
  text: string;
  accent?: boolean;
}

const statementSegments: StatementSegment[] = [
  { text: "We are" },
  { text: "NORE.", accent: true },
  { text: "— a digital studio crafting" },
  { text: "high-craft websites,", accent: true },
  { text: "engineering" },
  { text: "custom software,", accent: true },
  { text: "and shaping" },
  { text: "social media & content strategy", accent: true },
  { text: "built to outlast fleeting trends." },
];

export function AboutStatement() {
  const triggerRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useGSAP(
    () => {
      const words = wordsRef.current.filter(Boolean);
      if (!words.length || !triggerRef.current) return;

      gsap.fromTo(
        words,
        { opacity: 0.14, y: 8 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: triggerRef.current,
            start: "top top",
            end: "+=165%", // Holds the section locked until the entire statement finishes revealing
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
          },
        }
      );
    },
    { scope: triggerRef }
  );

  const wordsList = statementSegments.flatMap((segment) =>
    segment.text.split(" ").map((word) => ({
      word,
      accent: Boolean(segment.accent),
    }))
  );
return (
    <section
      id="about"
      ref={triggerRef}
      className="relative w-full h-screen bg-ink-950 text-white flex items-center justify-center px-6 sm:px-12 md:px-20 overflow-hidden select-none -mb-px"
    >
      <div className="max-w-[1140px] w-full mx-auto">
        <p
          style={{ textAlignLast: "center" }}
          className="font-display font-bold tracking-[-0.03em] leading-[1.18] text-justify text-[clamp(1.75rem,3.9vw,3.5rem)]"
        >
          {wordsList.map((item, idx) => (
            <React.Fragment key={idx}>
              <span
                ref={(el) => {
                  wordsRef.current[idx] = el;
                }}
                className={`inline-block will-change-[opacity,transform] ${
                  item.accent ? "text-nore-orange" : "text-white"
                }`}
              >
                {item.word}
              </span>{" "}
            </React.Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}