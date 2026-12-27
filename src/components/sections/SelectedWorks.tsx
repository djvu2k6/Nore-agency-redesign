"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  ArrowRight,
  X,
  CheckCircle2,
} from "lucide-react";
import { ChapterInterstitial } from "@/components/ui/ChapterInterstitial";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { playDialTick, playTactileClick } from "@/components/layout/SoundEngine";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface CaseStudy {
  id: string;
  dialLabel: string;
  numeral: string;
  title: string;
  category: string;
  year: string;
  leftSummary: string;
  rightNotes: string;
  challenge: string;
  deliverables: string[];
  liveUrl: string;
  imageSrc?: string;
  videoSrc?: string;
  isSeeMore?: boolean;
}

const showcaseItems: CaseStudy[] = [
  {
    id: "garage22",
    dialLabel: "1",
    numeral: "I",
    title: "Garage 22",
    category: "Automotive Web Platform",
    year: "2026",
    leftSummary:
      "Precision automotive studio showcase pairing bold Swiss grid discipline with sub-second mobile load performance.",
    rightNotes:
      "Engineered from scratch with custom visual direction, edge-cached routing, and instant service booking flows.",
    challenge:
      "Building an enthusiast-grade automotive web presence that loads instantaneously on mobile networks while capturing workshop craftsmanship.",
    deliverables: [
      "Visual Identity & Web UI",
      "Edge-Deployed Next.js Build",
      "Technical SEO & Domain Setup",
    ],
    liveUrl: "https://garage22.co.in",
    videoSrc: "/videos/garage22_preview.mp4",
  },
  {
    id: "kl01",
    dialLabel: "2",
    numeral: "II",
    title: "KL-01 Car Spa",
    category: "Automotive Detailing Web Platform",
    year: "2026",
    leftSummary:
      "A polished digital atelier showcasing KL-01's machine polishing, paint protection, and detailing services in Trivandrum.",
    rightNotes:
      "From ceramic and graphene coatings to PPF, specialist services are easy to explore and appointment enquiries are easy to start.",
    challenge:
      "Presenting a broad range of detailing and paint-protection services in a clear, premium experience that turns local interest into direct enquiries.",
    deliverables: [
      "Automotive Detailing Web Platform",
      "Service & Protection Showcase",
      "WhatsApp Appointment Enquiry Flow",
    ],
    liveUrl: "https://kl01carspa.in/",
    videoSrc: "/videos/kl01_preview.mp4",
  },
  {
    id: "nyckerala",
    dialLabel: "3",
    numeral: "III",
    title: "NYC Kerala",
    category: "Culinary & Dining Web Platform",
    year: "2026",
    leftSummary:
      "A vibrant online home for NYC Kerala, sharing New York-inspired chicken, burgers, wraps, and a premium dining experience in Kazhakuttam.",
    rightNotes:
      "The menu, limited-time offers, restaurant story, and dining spaces come together in one visual experience.",
    challenge:
      "Bringing NYC Kerala's New York Chicken brand and in-store dining experience to life online while making its menu and current offers easy to discover.",
    deliverables: [
      "Restaurant Brand Website",
      "Digital Menu & Offers Showcase",
      "Dining & Location Experience",
    ],
    liveUrl: "https://nyckerala.com/",
    videoSrc: "/videos/nyc_preview.mp4",
  },
  {
    id: "candidateflow",
    dialLabel: "4",
    numeral: "IV",
    title: "CandidateFlow",
    category: "Custom Software & AI Engine",
    year: "2026",
    leftSummary:
      "High-throughput recruitment operations platform with automated PDF bio-data parsing, document vaulting, and multi-agent tracking.",
    rightNotes:
      "Eliminated manual resume entry across thousands of placement records with instant AI extraction.",
    challenge:
      "Architecting a fast, role-based internal workspace capable of parsing unstructured candidate documents into structured pipelines.",
    deliverables: [
      "Gemini AI Resume Parser",
      "Role-Based Admin & Agent Portal",
      "Encrypted Document Vault",
    ],
    liveUrl: "#contact",
    imageSrc: "/assets/candidateflow-preview.png",
  },
  {
    id: "see-more",
    dialLabel: "MORE",
    numeral: "V",
    title: "Full Archive",
    category: "All Studio Shipments",
    year: "2025—26",
    leftSummary:
      "From KL-01 Car Spa CRM and NYC Kerala to custom n8n AI pipelines—explore our broader archive of shipped software and brand systems.",
    rightNotes:
      "Request our private studio deck for deep-dive walkthroughs, live sandboxes, and architecture case studies.",
    challenge: "",
    deliverables: [],
    liveUrl: "#contact",
    isSeeMore: true,
  },
];

