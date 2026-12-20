"use client";

import { useEffect, useState } from "react";
import BrandMark from "@/components/ui/BrandMark";

const STORAGE_KEY = "ov-intro-seen";
const ENTER_MS = 1080;
const EXIT_MS = 820;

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

export default function IntroLoader() {
  const [phase, setPhase] = useState(() =>
    introCompletedInSession ? "done" : "enter"
  );

  // Skip immediately (before paint, via timeout) on repeat visits or reduced motion.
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

  // Lock scrolling while the intro is on screen.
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
      const exitTimer = window.setTimeout(() => setPhase("exit"), ENTER_MS);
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
      <div aria-hidden="true" className="intro-loader__glow intro-loader__glow--gold" />
      <div aria-hidden="true" className="intro-loader__glow intro-loader__glow--teal" />
      <div aria-hidden="true" className="intro-loader__grid" />

      <div className="intro-loader__content">
        <div className="intro-loader__mark">
          <span aria-hidden="true" className="intro-loader__ring" />
          <BrandMark className="h-16 w-16 text-brand-gold-bright sm:h-20 sm:w-20" />
        </div>

        <p className="intro-loader__title">Odisha Vacations</p>
        <p className="intro-loader__tagline">India&apos;s Best Kept Secret</p>
        <div aria-hidden="true" className="intro-loader__line" />
      </div>

      <p className="intro-loader__place">ODISHA · INDIA</p>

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
