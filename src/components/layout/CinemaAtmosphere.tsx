"use client";

import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function CinemaAtmosphere() {
  useEffect(() => {
    let st: ScrollTrigger | null = null;
    let rafId: number | null = null;

    // Defer GSAP DOM style injection by 1 frame so React hydration completes cleanly first
    const timer = window.setTimeout(() => {
      const kineticEls = gsap.utils.toArray<HTMLElement>("[data-kinetic]");
      if (!kineticEls.length) return;

      const setSkew = gsap.quickSetter(kineticEls, "skewY", "deg");
      const proxy = { skew: 0 };

      st = ScrollTrigger.create({
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const targetSkew = gsap.utils.clamp(-2.5, 2.5, velocity / -450);

          if (Math.abs(targetSkew) > Math.abs(proxy.skew)) {
            proxy.skew = targetSkew;
            gsap.to(proxy, {
              skew: 0,
              duration: 0.65,
              ease: "power3.out",
              overwrite: true,
              onUpdate: () => setSkew(proxy.skew),
            });
          }
        },
      });
    }, 0);

    return () => {
      window.clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
      if (st) st.kill();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="film-grain pointer-events-none fixed inset-0 z-50 opacity-[0.032]"
    />
  );
}