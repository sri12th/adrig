"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export type ProblemScene = {
  id: string;
  number: string;
  dialogue: string;
  subtitle: string;
  caption: string;
  assetPath: string;
  fallbackGradient: string;
};

const PROBLEM_SCENES: ProblemScene[] = [
  {
    id: "support-overload",
    number: "01",
    dialogue: "“How many times did we answer this today?”",
    subtitle: "SUPPORT OVERLOAD",
    caption: "Support teams spending 70% of their workday copy-pasting answers across channels.",
    assetPath: "/home/memes/meme-support-chaos.jpg",
    fallbackGradient: "from-blue-950 via-slate-900 to-[#07111F]",
  },
  {
    id: "scattered-leads",
    number: "02",
    dialogue: "“Lost between WhatsApp, inbox and CRM.”",
    subtitle: "SCATTERED LEADS",
    caption: "High-value sales opportunities slipping through disconnected communication channels.",
    assetPath: "/home/memes/meme-scattered-leads.jpg",
    fallbackGradient: "from-slate-950 via-[#071A33] to-blue-950",
  },
  {
    id: "manual-handoffs",
    number: "03",
    dialogue: "“We are the API between our tools.”",
    subtitle: "MANUAL HANDOFFS",
    caption: "Employees acting as human data bridges to move information between un-integrated software.",
    assetPath: "/home/memes/meme-manual-handoffs.jpg",
    fallbackGradient: "from-[#07111F] via-slate-900 to-slate-950",
  },
  {
    id: "multi-system-sync",
    number: "04",
    dialogue: "“One update. Five systems. Perfect.”",
    subtitle: "MULTI-SYSTEM UPDATING",
    caption: "Single business updates requiring repetitive manual entry in five different databases.",
    assetPath: "/home/memes/meme-multi-system-sync.jpg",
    fallbackGradient: "from-blue-950 via-[#071A33] to-[#07111F]",
  },
  {
    id: "disconnected-tco",
    number: "05",
    dialogue: "“Paying for 12 tools while work stays manual.”",
    subtitle: "DISCONNECTED SOFTWARE",
    caption: "High monthly subscription costs across isolated platforms without operational automation.",
    assetPath: "/home/memes/meme-disconnected-tco.jpg",
    fallbackGradient: "from-slate-900 via-[#07111F] to-blue-950",
  },
];

export function Chapter02ProblemMontage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useIsomorphicLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        cardRefs.current.forEach((card) => {
          if (card) gsap.set(card, { opacity: 1, y: 0, scale: 1 });
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const totalScenes = cardRefs.current.length;

        // Pinned sticky scroll timeline cycling through cards
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: `+=${totalScenes * 100}%`,
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
          },
        });

        cardRefs.current.forEach((card, index) => {
          if (!card) return;

          if (index === 0) {
            // First scene enters immediately
            tl.set(card, { opacity: 1, scale: 1, y: 0 });
          } else {
            // Subsequent scenes enter, hold, then exit
            tl.fromTo(
              card,
              { opacity: 0, scale: 0.94, y: 40 },
              { opacity: 1, scale: 1, y: 0, duration: 1, ease: "power2.out" }
            );
          }

          // Scene hold duration
          tl.to(card, { opacity: 1, duration: 0.8 });

          // Exit transition unless it's the final scene
          if (index < totalScenes - 1) {
            tl.to(card, {
              opacity: 0,
              scale: 0.96,
              y: -30,
              duration: 0.8,
              ease: "power2.in",
            });
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen bg-[#07111F] text-white flex items-center justify-center overflow-hidden"
      aria-label="Chapter 2: Relatable Business Frustrations"
    >
      {/* Background Subtle Blueprint Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b293d_1px,transparent_1px),linear-gradient(to_bottom,#1b293d_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      {/* Chapter Label */}
      <div className="absolute top-8 left-6 sm:left-12 z-20 font-mono text-xs tracking-widest text-[#347DFF] uppercase flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#1463FF] animate-pulse" />
        CHAPTER 02 // RELATABLE BUSINESS FRUSTRATIONS
      </div>

      {/* Sticky Card Frame Slot Container */}
      <div className="relative w-full max-w-4xl px-6 h-[520px] flex items-center justify-center">
        {PROBLEM_SCENES.map((scene, idx) => (
          <div
            key={scene.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className="absolute inset-0 w-full h-full rounded-3xl border border-slate-700/60 bg-[#0B213F]/90 backdrop-blur-2xl shadow-2xl p-6 sm:p-10 flex flex-col justify-between opacity-0 transform translate-y-10"
          >
            {/* Top Scene Telemetry Header */}
            <div className="flex items-center justify-between border-b border-slate-700/50 pb-4">
              <span className="font-mono text-xs text-[#347DFF] font-semibold">
                SCENE {scene.number} // {scene.subtitle}
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                0{idx + 1} / 0{PROBLEM_SCENES.length}
              </span>
            </div>

            {/* Center Content: Relatable Dialogue + Production Asset Slot */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-auto">
              {/* Left Column: Dialogue & Caption */}
              <div className="md:col-span-7 space-y-4">
                <blockquote className="text-2xl sm:text-3xl md:text-4xl font-sans font-medium tracking-tight text-white leading-tight">
                  {scene.dialogue}
                </blockquote>
                <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
                  {scene.caption}
                </p>
              </div>

              {/* Right Column: 4:3 Production Asset Slot Container */}
              <div className="md:col-span-5 relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-inner">
                <Image
                  src={scene.assetPath}
                  alt={scene.subtitle}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover opacity-85 hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    // Fallback visually if asset image is not yet rendered
                    const target = e.currentTarget;
                    target.style.display = "none";
                  }}
                />
                {/* Visual Graphic Asset Slot Placeholder Fallback */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${scene.fallbackGradient} p-6 flex flex-col justify-between text-slate-400 font-mono text-xs`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-blue-300">// ADRIG ASSET SLOT</span>
                    <span className="text-[10px] text-slate-400">ASPECT 4:3</span>
                  </div>
                  <div className="text-center font-sans font-medium text-slate-200 text-sm">
                    {scene.subtitle}
                  </div>
                  <div className="text-[10px] text-right text-slate-400">/public/home/memes/</div>
                </div>
              </div>
            </div>

            {/* Bottom Progress Cue */}
            <div className="flex items-center justify-between border-t border-slate-700/50 pt-4 text-xs font-mono text-slate-400">
              <span>OPERATIONAL FRICTION</span>
              <span className="text-[#347DFF]">SCROLL TO CONTINUE →</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
