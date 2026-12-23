"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  Sparkles,
  X,
  Download,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { ChapterInterstitial } from "@/components/ui/ChapterInterstitial";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  playDialTick,
  playTactileClick,
} from "@/components/layout/SoundEngine";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface LabProject {
  id: string;
  numeral: string;
  title: string;
  category: string;
  releaseType: "Open Source" | "Live SaaS";
  status: "Public Release" | "Production Portal";
  actionLabel: "Download" | "Open Portal";
  modalActionLabel: "Download Project" | "Open Portal";
  previewSrc: string;
  overview: string;
  solution: string;
  impact: string;
  stack: string[];
  /** Swap in your real GitHub repo / live portal URLs here */
  href: string;
}

const labsData: LabProject[] = [
  {
    id: "vault-5",
    numeral: "01",
    title: "VAULT 5.0",
    category: "Operations & Analytics",
    releaseType: "Open Source",
    status: "Public Release",
    actionLabel: "Download",
    modalActionLabel: "Download Project",
    previewSrc: "/assets/vault-5.png",
    overview:
      "VAULT 5.0 is an advanced, full-stack Business Operations & Analytics platform. It natively supports multi-industry workflows (Manufacturing, SaaS, Logistics) and features an integrated AI Analyst to provide predictive insights, interactive chat, and comprehensive financial simulations.",
    solution:
      "Integrated an AI Engine powered by Ollama and Llama 3 with a React 19 and Node.js stack.",
    impact: "Delivers comprehensive financial simulations and predictive insights.",
    stack: [
      "React 19",
      "Tailwind",
      "Recharts",
      "Node.js",
      "PostgreSQL",
      "Ollama (Llama 3)",
    ],
    href: "https://github.com/nore-hq",
  },
  {
    id: "bus-fleet",
    numeral: "02",
    title: "Bus Fleet Management",
    category: "Logistics Dashboard",
    releaseType: "Open Source",
    status: "Public Release",
    actionLabel: "Download",
    modalActionLabel: "Download Project",
    previewSrc: "/assets/project-2.jpeg",
    overview:
      "A comprehensive College Bus Fee Management System tailored for educational institutions. This system features role-based dashboards and interactive bus route mapping using Leaflet for students.",
    solution:
      "Built role-based admin, driver, and student portals paired with real-time route mapping in React, Vite, and Leaflet.",
    impact:
      "Streamlines institutional fleet tracking, fee collection visibility, and daily campus commute coordination.",
    stack: ["React", "Vite", "Leaflet", "Tailwind CSS", "Node.js"],
    href: "https://github.com/nore-hq",
  },
  {
    id: "civic-eye",
    numeral: "03",
    title: "CIVIC EYE",
    category: "Public Service Platform",
    releaseType: "Open Source",
    status: "Public Release",
    actionLabel: "Download",
    modalActionLabel: "Download Project",
    previewSrc: "/assets/civic-eye.png",
    overview:
      "Public grievance tracking system built with a React and Vite frontend and a Node.js and PostgreSQL backend. It allows citizens to report infrastructure issues and pinpoint exact locations using interactive maps.",
    solution:
      "Engineered a full-stack reporting pipeline connecting geolocation-pinned citizen submissions directly to a PostgreSQL tracking database.",
    impact:
      "Improves civic transparency and accelerates infrastructure issue resolution with exact map coordinates.",
    stack: [
      "React 19",
      "Vite",
      "Tailwind v4",
      "Node.js",
      "PostgreSQL",
      "Leaflet",
      "REST API",
      "Express",
      "JWT",
    ],
    href: "https://github.com/nore-hq",
  },
  {
    id: "toolbox-extension",
    numeral: "04",
    title: "Toolbox Extension",
    category: "Productivity Suite",
    releaseType: "Open Source",
    status: "Public Release",
    actionLabel: "Download",
    modalActionLabel: "Download Project",
    previewSrc: "/assets/extension-grid.png",
    overview:
      "Users suffer from browser bloat, RAM drain, and severe context-switching when running dozens of single-purpose productivity extensions.",
    solution:
      "Consolidated essential developer and daily productivity utilities into a single lightweight Manifest V3 Chrome extension.",
    impact:
      "Eliminates extension clutter, reduces memory overhead, and keeps core tools one shortcut away.",
    stack: ["JavaScript", "Manifest V3", "Chrome APIs", "HTML5/CSS3"],
    href: "https://github.com/nore-hq",
  },
  {
    id: "gpu-allocator",
    numeral: "05",
    title: "GPU Allocator",
    category: "Video Analytics",
    releaseType: "Open Source",
    status: "Public Release",
    actionLabel: "Download",
    modalActionLabel: "Download Project",
    previewSrc: "/assets/gpu-allocator.jpg",
    overview:
      "A real-time, GPU-accelerated multi-stream video analytics system that dynamically distributes multiple video feeds across a single GPU using YOLO11 + TensorRT inference.",
    solution:
      "Combined a Python YOLO11 + TensorRT inference backend with a live React monitoring dashboard for dynamic stream scheduling.",
    impact:
      "Maximizes single-GPU utilization while sustaining real-time multi-stream computer vision throughput.",
    stack: ["Python", "React", "YOLO11", "TensorRT", "CUDA"],
    href: "https://github.com/nore-hq",
  },
  {
    id: "filepilot",
    numeral: "06",
    title: "FilePilot",
    category: "Client Portal",
    releaseType: "Live SaaS",
    status: "Production Portal",
    actionLabel: "Open Portal",
    modalActionLabel: "Open Portal",
    previewSrc: "/assets/filepilot.png",
    overview:
      "Agencies and freelancers need a secure, white-labeled way to deliver files, track project progress, and communicate with clients in real-time without relying on scattered tools.",
    solution:
      "Architected a unified, white-labeled client workspace on Next.js and Supabase with real-time messaging and structured file delivery.",
    impact:
      "Replaces fragmented email threads and cloud folders with a single production-ready agency portal.",
    stack: ["Next.js", "Supabase", "Tailwind CSS", "TypeScript"],
    href: "#contact",
  },
];

