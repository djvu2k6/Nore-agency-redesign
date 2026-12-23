"use client";

import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

type SceneName =
  | "hero" | "about" | "chapter" | "services"
  | "works" | "labs" | "faq" | "contact";

// One chord per section. Same five voices glide between them.
const SCENES: Record<SceneName, { notes: number[]; cutoff: number; level: number }> = {
  hero:     { notes: [73.42, 146.83, 220.0, 261.63, 329.63], cutoff: 700,  level: 0.11 },
  about:    { notes: [116.54, 174.61, 220.0, 293.66, 349.23], cutoff: 850, level: 0.09 },
  chapter:  { notes: [73.42, 146.83, 220.0, 220.0, 293.66],  cutoff: 380,  level: 0.06 },
  services: { notes: [87.31, 174.61, 261.63, 329.63, 392.0], cutoff: 1100, level: 0.09 },
  works:    { notes: [98.0, 196.0, 233.08, 349.23, 440.0],   cutoff: 1300, level: 0.09 },
  labs:     { notes: [73.42, 220.0, 293.66, 392.0, 440.0],   cutoff: 1700, level: 0.08 },
  faq:      { notes: [116.54, 174.61, 233.08, 293.66, 349.23], cutoff: 600, level: 0.05 },
  contact:  { notes: [73.42, 146.83, 220.0, 369.99, 440.0],  cutoff: 1500, level: 0.11 }, // D major: the resolve
};

const WEIGHTS = [0.34, 0.26, 0.18, 0.13, 0.09];

let ctx: AudioContext | null = null;
let soundOn = false;
let padGain: GainNode;
let filter: BiquadFilterNode;
let voices: OscillatorNode[][] = [];
let scene: SceneName = "hero";
let lastQuill = 0;

function applyScene(glide = 0.9) {
  if (!ctx || !soundOn) return;
  const { notes, cutoff, level } = SCENES[scene];
  const now = ctx.currentTime;
  voices.forEach((pair, i) =>
    pair.forEach((o) => o.frequency.setTargetAtTime(notes[i], now, glide))
  );
  filter.frequency.setTargetAtTime(cutoff, now, glide);
  padGain.gain.setTargetAtTime(level, now, glide);
}

function init() {
  if (!ctx) {
    ctx = new AudioContext();
    filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = 0.6;
    padGain = ctx.createGain();
    padGain.gain.value = 0;

    const lfo = ctx.createOscillator();
    const depth = ctx.createGain();
    lfo.frequency.value = 0.11;
    depth.gain.value = 120;
    lfo.connect(depth).connect(filter.frequency);
    lfo.start();

    voices = SCENES[scene].notes.map((freq, i) =>
      [-4, 4].map((detune) => {
        const osc = ctx!.createOscillator();
        const g = ctx!.createGain();
        // Triangle upper voices keep the pad audible on laptop and phone speakers
        osc.type = i === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        osc.detune.value = detune;
        g.gain.value = WEIGHTS[i] / 2;
        osc.connect(g).connect(filter);
        osc.start();
        return osc;
      })
    );
    filter.connect(padGain).connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
}

function blip(from: number, to: number, peak: number, length: number, attack = 0.004) {
  if (!soundOn || !ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.setValueAtTime(from, now);
  osc.frequency.exponentialRampToValueAtTime(to, now + length);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peak, now + attack); // short attack, no click
  gain.gain.exponentialRampToValueAtTime(0.0005, now + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + length + 0.02);
}

export const playDialTick = () => blip(420, 110, 0.065, 0.05);
export const playChapterSubDrop = () => blip(146.83, 36.71, 0.16, 0.9, 0.06);
export const playTactileClick = () => blip(587.33, 293.66, 0.04, 0.04);

export function pulseQuillScrape(velocity: number) {
  if (!ctx || Math.abs(velocity) < 120 || ctx.currentTime - lastQuill < 0.11) return;
  lastQuill = ctx.currentTime;
  blip(293.66, 220, Math.min(0.018, Math.abs(velocity) * 0.000008), 0.06);
}

export function SoundEngine() {
  const [enabled, setEnabled] = useState(false);
  const suspendTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Whichever [data-sound] section crosses the middle of the screen sets the chord
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const next = (entry.target as HTMLElement).dataset.sound as SceneName;
          if (next in SCENES && next !== scene) {
            scene = next;
            applyScene();
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("[data-sound]").forEach((el) => observer.observe(el));

    const onVisibility = () => {
      if (!ctx) return;
      if (document.hidden) ctx.suspend();
      else if (soundOn) ctx.resume();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (suspendTimer.current) clearTimeout(suspendTimer.current);
      soundOn = false;
      ctx?.suspend();
    };
  }, []);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    soundOn = next;
    if (suspendTimer.current) clearTimeout(suspendTimer.current);
    if (next) {
      init();
      applyScene();
      playTactileClick();
    } else if (ctx) {
      padGain.gain.cancelScheduledValues(ctx.currentTime);
      padGain.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
      suspendTimer.current = setTimeout(() => ctx?.suspend(), 1200);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Mute studio sound" : "Enable studio sound"}
      className={cn(
        "fixed bottom-5 right-5 sm:bottom-7 sm:right-8 z-40 inline-flex items-center justify-center p-3 rounded-full border backdrop-blur-md transition-all duration-300 cursor-pointer select-none shadow-[0_8px_24px_-6px_rgba(9,10,13,0.25)]",
        enabled
          ? "bg-ink-950/90 border-nore-orange/60 text-white"
          : "bg-white/85 border-ink-950/20 text-ink-950 hover:border-nore-orange/60"
      )}
    >
      {enabled ? (
        <Volume2 className="h-4 w-4 text-nore-orange" aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}