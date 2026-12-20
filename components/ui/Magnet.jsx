"use client";

import { useRef } from "react";

export default function Magnet({
  children,
  className = "",
  strength = 0.22,
  maxOffset = 9,
}) {
  const ref = useRef(null);

  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse") return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    const x = Math.max(-maxOffset, Math.min(maxOffset, relX * strength));
    const y = Math.max(-maxOffset, Math.min(maxOffset, relY * strength));
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-block transition-transform duration-300 ease-out will-change-transform motion-reduce:transition-none ${className}`}
    >
      {children}
    </div>
  );
}
