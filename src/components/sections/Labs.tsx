"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { ChapterInterstitial } from "@/components/ui/ChapterInterstitial";
import { playDialTick, playTactileClick } from "@/components/layout/SoundEngine"

gsap.registerPlugin(ScrollTrigger);

interface LabExperiment {
  id: string;
  numeral: string;
  title: string;
  tag: string;
  status: string;
  summary: string;
  stack: string[];
}

const labsData: LabExperiment[] = [
  {
    id: "vault-5",
    numeral: "01",
    title: "Vault-5.0",
    tag: "Sovereign Offline AI",
    status: "v5.0 Prototype",
    summary:
      "Air-gapped financial simulation and local quantized LLM engine built for private enterprise forecasting with zero cloud telemetry.",
    stack: ["Local LLM", "Predictive Simulation", "Offline-First"],
  },
  {
    id: "frame-webgl",
    numeral: "02",
    title: "FRAME.",
    tag: "WebGL Grading Engine",
    status: "v0.2 Studio Build",
    summary:
      "Browser-native cinema color grading and LUT pipeline powered by custom GLSL fragment shaders and zero-upload local video export.",
    stack: ["WebGL / GLSL", "Canvas API", "60fps LUTs"],
  },
  {
    id: "browser-pulse",
    numeral: "03",
    title: "Browser Pulse",
    tag: "OpenTelemetry Diagnostics",
    status: "R&D Alpha",
    summary:
      "Lightweight browser session tracing and real-time interaction latency instrumentation engineered for modern Next.js applications.",
    stack: ["OpenTelemetry", "TypeScript", "Edge Trace"],
  },
  {
    id: "sentinel-flows",
    numeral: "04",
    title: "Sentinel Flows",
    tag: "Autonomous Pipelines",
    status: "Internal Tooling",
    summary:
      "Event-driven n8n and vector-memory orchestration connecting live operational triggers to instant predictive alerts and actions.",
    stack: ["n8n", "Pinecone", "Gemini API"],
  },
];

export function Labs() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const totalLabs = labsData.length;

  useGSAP(
    () => {
      const trigger = triggerRef.current;
      const track = trackRef.current;
      if (!trigger || !track) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

      gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger,
          start: "top top",
          end: () => `+=${Math.abs(getScrollAmount()) + window.innerHeight * 0.4}`,
          pin: true,
          scrub: 0.65,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              totalLabs - 1,
              Math.max(0, Math.round(self.progress * (totalLabs - 1)))
            );
            setActiveIndex(idx);
          },
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="labs" ref={sectionRef} className="relative w-full bg-ice-100">
      {/* Movie-Title Darkness Emergence -> Sharp Black Curtain Exit */}
      <ChapterInterstitial
        chapterLabel="CHAPTER III"
        gothicTitle="What are we forging?"
      />

      {/* Pinned Horizontal Side-Gliding Stage ("As scroll moves to side each project") */}
      <div
        ref={triggerRef}
        className="relative w-full h-svh min-h-[640px] bg-ice-100 text-ink-950 flex flex-col justify-between overflow-hidden select-none"
      >
        {/* Top Progress Strip */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-6 sm:px-10 md:px-14 pt-20 sm:pt-24 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-nore-orange font-semibold">
            THE FORGE // 0{activeIndex + 1} OF 0{totalLabs}
          </span>

          <div className="flex items-center gap-2">
            {labsData.map((lab, idx) => (
              <span
                key={lab.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? "w-8 bg-nore-orange" : "w-2 bg-ink-950/20"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Horizontal Gliding Track */}
        <div
          ref={trackRef}
          className="flex items-center my-auto will-change-transform"
        >
          {labsData.map((lab) => (
            <div
              key={lab.id}
              className="w-screen shrink-0 px-6 sm:px-10 md:px-14"
            >
              <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                {/* Left Column: Details & Stack */}
                <div className="lg:col-span-5 flex flex-col items-start gap-4">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-white border border-ice-300 font-mono text-xs font-semibold text-nore-orange">
                      {lab.numeral}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-600">
                      {lab.tag}
                    </span>
                  </div>

                  <h3
                    data-kinetic
                    className="font-gothic font-normal tracking-wide leading-[0.98] text-ink-950 text-[clamp(2.75rem,5.4vw,4.75rem)]"
                  >
                    {lab.title}
                  </h3>

                  <p className="text-sm sm:text-base text-ink-600 leading-relaxed max-w-md">
                    {lab.summary}
                  </p>

                  <div className="pt-1 flex flex-wrap gap-2">
                    {lab.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-white/90 border border-ice-300 text-xs font-mono text-ink-950/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] font-semibold text-ink-950 hover:text-nore-orange transition-colors"
                  >
                    Request Sandbox Access
                    <ArrowUpRight className="w-3.5 h-3.5 text-nore-orange" />
                  </a>
                </div>

                {/* Right Column: Lab Prototype Canvas Slot */}
                <div className="lg:col-span-7">
                  <div className="group relative w-full aspect-[16/10] max-h-[44vh] lg:max-h-[48vh] rounded-[24px] md:rounded-[30px] bg-ink-950 border border-ink-950/15 overflow-hidden shadow-[0_28px_70px_-24px_rgba(9,10,13,0.28)]">
                    {/* ========================================================
                        LAB INTERACTIVE PROTOTYPE / VIDEO ASSET SLOT
                       ======================================================== */}
                    <div
                      className="w-full h-full opacity-90 transition-transform duration-700 group-hover:scale-105"
                      style={{
                        background:
                          "radial-gradient(circle at 70% 35%, rgba(242, 92, 5, 0.34) 0%, rgba(17, 19, 24, 0.96) 68%)",
                      }}
                    />

                    <div className="absolute top-5 left-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white/85">
                        <Sparkles className="w-3 h-3 text-nore-orange" />
                        {lab.status}
                      </span>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-[0.22em] text-white/60">
                        [ {lab.title} Prototype Slot ]
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Subtle Scroll Cue */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-6 sm:px-10 md:px-14 pb-8 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-ink-600/70">
          <span>NORE. R&D FORGE</span>
          <span>SCROLL TO GLIDE →</span>
        </div>
      </div>
    </section>
  );
}