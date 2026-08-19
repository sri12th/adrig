"use client";

import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Chapter01OpeningChaos } from "./Chapter01OpeningChaos";
import { Chapter02ProblemMontage } from "./Chapter02ProblemMontage";
import { Chapter03AdrigReveal } from "./Chapter03AdrigReveal";
import { Chapter04Capabilities } from "./Chapter04Capabilities";
import { Chapter05SystemsProof } from "./chapter05";
import { Chapter06ClosingCTA } from "./Chapter06ClosingCTA";

export function TrailerOrchestrator() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);

      // Refresh ScrollTrigger on layout shifts
      const handleResize = () => {
        ScrollTrigger.refresh();
      };
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  return (
    <main className="relative w-full bg-[#07111F] text-white selection:bg-[#1463FF] selection:text-white">
      {/* Chapter 1: Opening & Chaos (Scene 01 Video -> Scene 02 Editorial Chaos) */}
      <Chapter01OpeningChaos />

      {/* Chapter 2: Problem Montage (Scene 03 Relatable Frustrations 01–05) */}
      <Chapter02ProblemMontage />

      {/* Chapter 3: Uninterrupted ADRIG Reveal (Silence -> Signal -> Awakening -> Ecosystem -> Title Card) */}
      <Chapter03AdrigReveal />

      {/* Chapter 4: Capabilities & Outcomes (Why ADRIG Manifesto + 01–08 Capabilities) */}
      <Chapter04Capabilities />

      {/* Chapter 5: Systems & Proof (Products, Process, Case Studies, Environments, Trust Metrics) */}
      <Chapter05SystemsProof />

      {/* Chapter 6: Closing & Transformation (Final Callback -> Conversion CTA) */}
      <Chapter06ClosingCTA />
    </main>
  );
}
