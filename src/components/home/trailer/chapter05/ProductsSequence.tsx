"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { VERIFIED_PRODUCTS } from "./chapter05.data";

const PRODUCT_IMAGES: Record<string, string> = {
  rbms: "/services/SoftwareDevelopment.png",
  billsapp: "/services/Workflow_Automation.png",
  aladdyn: "/services/Ai_Automation.png",
  "track-on": "/services/Data_Analysis_Section.png",
  "dagala-analytics": "/services/LLM_Development.png",
  "ai-rule-clarifier": "/services/Ai_consultation.png",
};

export function ProductsSequence() {
  return (
    <div className="space-y-16">
      <div className="flex items-center justify-between border-b border-[#D9E2EE] pb-6">
        <div>
          <span className="font-mono text-xs font-semibold text-[#1463FF] uppercase tracking-widest block">
            SYSTEMS WE'VE BUILT // PRODUCTION PLATFORMS
          </span>
          <h3 className="text-3xl sm:text-4xl font-sans font-light text-[#07111F] mt-1">
            Proven platforms running operational workflows.
          </h3>
        </div>
        <Link
          href="/products"
          className="hidden sm:inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#071A33] hover:text-[#1463FF] transition-colors"
        >
          <span>VIEW ALL PRODUCTS</span>
          <span>→</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {VERIFIED_PRODUCTS.map((prod) => (
          <div
            key={prod.slug}
            className="group rounded-3xl border border-[#D9E2EE] bg-white overflow-hidden shadow-xl shadow-navy-950/[0.03] hover:shadow-2xl hover:border-[#1463FF]/40 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Top Aspect Ratio Visual Slot */}
            <div className="relative w-full aspect-[16/10] bg-[#07111F] overflow-hidden">
              <Image
                src={PRODUCT_IMAGES[prod.slug] || "/services/SoftwareDevelopment.png"}
                alt={prod.name}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111F] via-transparent to-transparent opacity-80" />
              <div className="absolute top-4 left-4 font-mono text-[10px] text-blue-300 bg-navy-950/80 px-2.5 py-1 rounded-full border border-blue-500/20 backdrop-blur-md">
                SYSTEM // {prod.name}
              </div>
            </div>

            {/* Product Copy Details */}
            <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="text-xs font-mono text-[#1463FF] font-semibold">
                  {prod.tagline}
                </div>
                <h4 className="text-2xl font-sans font-medium text-[#07111F] group-hover:text-[#1463FF] transition-colors">
                  {prod.name}
                </h4>
                <p className="text-sm text-[#52627A] leading-relaxed">
                  {prod.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8EEF6] flex items-center justify-between text-xs font-mono">
                <span className="text-[#52627A]">ENTERPRISE READY</span>
                <Link
                  href="/contact"
                  className="font-semibold text-[#071A33] group-hover:text-[#1463FF] transition-colors"
                >
                  REQUEST DEMO →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
