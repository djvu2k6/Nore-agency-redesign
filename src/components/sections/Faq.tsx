"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Plus, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { playDialTick, playTactileClick } from "@/components/layout/SoundEngine"


gsap.registerPlugin(ScrollTrigger);

interface FaqItem {
  id: string;
  index: string;
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    id: "services-scope",
    index: "01",
    question: "What services does NORE. specialize in?",
    answer:
      "We operate across three core pillars: high-craft marketing websites and e-commerce builds, custom full-stack software (internal CRMs, dashboards, and AI workflow automations), and social media & content strategy engineered to build cohesive brand authority.",
  },
  {
    id: "timelines",
    index: "02",
    question: "How long does a typical website or custom software build take?",
    answer:
      "A flagship brand website typically ships in 2 to 4 weeks from initial direction to live edge deployment. Custom software platforms, multi-role portals, and AI-integrated systems generally range between 4 to 8 weeks depending on workflow complexity.",
  },
  {
    id: "design-and-dev",
    index: "03",
    question: "Do you handle both UI/UX design and full-stack development?",
    answer:
      "Yes—end to end. Every engagement starts with bespoke interface architecture and motion prototyping before moving into clean, production-grade Next.js, TypeScript, and modern database engineering with zero handoff friction.",
  },
  {
    id: "content-strategy",
    index: "04",
    question: "Can we engage NORE. strictly for social media and content strategy?",
    answer:
      "Absolutely. Whether you need a complete launch campaign, brand visual system, or ongoing content direction, we partner with founders and teams independently or alongside a web build to keep every touchpoint consistent.",
  },
  {
    id: "post-launch",
    index: "05",
    question: "What happens after our product or website goes live?",
    answer:
      "We handle domain configuration, technical SEO, analytics, and edge hosting setup at launch, followed by dedicated post-launch support, performance monitoring, and iterative feature sprints as your product scales.",
  },
];

export function Faq() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useGSAP(
    () => {
      gsap.fromTo(
        ".faq-reveal",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const toggleItem = (idx: number) => {
  playTactileClick();
  setOpenIndex((prev) => (prev === idx ? null : idx));
};

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="chapter-edge-top relative w-full bg-ink-950 text-white py-28 md:py-40 px-5 sm:px-8 md:px-14"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* LEFT COLUMN: Sticky Pirata One Title & Direct Contact Nudge */}
        <div className="faq-reveal lg:col-span-4 lg:sticky lg:top-28 flex flex-col items-start gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-nore-orange font-semibold">
            Frequently Asked
          </span>

          <h2
            data-kinetic
            className="font-gothic font-normal tracking-wide leading-[0.98] text-white text-[clamp(3rem,5.5vw,4.75rem)]"
          >
            FAQ<span className="text-nore-orange">.</span>
          </h2>

          <p className="text-xs sm:text-sm text-white/60 leading-relaxed max-w-xs">
            Everything you need to know about how we design, engineer, and ship
            with founders and teams.
          </p>

          <a
            href="mailto:hello@norehq.com?subject=Quick%20Question%20—%20NORE."
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-nore-orange transition-colors"
          >
            Still have a question? Ask directly
            <ArrowUpRight className="w-3.5 h-3.5 text-nore-orange" />
          </a>
        </div>

        {/* RIGHT COLUMN: 5 Dark Hairline Accordion Rows */}
        <div className="faq-reveal lg:col-span-8 border-t border-white/15">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={item.id}
                className="border-b border-white/15 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="group w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={cn(
                        "font-mono text-xs font-semibold transition-colors duration-300",
                        isOpen
                          ? "text-nore-orange"
                          : "text-white/40 group-hover:text-nore-orange"
                      )}
                    >
                      {item.index}
                    </span>

                    <h3
                      className={cn(
                        "font-display text-lg sm:text-xl md:text-2xl tracking-tight transition-colors duration-300",
                        isOpen
                          ? "text-white font-semibold"
                          : "text-white/80 font-medium group-hover:text-white"
                      )}
                    >
                      {item.question}
                    </h3>
                  </div>

                  {/* Tactile Rotating Plus Pill */}
                  <span
                    className={cn(
                      "h-9 w-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300",
                      isOpen
                        ? "bg-nore-orange border-nore-orange text-white rotate-45 shadow-[0_6px_16px_rgba(242,92,5,0.45)]"
                        : "bg-white/5 border-white/15 text-white group-hover:border-white/40"
                    )}
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>

                {/* Smooth Grid-Row Height Interpolation */}
                <div
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-400 ease-out",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 pb-6 sm:pb-7"
                      : "grid-rows-[0fr] opacity-0 pb-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pl-8 sm:pl-11 pr-4 sm:pr-12 text-xs sm:text-sm md:text-[15px] text-white/65 leading-relaxed">
                      {item.answer}
                    </p>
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