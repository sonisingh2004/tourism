"use client";

import { useEffect, useState } from "react";
import styles from "./IntroLoader.module.css";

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
      className={`h-20 w-20 text-brand-gold-bright sm:h-24 sm:w-24 ${styles.crest}`}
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
        className={styles.rim}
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
          className={styles.spoke}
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
      className={`intro-loader ${styles.root}`}
      data-phase={phase}
      role="status"
      aria-label="Opening Odisha Vacations"
      onClick={() => setPhase((prev) => (prev === "enter" ? "exit" : prev))}
    >
      {/* Dual split theater shutters */}
      <div aria-hidden="true" className={`${styles.curtain} ${styles.curtainTop}`} />
      <div aria-hidden="true" className={`${styles.curtain} ${styles.curtainBottom}`} />

      {/* Center sunlit horizon seam flare during curtain open */}
      <div aria-hidden="true" className={styles.seam} />

      {/* Atmospheric aurora + faint Konark mandala watermark + perspective grid */}
      <div aria-hidden="true" className={styles.backdrop}>
        <div className={`${styles.glow} ${styles.glowGold}`} />
        <div className={`${styles.glow} ${styles.glowTeal}`} />
        <div className={styles.grid} />
        <div className={styles.halo} />
      </div>

      {/* Centerpiece */}
      <div className={styles.content}>
        <div className={styles.mark}>
          <span aria-hidden="true" className={styles.ring} />
          <span aria-hidden="true" className={`${styles.ring} ${styles.ringReverse}`} />
          <AnimatedKonarkCrest />
        </div>

        <p className={styles.eyebrow}>
          <span>20.2961° N</span>
          <span aria-hidden="true" className={styles.dot} />
          <span>85.8245° E</span>
        </p>

        <h1 className={styles.title}>
          {TITLE_WORDS.map((word, idx) => (
            <span key={word} className={styles.wordMask}>
              <span
                className={`${styles.word} ${idx === 1 ? styles.wordAccent : ""}`}
                style={{ animationDelay: `${0.2 + idx * 0.14}s` }}
              >
                {word}
              </span>
              {idx === 0 ? "\u00A0" : null}
            </span>
          ))}
        </h1>

        <p className={styles.tagline}>India&apos;s Best Kept Secret</p>

        <div className={styles.progressWrap} aria-hidden="true">
          <span
            className={styles.progressBar}
            style={{ transform: `scaleX(${Math.max(0.04, progress / 100)})` }}
          />
        </div>
      </div>

      {/* Corner editorial metadata */}
      <div className={styles.place}>
        <span className={styles.placeBadge}>KONARK · PURI · CHILIKA · SIMILIPAL</span>
      </div>

      <div className={styles.counter} aria-hidden="true">
        <span>{String(progress).padStart(2, "0")}</span>
        <span className={styles.counterPct}>%</span>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          setPhase((prev) => (prev === "enter" ? "exit" : prev));
        }}
        className={styles.skip}
      >
        Skip intro
      </button>
    </div>
  );
}
