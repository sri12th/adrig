"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { HERO_COPY } from "@/lib/site-data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Chapter03AdrigReveal() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scene Refs
  const silenceRef = useRef<HTMLDivElement>(null);
  const silenceTextRef = useRef<HTMLHeadingElement>(null);
  const signalNodeRef = useRef<HTMLDivElement>(null);
  const signalLinesRef = useRef<SVGSVGElement>(null);
  const awakeningRef = useRef<HTMLDivElement>(null);
  const titleCardRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (silenceRef.current) gsap.set(silenceRef.current, { opacity: 0 });
        if (titleCardRef.current) gsap.set(titleCardRef.current, { opacity: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Uninterrupted GSAP Pinned Reveal Sequence
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=320%",
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
          },
        });

        // 1. Scene 04: Collapse into Visual Silence on Off-White Canvas
        tl.to(silenceRef.current, { opacity: 1, duration: 0.8 })
          .to(silenceTextRef.current, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
          })
          .to(silenceTextRef.current, {
            opacity: 0,
            y: -20,
            duration: 0.8,
            ease: "power2.in",
          }, "+=0.6")

          // 2. Scene 05: The ADRIG Blue Signal Node (#1463FF) Pulsing & Branching
          .to(signalNodeRef.current, {
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: "back.out(1.7)",
          })
          .to(signalLinesRef.current, {
            opacity: 1,
            strokeDashoffset: 0,
            duration: 1.2,
            ease: "power2.inOut",
          }, "-=0.4")

          // 3. Scene 06: Digital Awakening & Ecosystem Formation
          .to(awakeningRef.current, {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "power2.out",
          }, "-=0.3")
          .to(awakeningRef.current, {
            opacity: 0,
            scale: 1.05,
            duration: 0.8,
          }, "+=0.6")

          // 4. Scene 07: ADRIG Title Card Reveal
          .to(titleCardRef.current, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
          }, "-=0.2");
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen bg-[#F7F9FC] text-[#07111F] flex items-center justify-center overflow-hidden"
      aria-label="Chapter 3: ADRIG Brand Reveal"
    >
      {/* Off-White Clean Canvas Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#E8EEF6_1px,transparent_1px),linear-gradient(to_bottom,#E8EEF6_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-60 pointer-events-none" />

      {/* 1. Scene 04: Visual Silence Overlay */}
      <div
        ref={silenceRef}
        className="absolute inset-0 z-10 flex items-center justify-center px-6 opacity-0 bg-[#F7F9FC]"
      >
        <h2
          ref={silenceTextRef}
          className="text-3xl sm:text-5xl md:text-6xl font-sans font-light tracking-tight text-[#07111F] text-center max-w-3xl opacity-0 transform translate-y-6"
        >
          What if all of this <br />
          <span className="font-semibold text-[#1463FF]">worked together?</span>
        </h2>
      </div>

      {/* 2. Scene 05: The ADRIG Blue Signal Node & Dynamic Pathing */}
      <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
        {/* Central Pulse Point */}
        <div
          ref={signalNodeRef}
          className="w-4 h-4 rounded-full bg-[#1463FF] shadow-[0_0_32px_rgba(20,99,255,0.8)] opacity-0 transform scale-0"
        />

        {/* Dynamic Vector Signal Connection Paths */}
        <svg
          ref={signalLinesRef}
          className="absolute inset-0 w-full h-full opacity-0"
          viewBox="0 0 1440 900"
          fill="none"
        >
          <path
            d="M 720 450 L 720 200 M 720 450 L 350 650 M 720 450 L 1090 650"
            stroke="#1463FF"
            strokeWidth="2"
            strokeDasharray="600"
            strokeDashoffset="600"
            strokeLinecap="round"
          />
          <circle cx="720" cy="200" r="6" fill="#1463FF" />
          <circle cx="350" cy="650" r="6" fill="#1463FF" />
          <circle cx="1090" cy="650" r="6" fill="#1463FF" />
        </svg>
      </div>

      {/* 3. Scene 06: Digital Awakening & Ecosystem Formation Text Reveal */}
      <div
        ref={awakeningRef}
        className="absolute inset-0 z-25 flex flex-col items-center justify-center px-6 opacity-0 transform scale-95 pointer-events-none"
      >
        <div className="font-mono text-xs text-[#1463FF] tracking-widest uppercase mb-3 font-semibold">
          ECOSYSTEM FORMATION // DIGITAL AWAKENING
        </div>
        <h3 className="text-2xl sm:text-4xl font-sans font-medium text-[#07111F] text-center max-w-2xl">
          Connecting fragmented operations into one intelligent system.
        </h3>
      </div>

      {/* 4. Scene 07: ADRIG Title Card Moment */}
      <div
        ref={titleCardRef}
        className="relative z-30 max-w-5xl px-6 text-center space-y-8 opacity-0 transform translate-y-12"
      >
        {/* Context Eyebrow Label */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF2FF] border border-[#CFE0FF] text-[#0D4FD7] text-xs font-mono font-semibold tracking-wider uppercase">
          <span className="w-2 h-2 rounded-full bg-[#1463FF] animate-pulse" />
          {HERO_COPY.eyebrow}
        </div>

        {/* Oversized Editorial Display Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-sans font-light tracking-tight text-[#07111F] leading-[0.96]">
          {HERO_COPY.headline}{" "}
          <span className="font-semibold text-[#1463FF]">
            {HERO_COPY.headlineAccent}
          </span>
          <br />
          <span className="text-3xl sm:text-5xl md:text-6xl font-normal text-[#1B293D] block mt-3">
            {HERO_COPY.headlineLine2}
          </span>
        </h1>

        {/* Supporting Explanation Copy */}
        <p className="max-w-2xl mx-auto text-base sm:text-xl text-[#52627A] font-sans leading-relaxed font-normal">
          {HERO_COPY.description}
        </p>

        {/* Commercial CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            href={HERO_COPY.primaryCta.href}
            className="px-8 py-4 rounded-full bg-[#071A33] text-white font-sans text-sm font-medium hover:bg-[#1463FF] transition-all duration-300 shadow-xl shadow-navy-950/10 hover:shadow-blue-600/20 hover:-translate-y-0.5"
          >
            {HERO_COPY.primaryCta.label}
          </Link>
          <Link
            href={HERO_COPY.secondaryCta.href}
            className="px-8 py-4 rounded-full border border-[#D9E2EE] bg-white text-[#07111F] font-sans text-sm font-medium hover:border-[#071A33] transition-all duration-300 hover:-translate-y-0.5"
          >
            {HERO_COPY.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
