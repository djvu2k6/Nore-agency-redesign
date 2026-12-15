"use client";

import React, { useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  X,
  Check,
  Copy,
  Mail,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedScope, setSelectedScope] = useState("Website Dev");

  const sectionRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 1. Staggered reveal for the Contact copy & single "Let's talk" CTA
      gsap.fromTo(
        ".contact-reveal",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        }
      );

      // 2. Subtle Apple-grade parallax rise on the giant bottom-cropped NORE. wordmark
      if (wordmarkRef.current && footerRef.current) {
        gsap.fromTo(
          wordmarkRef.current,
          { yPercent: 28, opacity: 0.6 },
          {
            yPercent: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.6,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hello@norehq.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsDrawerOpen(false);
    }, 1800);
  };

  return (
    <div ref={sectionRef as React.RefObject<HTMLDivElement>}>
      {/* =====================================================================
          FOCUSED SINGLE-CTA CONTACT SECTION
         ===================================================================== */}
      {/* =====================================================================
          FOCUSED SINGLE-CTA CONTACT SECTION
         ===================================================================== */}
      <section
        id="contact"
        className="relative w-full pt-24 pb-28 md:pt-36 md:pb-40 px-5 sm:px-8 md:px-14 max-w-[1440px] mx-auto flex flex-col items-center text-center"
      >
        {/* Original Studio Eyebrow */}
        <div className="contact-reveal flex items-center justify-center gap-2.5 mb-7">
          <span className="h-1.5 w-1.5 rounded-full bg-nore-orange" />
          <span className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-ink-600 font-medium">
            Got an idea worth shipping?
          </span>
        </div>

        {/* Original 3-Line Stacked Display Punchline */}
        <h2
          data-kinetic
          className="contact-reveal font-gothic font-normal tracking-wide leading-[0.94] text-ink-950 text-[clamp(3.25rem,8.8vw,7.75rem)] select-none"
        >
          <span className="block">You scrolled</span>
          <span className="block">this far for</span>
          <span className="block">
            a reason<span className="text-nore-orange">.</span>
          </span>
        </h2>
        {/* Single High-Conviction CTA Pill: "Let's talk" */}
        <div className="contact-reveal mt-10 sm:mt-12">
          <MagneticButton
            variant="primary"
            strength={0.28}
            onClick={() => setIsDrawerOpen(true)}
            className="h-14 sm:h-16 px-10 sm:px-12 text-sm sm:text-base font-semibold tracking-tight shadow-[0_18px_40px_-10px_rgba(242,92,5,0.5)]"
          >
            <span>Let’s talk</span>
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </MagneticButton>
        </div>
      </section>

      {/* =====================================================================
          MONUMENTAL STUDIO FOOTER WITH 1/4 CROPPED BOTTOM WORDMARK
         ===================================================================== */}
      <footer
        ref={footerRef}
        className="relative w-full bg-ink-950 text-ice-50 rounded-t-[32px] md:rounded-t-[44px] pt-16 sm:pt-20 md:pt-24 overflow-hidden"
      >
        {/* Top Visible Directory & Links Grid */}
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 md:px-14 pb-16 sm:pb-24 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand Blurb + Direct Email Action (5 Cols) */}
          <div className="md:col-span-5 flex flex-col items-start justify-between gap-6">
            <div>
              <p className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white max-w-sm leading-snug">
                Minimalist design, custom software & content systems built beyond
                ordinary<span className="text-nore-orange">.</span>
              </p>
              <p className="mt-3 text-xs sm:text-sm text-white/55">
                Thiruvananthapuram, India — Working Worldwide
              </p>
            </div>

            {/* Interactive Email Copy + Mailto Row */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="mailto:hello@norehq.com"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-nore-orange text-white text-xs sm:text-sm font-medium transition-colors duration-300"
              >
                <Mail className="w-3.5 h-3.5" />
                hello@norehq.com
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-mono text-white/75 hover:text-white transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-nore-orange" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* High-Visibility Navigation Columns (7 Cols) */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-6 md:pl-12">
            {/* Column 1: Explore */}
            <div className="flex flex-col gap-3.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-nore-orange font-semibold">
                Explore
              </span>
              <ul className="flex flex-col gap-2.5 text-sm sm:text-base font-medium text-white/85">
                <li>
                  <a
                    href="#about"
                    className="hover:text-nore-orange transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="hover:text-nore-orange transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#works"
                    className="hover:text-nore-orange transition-colors"
                  >
                    Selected Works
                  </a>
                </li>
                <li>
                  <a
                    href="#labs"
                    className="hover:text-nore-orange transition-colors"
                  >
                    Labs
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="hover:text-nore-orange transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Capabilities */}
            <div className="flex flex-col gap-3.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-nore-orange font-semibold">
                Capabilities
              </span>
              <ul className="flex flex-col gap-2.5 text-sm sm:text-base font-medium text-white/85">
                <li>
                  <a
                    href="#services"
                    className="hover:text-nore-orange transition-colors"
                  >
                    Website Dev
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="hover:text-nore-orange transition-colors"
                  >
                    Custom Software
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="hover:text-nore-orange transition-colors"
                  >
                    Content Strategy
                  </a>
                </li>
                <li>
                  <a
                    href="#labs"
                    className="hover:text-nore-orange transition-colors"
                  >
                    AI & Automation
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Socials */}
            <div className="flex flex-col gap-3.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-nore-orange font-semibold">
                Connect
              </span>
              <ul className="flex flex-col gap-2.5 text-sm sm:text-base font-medium text-white/85">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-nore-orange transition-colors"
                  >
                    Instagram <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-nore-orange transition-colors"
                  >
                    LinkedIn <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-nore-orange transition-colors"
                  >
                    X (Twitter) <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/nore-hq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-nore-orange transition-colors"
                  >
                    GitHub <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Legal Strip right above the Giant Cropped Wordmark */}
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 md:px-14 pb-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-white/40">
          <span>© 2026 NORE STUDIO. ALL RIGHTS RESERVED.</span>
          <span>BUILT BEYOND ORDINARY</span>
        </div>

        {/* ===================================================================
            MONUMENTAL BOTTOM-CROPPED "NORE." WORDMARK (~1/4 clipped at bottom)
           =================================================================== */}
        <div
          ref={wordmarkRef}
          aria-hidden="true"
          className="w-full select-none pointer-events-none overflow-hidden leading-[0.74] -mb-[5.2vw] pt-2 flex justify-center"
        >
          <span className="font-display font-extrabold italic tracking-[-0.055em] text-[24.5vw] text-white/[0.96] whitespace-nowrap">
            NORE<span className="text-nore-orange">.</span>
          </span>
        </div>
      </footer>

      {/* =====================================================================
          UNIFIED "LET'S TALK" PROJECT INQUIRY & CALL MODAL
         ===================================================================== */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/55 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-[30px] bg-ice-50 border border-white p-7 sm:p-9 shadow-[0_32px_80px_-20px_rgba(11,13,16,0.4)]">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-nore-orange font-semibold">
                  Follow that gut feeling
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink-950 mt-0.5">
                  Let’s build together<span className="text-nore-orange">.</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close dialog"
                className="h-9 w-9 rounded-full bg-ice-200 hover:bg-ink-950 text-ink-950 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-12 flex flex-col items-center text-center gap-3">
                <div className="h-12 w-12 rounded-full bg-nore-orange text-white flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <p className="font-display font-bold text-xl text-ink-950">
                  Message received.
                </p>
                <p className="text-xs sm:text-sm text-ink-600 max-w-xs">
                  We’ll review your note and reach out within 24 hours to lock in
                  next steps.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-ink-600 mb-2">
                    What are we creating?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Website Dev",
                      "Custom Software",
                      "Content & Social",
                      "Full Studio Partner",
                    ].map((scope) => (
                      <button
                        type="button"
                        key={scope}
                        onClick={() => setSelectedScope(scope)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                          selectedScope === scope
                            ? "bg-nore-orange text-white"
                            : "bg-ice-200 text-ink-950/75 hover:bg-ice-300/70"
                        }`}
                      >
                        {scope}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-2xl bg-white border border-ice-300 px-4 py-3 text-sm text-ink-950 placeholder:text-ink-600/50 focus:outline-none focus:border-nore-orange"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Your email"
                    className="w-full rounded-2xl bg-white border border-ice-300 px-4 py-3 text-sm text-ink-950 placeholder:text-ink-600/50 focus:outline-none focus:border-nore-orange"
                  />
                </div>

                <textarea
                  required
                  rows={3}
                  placeholder="Tell us about your project, goals, or timeline..."
                  className="w-full rounded-2xl bg-white border border-ice-300 px-4 py-3 text-sm text-ink-950 placeholder:text-ink-600/50 focus:outline-none focus:border-nore-orange resize-none"
                />

                <div className="mt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    className="w-full sm:flex-1 h-12 rounded-full bg-nore-orange hover:bg-nore-ember text-white text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer shadow-[0_10px_24px_-6px_rgba(242,92,5,0.45)]"
                  >
                    Send Brief
                  </button>

                  <a
                    href="mailto:hello@norehq.com?subject=Discovery%20Call%20—%20NORE."
                    className="w-full sm:w-auto h-12 px-5 rounded-full bg-ice-200 hover:bg-ink-950 text-ink-950 hover:text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    Direct Email <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}