"use client";

import React from "react";

const STAGES = [
  {
    step: "01",
    title: "Discover",
    subtitle: "DATA & PROCESS AUDIT",
    description: "Map existing system constraints, data quality, and manual friction points to establish clear execution goals.",
  },
  {
    step: "02",
    title: "Architect",
    subtitle: "SYSTEM BLUEPRINT",
    description: "Design air-gapped security, RBAC endpoints, API connectors, and model evaluation benchmarks.",
  },
  {
    step: "03",
    title: "Build",
    subtitle: "ENGINEERING & FINE-TUNING",
    description: "Train models, construct agent swarms, develop custom UI, and integrate deterministic verification gates.",
  },
  {
    step: "04",
    title: "Deploy",
    subtitle: "OBSERVABLE PRODUCTION",
    description: "Containerized deployment in cloud or on-premise GPU clusters with real-time performance telemetry.",
  },
];

export function BuildProcess() {
  return (
    <div className="space-y-16">
      <div className="border-b border-[#D9E2EE] pb-6">
        <span className="font-mono text-xs font-semibold text-[#1463FF] uppercase tracking-widest block">
          HOW ADRIG BUILDS // DEVELOPMENT METHODOLOGY
        </span>
        <h3 className="text-3xl sm:text-4xl font-sans font-light text-[#07111F] mt-1">
          A predictable four-stage execution roadmap.
        </h3>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Horizontal Connecting Blue Signal Line for Desktop */}
        <div className="hidden lg:block absolute top-12 left-12 right-12 h-[2px] bg-gradient-to-r from-[#1463FF] via-[#347DFF] to-[#D9E2EE] pointer-events-none opacity-40 z-0" />

        {STAGES.map((stg) => (
          <div
            key={stg.step}
            className="relative z-10 p-6 sm:p-8 rounded-3xl border border-[#D9E2EE] bg-white shadow-xl shadow-navy-950/[0.03] space-y-4 hover:border-[#1463FF] transition-all duration-300 group"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-2xl bg-[#EAF2FF] text-[#1463FF] font-mono text-sm font-bold flex items-center justify-center group-hover:bg-[#1463FF] group-hover:text-white transition-all">
                {stg.step}
              </span>
              <span className="text-[10px] font-mono text-[#52627A]">STAGE</span>
            </div>

            <div className="space-y-1">
              <div className="text-[11px] font-mono text-[#1463FF] font-semibold">
                {stg.subtitle}
              </div>
              <h4 className="text-2xl font-sans font-medium text-[#07111F]">
                {stg.title}
              </h4>
            </div>

            <p className="text-sm text-[#52627A] leading-relaxed">
              {stg.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
