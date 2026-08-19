"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useScroll } from "framer-motion";
import { Cinema, arcPoint } from "./cinema-engine";
import { HERO_COPY, HERO_STORY_BEATS, HERO_PROBLEM_BUBBLES } from "@/lib/site-data";

function clamp(v: number, a: number, b: number) {
  return v < a ? a : v > b ? b : v;
}
function range(t: number, a: number, b: number) {
  return clamp((t - a) / (b - a), 0, 1);
}
function ease(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

const CHAPTERS = [
  { label: "Signal", p: 0.03 },
  { label: "Friction", p: 0.22 },
  { label: "Problems", p: 0.46 },
  { label: "Connection", p: 0.64 },
  { label: "ADRIG", p: 0.9 },
];

/** One staggered window per district — the problem bubble is born large at
    the building, HOLDS there fully readable for ~1.5s, then travels the same
    route the data-flow line draws and shrinks into the tower. */
const BUBBLE_START = 0.5;
const BUBBLE_STAGGER = 0.048;
const BUBBLE_DURATION = 0.16; // ≈2.4s of the 15s timeline
const BUBBLE_ENTER_END = 0.08; // fraction of BUBBLE_DURATION spent fading/scaling in
const BUBBLE_HOLD_END = 0.7; // fraction where the hold ends and travel begins (~1.5s hold)

function easeInOutCubic(x: number) {
  const v = clamp(x, 0, 1);
  return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
}
function smoothstep(x: number) {
  const v = clamp(x, 0, 1);
  return v * v * (3 - 2 * v);
}

function getHeroSpeedBoost() {
  if (typeof window === "undefined") return 1.25;

  const stage = document.querySelector(".hero-stage") as HTMLElement | null;
  const stageHeight = stage ? stage.offsetHeight || window.innerHeight : window.innerHeight;
  const scrollNorm = clamp(window.scrollY / Math.max(stageHeight * 0.7, 1), 0, 1);

  // Subtle acceleration only: 1.25x at rest, up to 1.5x as the user scrolls.
  return 1.25 + scrollNorm * 0.25;
}

/** Scroll-driven Industry City opening sequence. */
export default function Hero() {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cinemaRef = useRef<Cinema | null>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tagCoreRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const railBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const finalRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bubbleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bubbleTextRefs = useRef<(HTMLDivElement | null)[]>([]);
  const problemVisualRef = useRef<HTMLDivElement>(null);
  const chaosVisualRef = useRef<HTMLDivElement>(null);
  const signalVisualRef = useRef<HTMLDivElement>(null);
  const signalPathRef = useRef<SVGPathElement>(null);

  function applyOverlay(t: number) {
    if (problemVisualRef.current) {
      const enter = ease(range(t, 0.015, 0.1));
      const exit = ease(range(t, 0.18, 0.27));
      const live = enter * (1 - exit);
      problemVisualRef.current.style.opacity = String(live);
      problemVisualRef.current.style.transform = `translateY(${((1 - enter) * 18 - exit * 26).toFixed(1)}px) scale(${(0.96 + enter * 0.04).toFixed(3)})`;
    }

    if (chaosVisualRef.current) {
      const enter = ease(range(t, 0.18, 0.29));
      const exit = ease(range(t, 0.49, 0.62));
      const live = enter * (1 - exit);
      chaosVisualRef.current.style.opacity = String(live);
      chaosVisualRef.current.style.transform = `translateY(${((1 - enter) * 28 - exit * 18).toFixed(1)}px) scale(${(0.94 + enter * 0.1).toFixed(3)})`;
    }

    if (signalVisualRef.current) {
      const enter = ease(range(t, 0.62, 0.73));
      const exit = ease(range(t, 0.82, 0.9));
      signalVisualRef.current.style.opacity = String(enter * (1 - exit));
      signalVisualRef.current.style.transform = `scale(${(0.94 + enter * 0.06).toFixed(3)})`;
      if (signalPathRef.current) {
        signalPathRef.current.style.strokeDashoffset = String((1 - enter) * 900);
      }
    }

    HERO_STORY_BEATS.forEach((b, i) => {
      const el = beatRefs.current[i];
      if (!el) return;
      const inn = ease(range(t, b.in[0], b.in[1]));
      const out = ease(range(t, b.out[0], b.out[1]));
      const live = inn * (1 - out);
      if (live <= 0.002) {
        el.style.opacity = "0";
        el.style.visibility = "hidden";
        return;
      }
      el.style.visibility = "visible";
      const span = clamp((t - b.in[0]) / (b.out[1] - b.in[0]), 0, 1);
      const y = (1 - inn) * 54 - span * 40 + out * -30;
      const scale = 0.94 + inn * 0.06 + out * 0.1;
      const blur = (1 - inn) * 9 + out * 13;
      el.style.opacity = String(live);
      el.style.filter = `blur(${blur.toFixed(2)}px)`;
      el.style.transform = `translateY(calc(-50% + ${y.toFixed(1)}px)) scale(${scale.toFixed(3)})`;
    });

    const cinema = cinemaRef.current;
    if (tagCoreRef.current && cinema) {
      const el = tagCoreRef.current;
      const L = cinema.labels.core;
      const lin = ease(range(t, 0.4, 0.48));
      const lout = ease(range(t, 0.52, 0.6));
      const lv = lin * (1 - lout);
      if (L && L.vis && lv > 0.002) {
        el.style.opacity = String(lv);
        el.style.transform = `translate(-50%,-50%) translate(${L.x.toFixed(1)}px,${L.y.toFixed(1)}px) scale(${(0.9 + lv * 0.1).toFixed(3)})`;
        el.style.filter = `blur(${((1 - lin) * 7 + lout * 10).toFixed(2)}px)`;
      } else {
        el.style.opacity = "0";
      }
    }

    const f0 = 0.84;
    finalRefs.current.forEach((el, k) => {
      if (!el) return;
      const fv = ease(range(t, f0 + k * 0.035, f0 + 0.1 + k * 0.035));
      el.style.opacity = String(fv);
      el.style.transform = `translateY(${((1 - fv) * 26).toFixed(1)}px)`;
    });

    if (railRef.current) railRef.current.style.opacity = t >= 0.04 && t < 0.98 ? "1" : "0";

    if (cinema) {
      HERO_PROBLEM_BUBBLES.forEach((_, i) => {
        const el = bubbleRefs.current[i];
        if (!el) return;
        const start = BUBBLE_START + i * BUBBLE_STAGGER;
        const end = start + BUBBLE_DURATION;
        const u = range(t, start, end);
        const active = t >= start - 0.01 && t <= end + 0.02;

        if (!active) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }

        // Three phases: fade/scale in at the district, HOLD there fully
        // readable, then travel the arc into the tower while shrinking.
        const travelU = range(u, BUBBLE_HOLD_END, 1);
        const posU = u <= BUBBLE_HOLD_END ? 1 : 1 - easeInOutCubic(travelU);
        const worldPos = arcPoint(i, posU);
        const projected = cinema.projectWorld(worldPos);
        if (!projected || !projected.vis) {
          el.style.opacity = "0";
          return;
        }

        const enter = smoothstep(range(u, 0, BUBBLE_ENTER_END));
        const exit = smoothstep(range(u, 0.93, 1));
        const opacity = enter * (1 - exit);
        const growScale = 0.8 + enter * 0.5; // grows up to 1.3 through enter + hold
        const scale = u <= BUBBLE_HOLD_END ? growScale : 1.3 - easeInOutCubic(travelU) * 1.0;

        el.style.opacity = String(opacity);
        el.style.pointerEvents = "none";
        el.style.transform = `translate3d(${projected.x.toFixed(1)}px, ${projected.y.toFixed(1)}px, 0) translate(-50%, -100%) translateY(-16px) scale(${scale.toFixed(3)})`;

        const textEl = bubbleTextRefs.current[i];
        if (textEl) textEl.style.opacity = String(1 - smoothstep(range(u, BUBBLE_HOLD_END, BUBBLE_HOLD_END + 0.12)));
      });
    }

    const act = t < 0.14 ? 0 : t < 0.38 ? 1 : t < 0.56 ? 2 : t < 0.8 ? 3 : 4;
    railBtnRefs.current.forEach((btn, i) => {
      if (btn) btn.dataset.on = i === act ? "1" : "0";
    });
  }

  useEffect(() => {
    if (!canvasRef.current) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cinema = new Cinema(canvasRef.current);
    cinemaRef.current = cinema;

    if (reduce) {
      cinema.render(1);
      applyOverlay(1);
      return () => cinema.destroy();
    }

    const render = (progress: number) => {
      const t = clamp(progress, 0, 1);
      cinema.render(t, clamp((t - 0.72) * 0.45, 0, 0.12));
      applyOverlay(t);
    };

    render(scrollYProgress.get());
    const unsubscribe = scrollYProgress.on("change", render);

    return () => {
      unsubscribe();
      cinema.destroy();
    };
  }, [scrollYProgress]);

  function seek(p: number) {
    const stage = stageRef.current;
    if (!stage) return;
    const start = stage.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(stage.offsetHeight - window.innerHeight, 0);
    window.scrollTo({ top: start + travel * p, behavior: "smooth" });
  }

  return (
    <section ref={stageRef} className="hero-stage snap-section relative" aria-label="ADRIG — Engineering Intelligent Systems">
      <div className="hero-stage__frame">
      <canvas ref={canvasRef} className="hero-canvas" aria-label="ADRIG intelligent business ecosystem, assembling automatically" />
      <div className="hero-scrim" aria-hidden="true" />

      <div ref={problemVisualRef} className="hero-problem-visual" aria-hidden="true">
        <svg viewBox="0 0 620 360" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M82 182H242C280 182 298 142 332 142H518" className="hero-problem-visual__route" />
          <path d="M82 182H242C280 182 298 222 332 222H518" className="hero-problem-visual__route hero-problem-visual__route--faint" />
          <circle cx="82" cy="182" r="18" className="hero-problem-visual__node" />
          <circle cx="82" cy="182" r="6" className="hero-problem-visual__core" />
          {[{ x: 332, y: 142 }, { x: 332, y: 222 }, { x: 518, y: 142 }, { x: 518, y: 222 }].map((point) => (
            <circle key={`${point.x}-${point.y}`} cx={point.x} cy={point.y} r="9" className="hero-problem-visual__fragment" />
          ))}
          <path d="M113 182H232" className="hero-problem-visual__signal" />
          <text x="52" y="242" className="hero-problem-visual__label">UNRESOLVED SIGNAL</text>
          <text x="454" y="112" className="hero-problem-visual__label">FRAGMENTED WORK</text>
        </svg>
      </div>

      <div ref={chaosVisualRef} className="hero-chaos-visual" aria-hidden="true">
        <svg viewBox="0 0 900 560" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M90 430C200 300 214 508 346 354S536 128 690 274S750 410 844 116" className="hero-chaos-visual__path"/>
          <path d="M52 176C154 252 236 134 338 216S500 408 606 310S714 130 850 214" className="hero-chaos-visual__path hero-chaos-visual__path--soft"/>
          <path d="M126 96L250 168M420 84L480 192M670 424L792 350M368 472L438 396" className="hero-chaos-visual__path hero-chaos-visual__path--soft"/>
          <g className="hero-chaos-visual__fragments">
            <circle cx="90" cy="430" r="14"/><circle cx="250" cy="168" r="11"/><circle cx="346" cy="354" r="18"/><circle cx="480" cy="192" r="11"/><circle cx="606" cy="310" r="15"/><circle cx="690" cy="274" r="19"/><circle cx="844" cy="116" r="13"/><circle cx="792" cy="350" r="10"/>
          </g>
          <g className="hero-chaos-visual__marks"><path d="M182 408h70M542 214h88M710 480h92M120 270h72"/><path d="M236 286v52M644 88v64M452 448v48"/></g>
        </svg>
      </div>

      <div ref={signalVisualRef} className="hero-signal-visual" aria-hidden="true">
        <svg viewBox="0 0 1200 450" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M62 346C230 346 236 156 410 156C594 156 604 290 768 290C914 290 960 118 1142 118" className="hero-signal-visual__base"/>
          <path ref={signalPathRef} d="M62 346C230 346 236 156 410 156C594 156 604 290 768 290C914 290 960 118 1142 118" className="hero-signal-visual__active"/>
          <circle cx="62" cy="346" r="15" className="hero-signal-visual__node"/><circle cx="410" cy="156" r="15" className="hero-signal-visual__node"/><circle cx="768" cy="290" r="15" className="hero-signal-visual__node"/><circle cx="1142" cy="118" r="24" className="hero-signal-visual__destination"/>
        </svg>
      </div>

      <div ref={tagCoreRef} className="hero-tag3d" aria-hidden="true">
        <div className="hero-tag3d__rule" />
        <div className="hero-tag3d__t">The Intelligent Business Core</div>
        <div className="hero-tag3d__h">Understanding before engineering.</div>
      </div>

      <div className="hero-type">
        <div className="shell">
          {HERO_STORY_BEATS.map((b, i) => (
            <div
              key={b.eyebrow}
              ref={(el) => {
                beatRefs.current[i] = el;
              }}
              className="hero-tb"
            >
              <div className="hero-tb__eyebrow">{b.eyebrow}</div>
              {b.heading && (
                <>
                  <h2>
                    {b.heading}
                    <b>{b.accent}</b>
                  </h2>
                  <p>{b.body}</p>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {HERO_PROBLEM_BUBBLES.map((b, i) => (
        <div
          key={b.label}
          ref={(el) => {
            bubbleRefs.current[i] = el;
          }}
          className="hero-bubble"
          aria-hidden="true"
          style={{ opacity: 0 }}
        >
          <span className="hero-bubble__label">{b.label}</span>
          <div
            className="hero-bubble__text"
            ref={(el) => {
              bubbleTextRefs.current[i] = el;
            }}
          >
            {b.text}
          </div>
        </div>
      ))}

      <div className="hero-final">
        <div className="shell">
          <div className="hero-final__in">
            <h1
              ref={(el) => {
                finalRefs.current[0] = el;
              }}
              style={{ opacity: 0 }}
            >
              {HERO_COPY.headline} <b>{HERO_COPY.headlineAccent}</b>
              <br />
              {HERO_COPY.headlineLine2}
            </h1>
            <p
              className="hero-final__sub"
              ref={(el) => {
                finalRefs.current[1] = el;
              }}
              style={{ opacity: 0 }}
            >
              {HERO_COPY.description}
            </p>
            <div
              className="hero-final__cta"
              ref={(el) => {
                finalRefs.current[2] = el;
              }}
              style={{ opacity: 0 }}
            >
              <Link className="hero-btn hero-btn--primary" href={HERO_COPY.primaryCta.href}>
                {HERO_COPY.primaryCta.label}
              </Link>
              <Link className="hero-btn hero-btn--secondary" href={HERO_COPY.secondaryCta.href}>
                {HERO_COPY.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <nav className="hero-rail" ref={railRef} aria-label="Story chapters" style={{ opacity: 0 }}>
        {CHAPTERS.map((c, i) => (
          <button
            key={c.label}
            type="button"
            data-on={i === 0 ? "1" : "0"}
            onClick={() => seek(c.p)}
            ref={(el) => {
              railBtnRefs.current[i] = el;
            }}
          >
            <span>{c.label}</span>
            <i />
          </button>
        ))}
      </nav>

      {/* Floating single-click / visual cue scroll down button */}
      <button
        type="button"
        onClick={() => {
          document.getElementById("adrig-story")?.scrollIntoView({ behavior: "smooth" });
        }}
        aria-label="Scroll down to Why ADRIG"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-slate-500 hover:text-[#0E5CEE] transition-all cursor-pointer group"
      >
        <span className="opacity-75 group-hover:opacity-100 transition-opacity">Scroll Down</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-bounce text-[#0E5CEE]"
        >
          <path d="M7 13l5 5 5-5" />
          <path d="M7 6l5 5 5-5" />
        </svg>
      </button>
      </div>
    </section>
  );
}
