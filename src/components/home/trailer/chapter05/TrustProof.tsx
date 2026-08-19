"use client";

import React from "react";
import { VERIFIED_METRICS } from "./chapter05.data";

export function TrustProof() {
  return (
    <div className="space-y-16">
      <div className="border-b border-[#D9E2EE] pb-6">
        <span className="font-mono text-xs font-semibold text-[#1463FF] uppercase tracking-widest block">
          TRUST & CREDIBILITY // OPERATIONAL PROOF
        </span>
        <h3 className="text-3xl sm:text-4xl font-sans font-light text-[#07111F] mt-1">
          Measured outcomes from production systems.
        </h3>
      </div>

      {/* Oversized Cinematic Editorial Typography Presentation (NO generic metric cards!) */}
      <div className="relative border-l-2 border-[#1463FF] pl-6 sm:pl-12 space-y-16 sm:space-y-20">
        {VERIFIED_METRICS.map((m, idx) => (
          <div key={idx} className="relative group space-y-2">
            {/* Signal Node Dot */}
            <div className="absolute -left-[31px] sm:-left-[55px] top-4 w-4 h-4 rounded-full bg-white border-2 border-[#1463FF] group-hover:bg-[#1463FF] transition-all" />

            {/* Oversized Editorial Metric Display */}
            <div className="text-5xl sm:text-7xl md:text-8xl font-sans font-light tracking-tight text-[#07111F] leading-none">
              {m.value}
            </div>

            <div className="max-w-2xl space-y-1 pt-2">
              <div className="font-mono text-xs font-semibold text-[#1463FF] uppercase tracking-wider">
                {m.label} // {m.sourceClient}
              </div>
              <p className="text-base sm:text-lg text-[#52627A] font-sans leading-relaxed">
                {m.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
