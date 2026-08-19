"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { ProductsSequence } from "./ProductsSequence";
import { BuildProcess } from "./BuildProcess";
import { CaseStudySequence } from "./CaseStudySequence";
import { OperatingEnvironments } from "./OperatingEnvironments";
import { TrustProof } from "./TrustProof";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Chapter05SystemsProof() {
  const containerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Natural scroll behavior with localized fade-in reveals
      const sections = containerRef.current?.querySelectorAll(".chapter-05-block");
      sections?.forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sec,
              start: "top 80%",
              toggleActions: "play none none reverse",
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
      className="relative w-full bg-[#F7F9FC] text-[#07111F] py-24 sm:py-32 space-y-32 sm:space-y-40"
      aria-label="Chapter 5: Systems & Proof"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-32 sm:space-y-40">
        {/* Block 1: Products Sequence */}
        <div className="chapter-05-block">
          <ProductsSequence />
        </div>

        {/* Block 2: How ADRIG Builds (4-Stage Process Rail) */}
        <div className="chapter-05-block">
          <BuildProcess />
        </div>

        {/* Block 3: Case Studies & Real Proof */}
        <div className="chapter-05-block">
          <CaseStudySequence />
        </div>

        {/* Block 4: Operating Environments */}
        <div className="chapter-05-block">
          <OperatingEnvironments />
        </div>

        {/* Block 5: Trust & Metrics (Cinematic Editorial Typography) */}
        <div className="chapter-05-block">
          <TrustProof />
        </div>
      </div>
    </section>
  );
}