// Angular spacing between slots on the bottom medieval dial (in degrees)
const STEP_ANGLE = 32;

export function SelectedWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const dialWheelRef = useRef<SVGGElement>(null);
  const lastTickIndexRef = useRef<number>(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(
    null
  );

  const totalSlides = showcaseItems.length;
  const activeProject = showcaseItems[activeIndex];

  useGSAP(
    () => {
      if (!triggerRef.current) return;

      const st = ScrollTrigger.create({
        trigger: triggerRef.current,
        start: "top top",
        end: () => `+=${(totalSlides - 1) * window.innerHeight * 0.95}`,
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          const exactPos = self.progress * (totalSlides - 1);

          if (dialWheelRef.current) {
            const angle = -exactPos * STEP_ANGLE;
            dialWheelRef.current.style.transform = `rotate(${angle}deg)`;
          }

          const nearest = Math.min(
            totalSlides - 1,
            Math.max(0, Math.round(exactPos))
          );

          if (lastTickIndexRef.current !== nearest) {
            lastTickIndexRef.current = nearest;
            playDialTick();
          }

          setActiveIndex(nearest);
        },
      });

      stRef.current = st;

      return () => {
        st.kill();
        stRef.current = null;
      };
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      gsap.fromTo(
        ".work-stage-fade",
        { opacity: 0.25, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: "power3.out" }
      );
    },
    { dependencies: [activeIndex], scope: sectionRef }
  );

  const jumpToSlide = (targetIdx: number) => {
    playTactileClick();
    lastTickIndexRef.current = targetIdx;
    setActiveIndex(targetIdx);
    if (stRef.current) {
      const { start, end } = stRef.current;
      const targetScroll =
        start + (targetIdx / (totalSlides - 1)) * (end - start);
      window.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="works" ref={sectionRef} className="relative w-full bg-ice-100">
      {/* Movie-Title Darkness Emergence -> Sharp Black Curtain Exit */}
      <ChapterInterstitial
        chapterLabel="CHAPTER II"
        gothicTitle="What we have done before"
      />

      {/* =====================================================================
          PINNED CHAPTER II STAGE: Center Video + Bolder Side Text + Lowered Dial
         ===================================================================== */}
      <div
        ref={triggerRef}
        className="relative w-full h-screen min-h-[680px] bg-ice-100 text-ink-950 flex flex-col justify-between pt-16 sm:pt-20 pb-0 px-5 sm:px-10 md:px-14 overflow-hidden select-none"
      >
        {/* TOP HEADER: Active Project Title in Pirata One */}
        <div className="work-stage-fade relative z-20 max-w-[1440px] w-full mx-auto flex flex-col items-center text-center">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-nore-orange font-semibold mb-1.5">
            {activeProject.numeral} — {activeProject.category}
          </span>
          <h3
            data-kinetic
            className="font-gothic font-normal tracking-wide leading-[0.98] text-ink-950 text-[clamp(2.5rem,5vw,4.5rem)]"
          >
            {activeProject.title}
            <span className="text-nore-orange">.</span>
          </h3>
        </div>

        {/* CENTER 3-COLUMN STAGE: Left Text | Center Video Box | Right Text & CTAs */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pb-36 sm:pb-40">
          {/* LEFT FLANKING COLUMN (3 Cols): Bigger & Bolder Editorial Copy */}
          <div className="work-stage-fade lg:col-span-3 order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-3">
            <span className="hidden lg:inline-block font-mono text-xs uppercase tracking-[0.22em] text-nore-orange font-semibold">
              Overview // {activeProject.year}
            </span>
            <p className="text-sm sm:text-base md:text-[17px] font-medium text-ink-950/85 leading-relaxed max-w-sm">
              {activeProject.leftSummary}
            </p>
          </div>

          {/* CENTER SHOWCASE VIDEO STAGE (6 Cols) — Clean rounded frame, no corner L-brackets */}
          <div className="work-stage-fade lg:col-span-6 order-1 lg:order-2">
            <div className="group relative w-full aspect-[21/10] max-h-[36vh] lg:max-h-[41vh] mx-auto rounded-[24px] md:rounded-[28px] bg-ink-950 border border-ink-950/15 overflow-hidden shadow-[0_28px_70px_-24px_rgba(9,10,13,0.3)]">
              {/* ==============================================================
                  PROJECT VIDEO / SHOWREEL ASSET SLOT
                  Drop <video autoPlay muted loop playsInline /> or <Image /> here
                 ============================================================== */}
              {activeProject.videoSrc ? (
                <video
                  src={activeProject.videoSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              ) : activeProject.imageSrc ? (
                <Image
                  src={activeProject.imageSrc}
                  alt={`${activeProject.title} project preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div
                  className="w-full h-full opacity-90 transition-transform duration-700 group-hover:scale-105"
                  style={{
                    background: activeProject.isSeeMore
                      ? "radial-gradient(circle at 50% 50%, rgba(242, 92, 5, 0.42) 0%, rgba(9, 10, 13, 0.98) 72%)"
                      : "radial-gradient(circle at 30% 30%, rgba(242, 92, 5, 0.28) 0%, rgba(17, 19, 24, 0.96) 68%)",
                  }}
                />
              )}

              {activeProject.isSeeMore && (
                <div className="absolute inset-0 flex items-center justify-center bg-ink-950/30">
                  <a
                    href="#contact"
                    className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/50 bg-ink-950/55 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-colors hover:border-nore-orange hover:bg-nore-orange"
                  >
                    See More
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT FLANKING COLUMN (3 Cols): Bigger & Bolder Notes + Action CTAs */}
          <div className="work-stage-fade lg:col-span-3 order-3 flex flex-col items-center lg:items-end text-center lg:text-right gap-4">
            <p className="hidden lg:block text-sm sm:text-base md:text-[17px] font-medium text-ink-950/85 leading-relaxed max-w-sm">
              {activeProject.rightNotes}
            </p>

            <div className="flex items-center gap-2.5">
              {activeProject.isSeeMore ? (
                <a href="#contact">
                  <MagneticButton variant="primary" className="h-11 px-6 text-xs font-semibold">
                    <span>Request Full Deck</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </MagneticButton>
                </a>
              ) : (
                <>
                  <a
                    href={activeProject.liveUrl}
                    target={
                      activeProject.liveUrl.startsWith("http")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      activeProject.liveUrl.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    <MagneticButton variant="primary" className="h-11 px-5 text-xs font-semibold">
                      <span>Visit Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </MagneticButton>
                  </a>

                  <MagneticButton
                    variant="ice"
                    onClick={() => setSelectedCaseStudy(activeProject)}
                    className="h-11 px-5 text-xs font-semibold"
                  >
                    <span>Know More</span>
                  </MagneticButton>
                </>
              )}
            </div>
          </div>
        </div>

        {/* ===================================================================
            LOWERED BOTTOM MEDIEVAL INK-DRAWN ROTATING ASTROLABE DIAL
            Positioned cleanly below the video card (translate-y-[73%])
           =================================================================== */}
        <div
          aria-label="Project selector dial"
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[73%] z-30 w-[440px] sm:w-[520px] md:w-[580px] aspect-square flex items-center justify-center"
        >
          {/* Fixed Top Pointer Nib */}
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-nore-orange font-bold mb-1">
              SPIN
            </span>
            <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[9px] border-t-nore-orange" />
          </div>

          {/* Ink-Drawn Medieval Dial SVG */}
          <svg
            viewBox="0 0 500 500"
            className="w-full h-full overflow-visible drop-shadow-[0_-10px_30px_rgba(9,10,13,0.08)]"
          >
            <defs>
              <filter id="medieval-dial-ink" x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.04"
                  numOctaves="2"
                  seed="11"
                  result="inkNoise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="inkNoise"
                  scale="2.1"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>

            <g
              ref={dialWheelRef}
              style={{
                transformOrigin: "250px 250px",
                transition: "transform 0.12s linear",
              }}
              className="pointer-events-auto"
            >
              <circle
                cx="250"
                cy="250"
                r="236"
                fill="#F8FAFC"
                stroke="#090A0D"
                strokeWidth="2.2"
                filter="url(#medieval-dial-ink)"
              />

              <circle
                cx="250"
                cy="250"
                r="224"
                fill="none"
                stroke="#090A0D"
                strokeWidth="0.9"
                strokeOpacity="0.45"
                filter="url(#medieval-dial-ink)"
              />
              <circle
                cx="250"
                cy="250"
                r="168"
                fill="none"
                stroke="#F25C05"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                filter="url(#medieval-dial-ink)"
              />
              <circle
                cx="250"
                cy="250"
                r="156"
                fill="none"
                stroke="#090A0D"
                strokeWidth="1.4"
                strokeOpacity="0.3"
                filter="url(#medieval-dial-ink)"
              />

              {Array.from({ length: 36 }).map((_, tickIdx) => {
                const deg = tickIdx * 10;
                const isMajor = tickIdx % 3 === 0;
                return (
                  <line
                    key={tickIdx}
                    x1="250"
                    y1={isMajor ? "16" : "20"}
                    x2="250"
                    y2="28"
                    stroke={isMajor ? "#F25C05" : "#090A0D"}
                    strokeWidth={isMajor ? "1.8" : "1"}
                    strokeOpacity={isMajor ? "0.9" : "0.35"}
                    transform={`rotate(${deg} 250 250)`}
                    filter="url(#medieval-dial-ink)"
                  />
                );
              })}

              {showcaseItems.map((item, idx) => {
                const slotAngle = idx * STEP_ANGLE;
                const isActive = idx === activeIndex;

                return (
                  <g
                    key={item.id}
                    transform={`rotate(${slotAngle} 250 250)`}
                    onClick={() => jumpToSlide(idx)}
                    className="cursor-pointer group"
                  >
                    <circle cx="250" cy="54" r="24" fill="transparent" />

                    {isActive && (
                      <circle
                        cx="250"
                        cy="54"
                        r="19"
                        fill="#F25C05"
                        filter="url(#medieval-dial-ink)"
                      />
                    )}

                    <text
                      x="250"
                      y="59"
                      textAnchor="middle"
                      fill={isActive ? "#FFFFFF" : "#090A0D"}
                      className={cn(
                        "select-none transition-colors",
                        item.isSeeMore
                          ? "font-mono text-[10px] font-bold tracking-wider"
                          : "font-gothic text-[22px]"
                      )}
                    >
                      {item.dialLabel}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
      </div>

      {/* =====================================================================
          "KNOW MORE" CASE STUDY DRAWER MODAL
         ===================================================================== */}
      {selectedCaseStudy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/55 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-[28px] bg-ice-50 border border-white p-7 sm:p-9 shadow-[0_32px_80px_-20px_rgba(9,10,13,0.4)]">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-nore-orange font-semibold">
                  {selectedCaseStudy.numeral} — {selectedCaseStudy.category}
                </span>
                <h3 className="font-gothic text-3xl sm:text-4xl font-normal tracking-wide text-ink-950 mt-1">
                  {selectedCaseStudy.title}
                  <span className="text-nore-orange">.</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCaseStudy(null)}
                aria-label="Close case study"
                className="h-9 w-9 rounded-full bg-ice-200 hover:bg-ink-950 text-ink-950 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-ink-600 leading-relaxed">
              {selectedCaseStudy.challenge || selectedCaseStudy.leftSummary}
            </p>

            {selectedCaseStudy.deliverables.length > 0 && (
              <div className="mt-6 pt-5 border-t border-ice-300/80">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-600 mb-3">
                  Key Deliverables
                </span>
                <ul className="flex flex-col gap-2">
                  {selectedCaseStudy.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-ink-950 font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-nore-orange shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-7">
              <a
                href={selectedCaseStudy.liveUrl}
                target={
                  selectedCaseStudy.liveUrl.startsWith("http")
                    ? "_blank"
                    : undefined
                }
                rel={
                  selectedCaseStudy.liveUrl.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="block w-full"
              >
                <MagneticButton variant="primary" className="w-full h-11">
                  Visit Live Site <ArrowUpRight className="w-3.5 h-3.5" />
                </MagneticButton>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}