export function Labs() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lastTickRef = useRef<number>(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<LabProject | null>(
    null
  );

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
            if (lastTickRef.current !== idx) {
              lastTickRef.current = idx;
              playDialTick();
            }
            setActiveIndex(idx);
          },
        },
      });
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      const activePreview =
        sectionRef.current?.querySelectorAll<HTMLImageElement>(
          ".lab-preview-image"
        )[activeIndex];
      if (!activePreview) return;

      gsap.fromTo(
        activePreview,
        { opacity: 0.5, scale: 1.08 },
        { opacity: 1, scale: 1, duration: 0.85, ease: "power3.out" }
      );
    },
    { dependencies: [activeIndex], scope: sectionRef }
  );

  const openDetails = (project: LabProject) => {
    playTactileClick();
    setSelectedProject(project);
  };

  const closeDetails = () => {
    playTactileClick();
    setSelectedProject(null);
  };

  return (
    <section id="labs" ref={sectionRef} className="relative w-full bg-ice-100">
      {/* Movie-Title Darkness Emergence -> Sharp Black Curtain Exit */}
      <ChapterInterstitial
        chapterLabel="CHAPTER III"
        gothicTitle="What are we forging?"
      />

      {/* Pinned Horizontal Side-Gliding Stage */}
      <div
        ref={triggerRef}
        className="relative w-full h-screen min-h-[640px] bg-ice-100 text-ink-950 flex flex-col justify-between overflow-hidden select-none"
      >
        {/* Top Progress Strip */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-6 sm:px-10 md:px-14 pt-20 sm:pt-24 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-nore-orange font-semibold">
            NORE MARKETPLACE // 0{activeIndex + 1} OF 0{totalLabs}
          </span>

          <div className="flex items-center gap-2">
            {labsData.map((lab, idx) => (
              <span
                key={lab.id}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  idx === activeIndex ? "w-8 bg-nore-orange" : "w-2 bg-ink-950/20"
                )}
              />
            ))}
          </div>
        </div>

        {/* Horizontal Gliding Track */}
        <div
          ref={trackRef}
          className="flex items-center my-auto will-change-transform"
        >
          {labsData.map((lab) => {
            const visibleStack = lab.stack.slice(0, 3);
            const extraCount = Math.max(0, lab.stack.length - 3);

            return (
              <div
                key={lab.id}
                className="w-screen shrink-0 px-6 sm:px-10 md:px-14"
              >
                <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  {/* Left Column: Details, Stack & Actions */}
                  <div className="lg:col-span-5 flex flex-col items-start gap-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full bg-white border border-ice-300 font-mono text-xs font-semibold text-nore-orange">
                        {lab.numeral}
                      </span>
                      <span
                        className={cn(
                          "px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold uppercase tracking-[0.18em] border",
                          lab.releaseType === "Live SaaS"
                            ? "bg-nore-orange/10 border-nore-orange/40 text-nore-orange"
                            : "bg-ink-950/5 border-ink-950/15 text-ink-950"
                        )}
                      >
                        {lab.releaseType}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-600">
                        {lab.category}
                      </span>
                    </div>

                    <h3
                      data-kinetic
                      className="font-gothic font-normal tracking-wide leading-[0.98] text-ink-950 text-[clamp(2.5rem,5vw,4.5rem)]"
                    >
                      {lab.title}
                    </h3>

                    <p className="text-sm sm:text-base text-ink-600 leading-relaxed max-w-md line-clamp-4">
                      {lab.overview}
                    </p>

                    <div className="pt-1 flex flex-wrap gap-2">
                      {visibleStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-white/90 border border-ice-300 text-xs font-mono text-ink-950/85"
                        >
                          {tech}
                        </span>
                      ))}
                      {extraCount > 0 && (
                        <span className="px-3 py-1 rounded-full bg-ice-200 border border-ice-300 text-xs font-mono text-ink-600">
                          +{extraCount}
                        </span>
                      )}
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <MagneticButton
                        variant="primary"
                        onClick={() => openDetails(lab)}
                        className="h-10 px-5 text-xs font-semibold"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </MagneticButton>

                      <a
                        href={lab.href}
                        target={lab.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          lab.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        onClick={() => playTactileClick()}
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] font-semibold text-ink-950 hover:text-nore-orange transition-colors px-2 py-2"
                      >
                        {lab.actionLabel}
                        {lab.releaseType === "Live SaaS" ? (
                          <ExternalLink className="w-3.5 h-3.5 text-nore-orange" />
                        ) : (
                          <Download className="w-3.5 h-3.5 text-nore-orange" />
                        )}
                      </a>
                    </div>

                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-600/70">
                      {lab.status} • Engineered by NoreHQ
                    </span>
                  </div>

                  {/* Right Column: Interactive Prototype Slot (Clickable to open Details) */}
                  <div className="lg:col-span-7">
                    <button
                      type="button"
                      onClick={() => openDetails(lab)}
                      aria-label={`View details for ${lab.title}`}
                      className="group relative w-full aspect-[16/10] max-h-[44vh] lg:max-h-[48vh] rounded-[24px] md:rounded-[30px] bg-ink-950 border border-ink-950/15 overflow-hidden shadow-[0_28px_70px_-24px_rgba(9,10,13,0.28)] cursor-pointer text-left block"
                    >
                      <Image
                        src={lab.previewSrc}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="lab-preview-image object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 via-transparent to-ink-950/20" />

                      <div className="absolute top-5 left-5 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white/90">
                          <Sparkles className="w-3 h-3 text-nore-orange" />
                          {lab.status}
                        </span>
                      </div>

                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Subtle Scroll Cue */}
        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-6 sm:px-10 md:px-14 pb-8 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-ink-600/70">
          <span>NORE. MARKETPLACE</span>
          <span>SCROLL TO GLIDE →</span>
        </div>
      </div>

      {/* =====================================================================
          PROJECT DETAILS MODAL (Overview / Solution / Impact + Full Stack)
         ===================================================================== */}
      {selectedProject && (
        <div
          onClick={closeDetails}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/60 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[28px] bg-ice-50 border border-white p-7 sm:p-9 shadow-[0_32px_80px_-20px_rgba(9,10,13,0.45)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-nore-orange font-semibold">
                    {selectedProject.category}
                  </span>
                  <span className="text-ink-600/40">•</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink-600">
                    {selectedProject.releaseType}
                  </span>
                </div>
                <h3 className="font-gothic text-3xl sm:text-5xl font-normal tracking-wide text-ink-950 leading-none">
                  {selectedProject.title}
                  <span className="text-nore-orange">.</span>
                </h3>
              </div>

              <button
                type="button"
                onClick={closeDetails}
                aria-label="Close details"
                className="h-9 w-9 rounded-full bg-ice-200 hover:bg-ink-950 text-ink-950 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Full Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-white border border-ice-300 text-xs font-mono text-ink-950"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Overview / Solution / Impact Sections */}
            <div className="flex flex-col gap-5 border-t border-ice-300/80 pt-5">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-nore-orange font-semibold mb-1.5">
                  Overview
                </h4>
                <p className="text-sm sm:text-[15px] text-ink-600 leading-relaxed">
                  {selectedProject.overview}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-nore-orange font-semibold mb-1.5">
                  Solution
                </h4>
                <p className="text-sm sm:text-[15px] text-ink-600 leading-relaxed">
                  {selectedProject.solution}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-nore-orange font-semibold mb-1.5">
                  Impact
                </h4>
                <p className="flex items-start gap-2 text-sm sm:text-[15px] text-ink-950 font-medium leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-nore-orange shrink-0 mt-1" />
                  <span>{selectedProject.impact}</span>
                </p>
              </div>
            </div>

            {/* Source Note + CTA */}
            <div className="mt-7 pt-5 border-t border-ice-300/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-ink-600">
                  {selectedProject.releaseType === "Open Source"
                    ? "View source code, documentation, and setup details on GitHub."
                    : "Access the live production portal directly."}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-600/75">
                  {selectedProject.status} • {selectedProject.releaseType} •
                  Engineered by NoreHQ
                </span>
              </div>

              <a
                href={selectedProject.href}
                target={
                  selectedProject.href.startsWith("http") ? "_blank" : undefined
                }
                rel={
                  selectedProject.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                onClick={() => playTactileClick()}
                className="shrink-0"
              >
                <MagneticButton variant="primary" className="h-11 px-6 text-xs">
                  <span>{selectedProject.modalActionLabel}</span>
                  {selectedProject.releaseType === "Live SaaS" ? (
                    <ExternalLink className="w-3.5 h-3.5" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                </MagneticButton>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}