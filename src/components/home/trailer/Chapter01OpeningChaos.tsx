"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Chapter01OpeningChaos() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const text1Ref = useRef<HTMLHeadingElement>(null);
  const text2Ref = useRef<HTMLHeadingElement>(null);
  const chaosContainerRef = useRef<HTMLDivElement>(null);
  const fragment1Ref = useRef<HTMLDivElement>(null);
  const fragment2Ref = useRef<HTMLDivElement>(null);
  const fragment3Ref = useRef<HTMLDivElement>(null);
  const fragment4Ref = useRef<HTMLDivElement>(null);
  const fragment5Ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Simple static view for reduced motion
        if (text1Ref.current) gsap.set(text1Ref.current, { opacity: 1 });
        if (text2Ref.current) gsap.set(text2Ref.current, { opacity: 0 });
        if (chaosContainerRef.current) gsap.set(chaosContainerRef.current, { opacity: 0.8 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=220%",
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
          },
        });

        // 1. Initial Video & Text 1 Entrance
        tl.to(text1Ref.current, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
        })
          .to(text1Ref.current, {
            opacity: 0,
            y: -24,
            duration: 0.8,
            ease: "power2.in",
          }, "+=0.4")

          // 2. Text 2 Entrance
          .to(text2Ref.current, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
          })
          .to(text2Ref.current, {
            opacity: 0,
            y: -30,
            duration: 0.8,
            ease: "power2.in",
          }, "+=0.5")

          // 3. Video Transformation into Editorial Chaos
          .to(videoWrapperRef.current, {
            scale: 0.84,
            borderRadius: "32px",
            opacity: 0.25,
            filter: "contrast(1.2) brightness(0.6) blur(4px)",
            duration: 1.5,
            ease: "power3.inOut",
          }, "<")

          // 4. Editorial Motion-Graphics Chaos Fragments Reveal
          .to(chaosContainerRef.current, {
            opacity: 1,
            duration: 0.6,
          }, "-=1.0")

          .fromTo(
            fragment1Ref.current,
            { opacity: 0, x: -80, y: 40, rotate: -4 },
            { opacity: 1, x: 0, y: 0, rotate: -2, duration: 1, ease: "power2.out" },
            "-=0.6"
          )
          .fromTo(
            fragment2Ref.current,
            { opacity: 0, x: 90, y: -30, rotate: 6 },
            { opacity: 1, x: 0, y: 0, rotate: 3, duration: 1, ease: "power2.out" },
            "-=0.9"
          )
          .fromTo(
            fragment3Ref.current,
            { opacity: 0, y: 80, scale: 0.8 },
            { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power2.out" },
            "-=0.8"
          )
          .fromTo(
            fragment4Ref.current,
            { opacity: 0, x: -60, rotate: 8 },
            { opacity: 1, x: 0, rotate: 4, duration: 1, ease: "power2.out" },
            "-=0.7"
          )
          .fromTo(
            fragment5Ref.current,
            { opacity: 0, x: 70, y: 50 },
            { opacity: 1, x: 0, y: 0, duration: 1, ease: "power2.out" },
            "-=0.8"
          )

          // 5. Final Chaos Collapse towards Chapter 2
          .to(
            [
              fragment1Ref.current,
              fragment2Ref.current,
              fragment3Ref.current,
              fragment4Ref.current,
              fragment5Ref.current,
            ],
            {
              scale: 0.9,
              opacity: 0.4,
              y: -40,
              duration: 1.2,
              ease: "power2.inOut",
            },
            "+=0.4"
          );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen bg-[#07111F] text-white overflow-hidden flex items-center justify-center"
      aria-label="Chapter 1: Opening & Chaos"
    >
      {/* Background Video Layer */}
      <div
        ref={videoWrapperRef}
        className="absolute inset-0 w-full h-full overflow-hidden transition-all duration-700 pointer-events-none"
      >
        <video
          ref={videoRef}
          className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
          autoPlay
          muted
          loop
          playsInline
          poster="/home/hero/hero-business-film-poster.jpg"
        >
          <source src="/home/hero/hero-business-film.mp4" type="video/mp4" />
        </video>

        {/* High-contrast gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07111F]/80 via-[#07111F]/40 to-[#07111F]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#07111F_85%)]" />
      </div>

      {/* Progressive Typography Masks */}
      <div className="relative z-20 max-w-5xl px-6 text-center space-y-6">
        <h1
          ref={text1Ref}
          className="text-4xl sm:text-6xl md:text-7xl font-sans font-light tracking-tight text-slate-100 opacity-0 transform translate-y-8"
        >
          BUSINESS NEVER STOPS.
        </h1>

        <h2
          ref={text2Ref}
          className="text-4xl sm:text-6xl md:text-7xl font-sans font-medium tracking-tight text-white opacity-0 transform translate-y-8"
        >
          BUT SOMETIMES... <br />
          <span className="text-[#347DFF] font-semibold">THE SYSTEM DOES.</span>
        </h2>
      </div>

      {/* Editorial Motion-Graphics Chaos Overlay (NOT SaaS Cards!) */}
      <div
        ref={chaosContainerRef}
        className="absolute inset-0 z-30 pointer-events-none opacity-0 max-w-6xl mx-auto px-6 flex flex-col justify-center items-center"
      >
        {/* Fragment 1: Cropped Spreadsheet & Error Marker */}
        <div
          ref={fragment1Ref}
          className="absolute top-[16%] left-[6%] max-w-xs p-4 rounded-xl border border-red-500/30 bg-[#071A33]/80 backdrop-blur-md font-mono text-xs text-red-200 shadow-2xl space-y-1.5"
        >
          <div className="flex items-center justify-between text-[10px] text-red-400 font-bold border-b border-red-500/20 pb-1">
            <span>// EXCEL RECONCILIATION ERROR</span>
            <span className="animate-pulse">![FAILED]</span>
          </div>
          <p className="text-[11px] leading-tight text-slate-300">
            =SUM(B2:B940) #REF! mismatch against SAP GL line item #40192
          </p>
          <div className="text-[10px] text-red-400">STATUS: 27 UNREAD MISMATCHES</div>
        </div>

        {/* Fragment 2: Unread Ticket / Communication Fragment */}
        <div
          ref={fragment2Ref}
          className="absolute top-[22%] right-[8%] p-5 rounded-2xl border border-blue-400/20 bg-[#071A33]/90 backdrop-blur-lg font-mono text-xs text-slate-200 shadow-2xl space-y-2 max-w-sm"
        >
          <div className="flex items-center justify-between text-[10px] text-blue-300 font-bold border-b border-blue-500/20 pb-1">
            <span>COMMUNICATION LOGJAM</span>
            <span className="text-amber-400">847 REPETITIVE MSG</span>
          </div>
          <div className="text-[13px] font-sans text-white font-medium">
            “How many times did we answer this today?”
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            WhatsApp → Inbox → Support Queue (Unassigned)
          </div>
        </div>

        {/* Fragment 3: Broken API / Field Duplication Fragment */}
        <div
          ref={fragment3Ref}
          className="absolute bottom-[28%] left-[10%] p-4 rounded-xl border border-amber-500/30 bg-[#07111F]/90 font-mono text-xs text-amber-200 shadow-xl space-y-1 max-w-xs"
        >
          <div className="text-[10px] text-amber-400 font-bold">API CONNECTION LOST</div>
          <p className="text-[11px] text-slate-300">
            POST /v1/customers HTTP/504 Gateway Timeout
          </p>
          <div className="text-[10px] text-red-400 font-bold">DUPLICATED FIELD: MANUAL ENTRY REQUIRED</div>
        </div>

        {/* Fragment 4: Multi-System Update Fragment */}
        <div
          ref={fragment4Ref}
          className="absolute bottom-[20%] right-[12%] p-4 rounded-xl border border-slate-700 bg-[#071A33]/80 backdrop-blur-md font-mono text-xs text-slate-300 shadow-2xl space-y-1 max-w-xs"
        >
          <div className="text-[10px] text-slate-400">// MULTI-SYSTEM SYNC</div>
          <div className="text-xs text-white font-medium">
            “One update. Five systems. Perfect.”
          </div>
          <div className="text-[10px] text-red-400 font-semibold">
            STATUS: OUT OF SYNC (3 DEPARTMENTS)
          </div>
        </div>

        {/* Fragment 5: Central Typographic Chaos Anchor */}
        <div
          ref={fragment5Ref}
          className="text-center font-mono text-xs text-blue-300 tracking-widest uppercase bg-blue-950/60 px-4 py-2 rounded-full border border-blue-500/30"
        >
          OPERATIONAL NOISE // DISCONNECTED SYSTEMS // MANUAL HANDOFFS
        </div>
      </div>
    </section>
  );
}
