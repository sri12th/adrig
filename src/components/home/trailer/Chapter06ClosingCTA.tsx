"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Chapter06ClosingCTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const callbackRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (callbackRef.current) gsap.set(callbackRef.current, { opacity: 1 });
        if (ctaRef.current) gsap.set(ctaRef.current, { opacity: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          callbackRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: callbackRef.current,
              start: "top 80%",
            },
          }
        );

        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, scale: 0.96, y: 40 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: ctaRef.current,
              start: "top 75%",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#07111F] text-white py-24 sm:py-36 overflow-hidden"
      aria-label="Chapter 6: Closing & Transformation"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1463FF]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-24 sm:space-y-32 text-center relative z-10">
        {/* Scene 15: Final Transformation Callback */}
        <div ref={callbackRef} className="space-y-4 max-w-3xl mx-auto opacity-0">
          <div className="font-mono text-xs text-[#347DFF] tracking-widest uppercase font-semibold">
            FINAL CALLBACK // THE ADRIG TRANSFORMATION
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-sans font-light tracking-tight text-white leading-tight">
            Turn operational chaos <br />
            <span className="font-semibold text-[#347DFF]">into intelligent systems.</span>
          </h2>
        </div>

        {/* Scene 16: Final Conversion CTA Frame */}
        <div
          ref={ctaRef}
          className="p-10 sm:p-16 rounded-3xl border border-slate-700/60 bg-[#0B213F]/90 backdrop-blur-2xl shadow-2xl space-y-8 max-w-4xl mx-auto opacity-0"
        >
          <div className="space-y-3">
            <span className="font-mono text-xs text-blue-300 font-semibold uppercase tracking-wider">
              START THE CONVERSATION
            </span>
            <h3 className="text-3xl sm:text-5xl font-sans font-light text-white">
              Show us what's slowing your business down.
            </h3>
            <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              Talk directly to an ADRIG engineer to assess your operational workflows and map an execution roadmap.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full bg-[#1463FF] text-white font-sans text-sm font-semibold hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-0.5"
            >
              Start Your Transformation
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 rounded-full border border-slate-600 bg-white/10 text-white font-sans text-sm font-medium hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              Explore Capabilities
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
