"use client";

import React, { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

let audioCtx: AudioContext | null = null;
let isSoundEnabled = false;
let masterPadGain: GainNode | null = null;
let lastQuillTime = 0;

function initAudioContext() {
  if (typeof window === "undefined") return;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    audioCtx = new AudioContextClass();

    // =========================================================================
    // "OBSIDIAN WARM PAD" — Velvet D-Minor 9th Analog Cinema Bed (Zero Hiss)
    // Frequencies: D2 (73.42 Hz), A2 (110.00 Hz), E3 (164.81 Hz), F3 (174.61 Hz)
    // =========================================================================
    const chordVoices = [
      { freq: 73.42, detune: -4, weight: 0.38 },
      { freq: 73.42, detune: 4, weight: 0.38 },
      { freq: 110.0, detune: -3, weight: 0.26 },
      { freq: 164.81, detune: 5, weight: 0.16 },
      { freq: 174.61, detune: -5, weight: 0.14 },
    ];

    const lowpass = audioCtx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 340;
    lowpass.Q.value = 0.7;

    // Slow breathing LFO (8.3-second swell) so the pad feels alive & meditative
    const lfo = audioCtx.createOscillator();
    const lfoDepth = audioCtx.createGain();
    lfo.type = "sine";
    lfo.frequency.value = 0.12;
    lfoDepth.gain.value = 95; // Gently sweeps filter cutoff between ~245Hz and ~435Hz
    lfo.connect(lfoDepth);
    lfoDepth.connect(lowpass.frequency);
    lfo.start();

    masterPadGain = audioCtx.createGain();
    masterPadGain.gain.value = 0;

    chordVoices.forEach(({ freq, detune, weight }) => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const voiceGain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.value = freq;
      osc.detune.value = detune;
      voiceGain.gain.value = weight;

      osc.connect(voiceGain);
      voiceGain.connect(lowpass);
      osc.start();
    });

    lowpass.connect(masterPadGain);
    masterPadGain.connect(audioCtx.destination);
  }

  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

/** Mechanical brass/stone detent tick for the Astrolabe Dial & Menu Wheel */
export function playDialTick() {
  if (!isSoundEnabled || !audioCtx) return;
  const now = audioCtx.currentTime;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(110, now + 0.045);

  gain.gain.setValueAtTime(0.065, now);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.048);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + 0.05);
}

/** Deep velvet sub-bass pulse when Chapter title cards emerge from dark */
export function playChapterSubDrop() {
  if (!isSoundEnabled || !audioCtx) return;
  const now = audioCtx.currentTime;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(92, now);
  osc.frequency.exponentialRampToValueAtTime(36.71, now + 0.85); // Resolves cleanly to D1

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.9);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + 0.92);
}

/** Soft glass-and-velvet micro-click for FAQ accordions, buttons, and menu toggles */
export function playTactileClick() {
  if (!isSoundEnabled || !audioCtx) return;
  const now = audioCtx.currentTime;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(587.33, now); // D5 harmonic chime
  osc.frequency.exponentialRampToValueAtTime(293.66, now + 0.035); // D4

  gain.gain.setValueAtTime(0.04, now);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.038);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + 0.04);
}

/** Subtle harmonic parchment pulse while actively scrolling the Cartographer's map */
export function pulseQuillScrape(velocity: number) {
  if (!isSoundEnabled || !audioCtx) return;
  if (Math.abs(velocity) < 120) return;

  const now = audioCtx.currentTime;
  // Throttle pulses to gentle rhythmic intervals (~110ms) with zero static hiss
  if (now - lastQuillTime < 0.11) return;
  lastQuillTime = now;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(293.66, now); // Soft D4
  osc.frequency.exponentialRampToValueAtTime(220, now + 0.055);

  const vol = Math.min(0.018, Math.abs(velocity) * 0.000008);
  gain.gain.setValueAtTime(vol, now);
  gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.06);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + 0.065);
}

export function SoundEngine() {
  const [enabled, setEnabled] = useState(false);
  const fadeTimer = useRef<NodeJS.Timeout | null>(null);

  const toggleSound = () => {
    const nextState = !enabled;
    setEnabled(nextState);
    isSoundEnabled = nextState;

    if (nextState) {
      initAudioContext();
      if (audioCtx && masterPadGain) {
        const now = audioCtx.currentTime;
        masterPadGain.gain.cancelScheduledValues(now);
        masterPadGain.gain.setTargetAtTime(0.055, now, 0.85); // Smooth 0.85s cinematic swell-in
      }
      playTactileClick();
    } else if (audioCtx && masterPadGain) {
      const now = audioCtx.currentTime;
      masterPadGain.gain.cancelScheduledValues(now);
      masterPadGain.gain.setTargetAtTime(0, now, 0.35); // Smooth fade-out
    }
  };

  useEffect(() => {
    return () => {
      if (fadeTimer.current) clearTimeout(fadeTimer.current);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-label={enabled ? "Mute studio sound" : "Enable studio sound"}
      className={cn(
        "fixed bottom-5 right-5 sm:bottom-7 sm:right-8 z-40 inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border backdrop-blur-md transition-all duration-300 cursor-pointer select-none shadow-[0_8px_24px_-6px_rgba(9,10,13,0.25)]",
        enabled
          ? "bg-ink-950/90 border-nore-orange/60 text-white"
          : "bg-white/85 border-ink-950/20 text-ink-950 hover:border-nore-orange/60"
      )}
    >
      {/* 4 Animated Equalizer Bars */}
      <span className="flex items-end gap-[2.5px] h-3 w-3.5" aria-hidden="true">
        {[0, 1, 2, 3].map((bar) => (
          <span
            key={bar}
            style={{
              animationDelay: `${bar * 0.14}s`,
            }}
            className={cn(
              "w-[2px] rounded-full transition-all duration-300",
              enabled
                ? "bg-nore-orange animate-[eqPulse_0.75s_ease-in-out_infinite_alternate] h-full"
                : "bg-ink-950/45 h-[3px]"
            )}
          />
        ))}
      </span>

      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]">
        {enabled ? "Sound On" : "Sound Off"}
      </span>
    </button>
  );
}