"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
  variant?: "primary" | "glass" | "ice";
}

export function MagneticButton({
  children,
  className,
  strength = 0.35,
  variant = "primary",
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const btn = buttonRef.current;
      const text = textRef.current;
      if (!btn || !text) return;

      const xTo = gsap.quickTo(btn, "x", { duration: 0.45, ease: "power3.out" });
      const yTo = gsap.quickTo(btn, "y", { duration: 0.45, ease: "power3.out" });
      const textXTo = gsap.quickTo(text, "x", { duration: 0.45, ease: "power3.out" });
      const textYTo = gsap.quickTo(text, "y", { duration: 0.45, ease: "power3.out" });

      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = btn.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;
        const deltaX = (clientX - centerX) * strength;
        const deltaY = (clientY - centerY) * strength;

        xTo(deltaX);
        yTo(deltaY);
        textXTo(deltaX * 0.4);
        textYTo(deltaY * 0.4);
      };

      const handleMouseLeave = () => {
        xTo(0);
        yTo(0);
        textXTo(0);
        textYTo(0);
      };

      btn.addEventListener("mousemove", handleMouseMove);
      btn.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        btn.removeEventListener("mousemove", handleMouseMove);
        btn.removeEventListener("mouseleave", handleMouseLeave);
      };
    },
    { scope: buttonRef }
  );

  const variants = {
    primary:
      "bg-nore-orange text-white hover:bg-nore-ember shadow-[0_8px_24px_-6px_rgba(242,92,5,0.45)]",
    glass:
      "bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white/25",
    ice:
      "bg-ice-200/90 border border-ice-300 text-ink-950 hover:bg-ink-950 hover:text-white hover:border-ink-950",
  };

  return (
    <button
      ref={buttonRef}
      className={cn(
        "relative inline-flex items-center justify-center rounded-full px-6 py-2.5 text-xs font-medium tracking-wide transition-colors duration-300 cursor-pointer select-none",
        variants[variant],
        className
      )}
      {...props}
    >
      <span ref={textRef} className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}