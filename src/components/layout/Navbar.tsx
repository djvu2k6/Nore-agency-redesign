"use client";

import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { playDialTick, playTactileClick } from "@/components/layout/SoundEngine";

gsap.registerPlugin(ScrollTrigger);

const menuChapters = [
  { label: "Our Manifesto", chapter: "PROLOGUE", href: "#about" },
  { label: "What We Do", chapter: "CHAPTER I", href: "#services" },
  { label: "Selected Works", chapter: "CHAPTER II", href: "#works" },
  { label: "What We're Forging", chapter: "CHAPTER III", href: "#labs" },
  { label: "Questions", chapter: "CODEX", href: "#faq" },
  { label: "Start a Project", chapter: "FINALE", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(1);
  const [isOverDark, setIsOverDark] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const wheelLock = useRef(false);

  useEffect(() => {
    const checkSurfaceUnderHeader = () => {
      const header = document.querySelector("header");
      const sampleY = header
        ? Math.round(header.getBoundingClientRect().height / 2)
        : 48;
      const surface = document.elementFromPoint(
        Math.round(window.innerWidth / 2),
        sampleY
      );
      setIsOverDark(
        Boolean(
          surface?.closest(".bg-ink-950, [data-navbar-surface='dark']")
        )
      );
    };

    checkSurfaceUnderHeader();
    window.addEventListener("scroll", checkSurfaceUnderHeader, { passive: true });
    window.addEventListener("resize", checkSurfaceUnderHeader);
    return () => {
      window.removeEventListener("scroll", checkSurfaceUnderHeader);
      window.removeEventListener("resize", checkSurfaceUnderHeader);
    };
  }, []);

  useGSAP(
    () => {
      if (!overlayRef.current) return;
      if (isOpen) {
        document.body.style.overflow = "hidden";
        gsap.to(overlayRef.current, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.7,
          ease: "power4.inOut",
          pointerEvents: "auto",
        });
      } else {
        document.body.style.overflow = "";
        gsap.to(overlayRef.current, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.55,
          ease: "power4.inOut",
          pointerEvents: "none",
        });
      }
    },
    { dependencies: [isOpen] }
  );

  const handleWheel = (e: React.WheelEvent) => {
    if (wheelLock.current) return;
    if (Math.abs(e.deltaY) < 18) return;

    wheelLock.current = true;
    playDialTick();
    if (e.deltaY > 0) {
      setFocusedIndex((prev) => (prev + 1) % menuChapters.length);
    } else {
      setFocusedIndex((prev) => (prev - 1 + menuChapters.length) % menuChapters.length);
    }
    setTimeout(() => {
      wheelLock.current = false;
    }, 240);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-6 md:px-10 md:py-8 pointer-events-none">
        <a
          href="#"
          onClick={() => playTactileClick()}
          className={cn(
            "pointer-events-auto font-display text-xl md:text-2xl font-extrabold italic tracking-tighter select-none transition-colors duration-300",
            isOverDark ? "text-white" : "text-ink-950"
          )}
        >
          NORE<span className="text-nore-orange">.</span>
        </a>

        <button
          type="button"
          onClick={() => {
            playTactileClick();
            setIsOpen(true);
          }}
          aria-label="Open menu"
          className={cn(
            "pointer-events-auto h-10 w-10 rounded-xl border flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer",
            isOverDark
              ? "border-white/60 bg-black/20 backdrop-blur-md"
              : "border-ink-950/25 bg-white/75 backdrop-blur-md"
          )}
        >
          <div className="flex flex-col gap-1.5 w-4">
            <span
              className={cn(
                "h-[1.5px] w-full rounded-full transition-colors duration-300",
                isOverDark ? "bg-white" : "bg-ink-950"
              )}
            />
            <span
              className={cn(
                "h-[1.5px] w-3 rounded-full ml-auto transition-colors duration-300",
                isOverDark ? "bg-white" : "bg-ink-950"
              )}
            />
          </div>
        </button>
      </header>

      {/* Full-Bleed Burnt Orange Wheel Menu */}
      <div
        ref={overlayRef}
        onWheel={handleWheel}
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
        className="fixed inset-0 z-50 bg-nore-orange text-white flex flex-col justify-between px-6 py-7 md:px-14 md:py-10 pointer-events-none select-none overflow-hidden"
      >
        <div className="ink-guideline-v pointer-events-none absolute inset-y-0 left-12 md:left-24 bg-white/25" />
        <div className="ink-guideline-h pointer-events-none absolute inset-x-0 top-24 bg-white/20" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/75">
            [ Index — Scroll or Hover ]
          </span>
          <button
            type="button"
            onClick={() => {
              playTactileClick();
              setIsOpen(false);
            }}
            aria-label="Close menu"
            className="h-10 w-10 rounded-full border border-white/35 hover:bg-white hover:text-nore-orange flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative z-10 my-auto grid grid-cols-12 items-center">
          <div className="col-span-2 md:col-span-2 flex items-center justify-center">
            <span className="h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.95)]" />
          </div>

          <nav className="col-span-10 md:col-span-7 flex flex-col justify-center gap-1 sm:gap-2">
            {menuChapters.map((item, idx) => {
              const distance = Math.abs(idx - focusedIndex);
              const isFocused = distance === 0;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => {
                    if (focusedIndex !== idx) playDialTick();
                    setFocusedIndex(idx);
                  }}
                  onClick={() => {
                    playTactileClick();
                    setIsOpen(false);
                  }}
                  className={cn(
                    "group flex items-baseline gap-4 py-1 transition-all duration-300",
                    isFocused
                      ? "opacity-100 translate-x-3 sm:translate-x-5"
                      : distance === 1
                      ? "opacity-40 hover:opacity-80"
                      : "opacity-20 hover:opacity-60"
                  )}
                >
                  <span
                    className={cn(
                      "font-gothic tracking-wide leading-[1.05] transition-all duration-300",
                      isFocused
                        ? "text-4xl sm:text-6xl md:text-7xl text-white"
                        : "text-3xl sm:text-5xl md:text-6xl text-white"
                    )}
                  >
                    {item.label}
                  </span>

                  <span
                    className={cn(
                      "font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] transition-opacity duration-300",
                      isFocused ? "opacity-90" : "opacity-0"
                    )}
                  >
                    {item.chapter}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex md:col-span-3 items-center justify-end gap-6">
            <a
              href="#contact"
              onClick={() => {
                playTactileClick();
                setIsOpen(false);
              }}
              className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white hover:underline underline-offset-4"
            >
              GET IN TOUCH
            </a>
            <span className="font-display text-3xl font-extrabold italic tracking-tighter text-white">
              NORE.
            </span>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-white/75">
          <span>NORE STUDIO — MMXXVI</span>
          <span>team@norehq.com</span>
        </div>
      </div>
    </>
  );
}