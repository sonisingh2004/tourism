"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "ov-intro-seen";
const ENTER_MS = 1480;
const EXIT_MS = 780;

const TITLE_WORDS = ["Odisha", "Vacations"];
const SPOKE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

// Module flag avoids replaying the intro on client-side route changes.
let introCompletedInSession = false;

function shouldSkipIntro() {
  if (typeof window === "undefined") return false;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function AnimatedKonarkCrest() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="intro-loader__crest h-20 w-20 text-brand-gold-bright sm:h-24 sm:w-24"
    >
      {/* Outer drawn rim */}
      <circle
        cx="32"
        cy="32"
        r="27"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="170"
        strokeDashoffset="170"
        className="intro-loader__rim"
      />
      {/* Dashed inner mandala track */}
      <circle
        cx="32"
        cy="32"
        r="20.5"
        stroke="#FBBF24"
        strokeWidth="0.95"
        strokeDasharray="2.5 4"
        opacity="0.72"
      />
      {/* 8 sun spokes radiating outward */}
      {SPOKE_ANGLES.map((angle, idx) => (
        <line
          key={angle}
          x1="32"
          y1="7"
          x2="32"
          y2={idx % 2 === 0 ? "21" : "17"}
          stroke={idx % 2 === 0 ? "#FCD34D" : "#FB923C"}
          strokeWidth={idx % 2 === 0 ? "1.65" : "1.15"}
          strokeLinecap="round"
          transform={`rotate(${angle} 32 32)`}
          strokeDasharray="18"
          strokeDashoffset="18"
          className="intro-loader__spoke"
          style={{ animationDelay: `${0.16 + idx * 0.045}s` }}
        />
      ))}
      {/* Glowing solar core */}
      <circle cx="32" cy="32" r="6.2" fill="url(#intro-sun-core)" />
      <circle
        cx="32"
        cy="32"
        r="9.5"
        stroke="#FCD34D"
        strokeWidth="0.9"
        opacity="0.55"
      />
      <defs>
        <radialGradient id="intro-sun-core" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 32) scale(7)">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="55%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#E85D22" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export default function IntroLoader() {
  const [phase, setPhase] = useState(() =>
    introCompletedInSession ? "done" : "enter"
  );
  const [progress, setProgress] = useState(0);

  // Skip immediately on repeat visits or reduced motion.
  useEffect(() => {
    if (phase === "enter" && shouldSkipIntro()) {
      const timer = window.setTimeout(() => {
        introCompletedInSession = true;
        setPhase("done");
      }, 0);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [phase]);

  // Smooth cinematic progress counter (0 -> 100) while entering.
  useEffect(() => {
    if (phase !== "enter" || shouldSkipIntro()) return undefined;
    let raf;
    const start = performance.now();
    const duration = ENTER_MS - 140;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // Fast start, graceful ease-out finish
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  // Lock scrolling while the intro is visible.
  useEffect(() => {
    if (phase === "done") return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  // Timeline + keyboard skip.
  useEffect(() => {
    if (phase === "enter") {
      const exitTimer = window.setTimeout(() => {
        setProgress(100);
        setPhase("exit");
      }, ENTER_MS);
      const onKeyDown = (event) => {
        if (event.key === "Escape" || event.key === "Enter") {
          setPhase((prev) => (prev === "enter" ? "exit" : prev));
        }
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        window.clearTimeout(exitTimer);
        window.removeEventListener("keydown", onKeyDown);
      };
    }

    if (phase === "exit") {
      const doneTimer = window.setTimeout(() => {
        introCompletedInSession = true;
        try {
          window.sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          // Storage can be blocked in private contexts; intro still completes.
        }
        setPhase("done");
      }, EXIT_MS);
      return () => window.clearTimeout(doneTimer);
    }

    return undefined;
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className="intro-loader"
      data-phase={phase}
      role="status"
      aria-label="Opening Odisha Vacations"
      onClick={() => setPhase((prev) => (prev === "enter" ? "exit" : prev))}
    >
      {/* Dual split theater shutters */}
      <div aria-hidden="true" className="intro-loader__curtain intro-loader__curtain--top" />
      <div aria-hidden="true" className="intro-loader__curtain intro-loader__curtain--bottom" />

      {/* Center sunlit horizon seam flare during curtain open */}
      <div aria-hidden="true" className="intro-loader__seam" />

      {/* Atmospheric aurora + faint Konark mandala watermark + perspective grid */}
      <div aria-hidden="true" className="intro-loader__backdrop">
        <div className="intro-loader__glow intro-loader__glow--gold" />
        <div className="intro-loader__glow intro-loader__glow--teal" />
        <div className="intro-loader__grid" />
        <div className="intro-loader__halo" />
      </div>

      {/* Centerpiece */}
      <div className="intro-loader__content">
        <div className="intro-loader__mark">
          <span aria-hidden="true" className="intro-loader__ring" />
          <span aria-hidden="true" className="intro-loader__ring intro-loader__ring--reverse" />
          <AnimatedKonarkCrest />
        </div>

        <p className="intro-loader__eyebrow">
          <span>20.2961° N</span>
          <span aria-hidden="true" className="intro-loader__dot" />
          <span>85.8245° E</span>
        </p>

        <h1 className="intro-loader__title">
          {TITLE_WORDS.map((word, idx) => (
            <span key={word} className="intro-loader__word-mask">
              <span
                className={`intro-loader__word ${idx === 1 ? "intro-loader__word--accent" : ""}`}
                style={{ animationDelay: `${0.2 + idx * 0.14}s` }}
              >
                {word}
              </span>
              {idx === 0 ? "\u00A0" : null}
            </span>
          ))}
        </h1>

        <p className="intro-loader__tagline">India&apos;s Best Kept Secret</p>

        <div className="intro-loader__progress-wrap" aria-hidden="true">
          <span
            className="intro-loader__progress-bar"
            style={{ transform: `scaleX(${Math.max(0.04, progress / 100)})` }}
          />
        </div>
      </div>

      {/* Corner editorial metadata */}
      <div className="intro-loader__place">
        <span className="intro-loader__place-badge">KONARK · PURI · CHILIKA · SIMILIPAL</span>
      </div>

      <div className="intro-loader__counter" aria-hidden="true">
        <span>{String(progress).padStart(2, "0")}</span>
        <span className="intro-loader__counter-pct">%</span>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          setPhase((prev) => (prev === "enter" ? "exit" : prev));
        }}
        className="intro-loader__skip"
      >
        Skip intro
      </button>
    </div>
  );
}
