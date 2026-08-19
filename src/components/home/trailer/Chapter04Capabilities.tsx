"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { SERVICES } from "@/lib/site-data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Chapter04Capabilities() {
  const containerRef = useRef<HTMLDivElement>(null);
  const manifestoRef = useRef<HTMLDivElement>(null);
  const capabilitiesListRef = useRef<HTMLDivElement>(null);
  const capabilityItemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useIsomorphicLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (manifestoRef.current) gsap.set(manifestoRef.current, { opacity: 1 });
        capabilityItemRefs.current.forEach((item) => {
          if (item) gsap.set(item, { opacity: 1, y: 0 });
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Manifesto Reveal Timeline
        gsap.fromTo(
          manifestoRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: manifestoRef.current,
              start: "top 80%",
            },
          }
        );

        // Capabilities Progression Timeline
        capabilityItemRefs.current.forEach((item, idx) => {
          if (!item) return;

          gsap.fromTo(
            item,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              scrollTrigger: {
                trigger: item,
                start: "top 75%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#F7F9FC] text-[#07111F] py-24 sm:py-32"
      aria-label="Chapter 4: Capabilities & Outcomes"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-24 sm:space-y-32">
        {/* Scene 08: Why ADRIG Exists — Core Outcome Manifesto */}
        <div
          ref={manifestoRef}
          className="max-w-4xl space-y-6 border-l-2 border-[#1463FF] pl-6 sm:pl-10"
        >
          <div className="font-mono text-xs font-semibold text-[#1463FF] uppercase tracking-widest">
            CHAPTER 04 // CORE PHILOSOPHY
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-sans font-light tracking-tight text-[#07111F] leading-tight">
            ADRIG brings together <span className="font-semibold text-[#1463FF]">AI, automation, software engineering</span> and <span className="font-semibold text-[#071A33]">data intelligence</span> to solve operational business problems.
          </h2>
          <p className="text-lg sm:text-xl text-[#52627A] font-sans max-w-2xl leading-relaxed">
            We focus on business outcomes rather than feature-dumping — engineering scalable, private, observable systems that evolve with your enterprise.
          </p>
        </div>

        {/* Scene 09: Connected Capabilities Sequence (01–08) */}
        <div className="space-y-12">
          <div className="flex items-center justify-between border-b border-[#D9E2EE] pb-6">
            <h3 className="text-xs font-mono font-semibold tracking-widest text-[#52627A] uppercase">
              CONNECTED CAPABILITIES // 01 – 08
            </h3>
            <span className="text-xs font-mono text-[#1463FF] font-semibold">
              8 INTEGRATED DOMAINS
            </span>
          </div>

          <div ref={capabilitiesListRef} className="relative space-y-12 sm:space-y-16">
            {/* Travelling ADRIG Blue Signal Vertical Line Connector */}
            <div className="absolute left-[23px] sm:left-[39px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#1463FF] via-[#347DFF] to-[#D9E2EE] pointer-events-none opacity-40" />

            {SERVICES.map((service, idx) => (
              <div
                key={service.slug}
                ref={(el) => {
                  capabilityItemRefs.current[idx] = el;
                }}
                className="relative pl-12 sm:pl-20 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start p-6 sm:p-8 rounded-3xl border border-[#D9E2EE] bg-white shadow-xl shadow-navy-950/[0.03] hover:shadow-2xl hover:border-[#1463FF]/40 transition-all duration-300 group"
              >
                {/* Active Node Indicator */}
                <div className="absolute left-4 sm:left-8 top-10 w-4 h-4 rounded-full bg-white border-2 border-[#1463FF] group-hover:bg-[#1463FF] group-hover:scale-125 transition-all duration-300" />

                {/* Capability Header & Number */}
                <div className="lg:col-span-4 space-y-2">
                  <span className="font-mono text-sm font-semibold text-[#1463FF]">
                    {service.number}
                  </span>
                  <h4 className="text-2xl sm:text-3xl font-sans font-medium text-[#07111F] group-hover:text-[#1463FF] transition-colors">
                    {service.name}
                  </h4>
                  <div className="text-xs font-mono text-[#52627A]">
                    {service.eyebrow}
                  </div>
                </div>

                {/* Description & Key Outcomes */}
                <div className="lg:col-span-6 space-y-3">
                  <p className="text-base text-[#52627A] leading-relaxed">
                    {service.overview}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {service.keyBenefits.map((benefit, bIdx) => (
                      <span
                        key={bIdx}
                        className="text-xs font-mono bg-[#F3F7FF] text-[#0D4FD7] px-3 py-1 rounded-full border border-[#cfe0ff]"
                      >
                        ✓ {benefit}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direct Action Link */}
                <div className="lg:col-span-2 flex lg:justify-end items-center pt-2 lg:pt-0">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#071A33] group-hover:text-[#1463FF] transition-colors"
                  >
                    <span>EXPLORE</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
