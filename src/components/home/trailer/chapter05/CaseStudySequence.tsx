"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { VERIFIED_CASE_STUDIES } from "./chapter05.data";

const CASE_IMAGES: Record<string, string> = {
  "southern-railways": "/case-studies/ChatGPT Image Aug 17, 2026, 10_36_32 AM (1).png",
  "rail-rules": "/case-studies/ChatGPT Image Aug 17, 2026, 10_36_34 AM (2).png",
  trackon: "/case-studies/ChatGPT Image Aug 17, 2026, 10_36_34 AM (3).png",
};

export function CaseStudySequence() {
  return (
    <div className="space-y-16">
      <div className="flex items-center justify-between border-b border-[#D9E2EE] pb-6">
        <div>
          <span className="font-mono text-xs font-semibold text-[#1463FF] uppercase tracking-widest block">
            REAL PROOF // CASE STUDIES
          </span>
          <h3 className="text-3xl sm:text-4xl font-sans font-light text-[#07111F] mt-1">
            Proven execution across high-stakes environments.
          </h3>
        </div>
        <Link
          href="/work"
          className="hidden sm:inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#071A33] hover:text-[#1463FF] transition-colors"
        >
          <span>VIEW ALL CASE STUDIES</span>
          <span>→</span>
        </Link>
      </div>

      <div className="space-y-16 sm:space-y-24">
        {VERIFIED_CASE_STUDIES.map((study, idx) => {
          const isReversed = idx % 2 !== 0;

          return (
            <div
              key={study.slug}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center p-6 sm:p-10 rounded-3xl border border-[#D9E2EE] bg-white shadow-xl shadow-navy-950/[0.03] ${
                isReversed ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image Column (~60%) */}
              <div
                className={`lg:col-span-7 relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#07111F] shadow-lg ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <Image
                  src={CASE_IMAGES[study.slug] || "/case-studies/ChatGPT Image Aug 17, 2026, 10_36_32 AM (1).png"}
                  alt={study.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 700px"
                  className="object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 font-mono text-[10px] text-blue-300 bg-navy-950/80 px-3 py-1 rounded-full border border-blue-500/20 backdrop-blur-md">
                  CLIENT: {study.client.toUpperCase()}
                </div>
              </div>

              {/* Info Column (~40%) */}
              <div
                className={`lg:col-span-5 space-y-6 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#1463FF]" />
                    <span className="font-mono text-xs font-semibold text-[#1463FF]">
                      {study.category.toUpperCase()}
                    </span>
                  </div>
                  <h4 className="text-3xl font-sans font-medium text-[#07111F]">
                    {study.name}
                  </h4>
                  <p className="text-[#52627A] text-base leading-relaxed">
                    {study.summary}
                  </p>
                </div>

                {/* Solution Highlight */}
                <div className="p-4 rounded-xl bg-[#F3F7FF] border border-[#CFE0FF] space-y-1">
                  <div className="text-[11px] font-mono text-[#0D4FD7] font-semibold">
                    SOLUTION ENGAGEMENT
                  </div>
                  <p className="text-xs text-[#1B293D] leading-relaxed">
                    {study.solution}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono bg-[#F7F9FC] text-[#071A33] px-3 py-1 rounded-full border border-[#D9E2EE]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href={`/work`}
                    className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#071A33] hover:text-[#1463FF] transition-colors"
                  >
                    <span>READ CASE STUDY</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
