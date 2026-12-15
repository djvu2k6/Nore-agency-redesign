"use client";

import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function CinemaAtmosphere() {
  useEffect(() => {
    const proxy = { skew: 0 };
    const skewSetter = gsap.quickSetter("[data-kinetic]", "skewY", "deg");
    const clampSkew = gsap.utils.clamp(-2.2, 2.2);

    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const skew = clampSkew(self.getVelocity() / -440);
        if (Math.abs(skew) > Math.abs(proxy.skew)) {
          proxy.skew = skew;
          gsap.to(proxy, {
            skew: 0,
            duration: 0.75,
            ease: "power3.out",
            overwrite: true,
            onUpdate: () => skewSetter(proxy.skew),
          });
        }
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="film-grain-overlay fixed -inset-[10%] z-[90] pointer-events-none opacity-[0.03] mix-blend-multiply"
    />
  );
}