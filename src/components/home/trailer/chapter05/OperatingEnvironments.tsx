"use client";

import React from "react";
import { VERIFIED_INDUSTRIES } from "./chapter05.data";

export function OperatingEnvironments() {
  return (
    <div className="space-y-16">
      <div className="border-b border-[#D9E2EE] pb-6">
        <span className="font-mono text-xs font-semibold text-[#1463FF] uppercase tracking-widest block">
          WHERE IT OPERATES // DOMAIN DEPLOYMENTS
        </span>
        <h3 className="text-3xl sm:text-4xl font-sans font-light text-[#07111F] mt-1">
          Engineered for mission-critical enterprise environments.
        </h3>
      </div>

      {/* Environmental Split Section (NOT a standard card grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 p-8 sm:p-12 rounded-3xl bg-[#071A33] text-white flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <span className="font-mono text-xs text-[#347DFF] font-semibold">
              FIELD TESTED DEPLOYMENTS
            </span>
            <h4 className="text-3xl sm:text-4xl font-sans font-light leading-tight">
              Systems built around strict operational constraints.
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              From railway block management to air-gapped healthcare protocols and real-time logistics tracking, ADRIG solutions run where reliability is mandatory.
            </p>
          </div>

          <div className="pt-6 border-t border-slate-700/60 font-mono text-xs text-blue-300">
            SOVEREIGN // PRIVATE CLOUD // ON-PREMISE GPU
          </div>
        </div>

        {/* Right Side: List of Operating Domains */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {VERIFIED_INDUSTRIES.map((ind, idx) => (
            <div
              key={ind}
              className="p-6 rounded-2xl border border-[#D9E2EE] bg-white shadow-sm hover:border-[#1463FF] hover:shadow-md transition-all duration-300 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-[#1463FF]">
                  0{idx + 1}
                </span>
                <span className="font-sans text-lg font-medium text-[#07111F] group-hover:text-[#1463FF] transition-colors">
                  {ind}
                </span>
              </div>
              <span className="text-xs font-mono text-[#52627A] group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
