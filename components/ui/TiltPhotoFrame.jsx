"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function TiltPhotoFrame({
  children,
  className = "",
  maxTilt = 4.2,
  scaleOnHover = 1.012,
}) {
  const frameRef = useRef(null);
  const rafRef = useRef(null);
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [transformStyle, setTransformStyle] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(media.matches && !reduced);
    update();
    media.addEventListener?.("change", update);
    return () => {
      media.removeEventListener?.("change", update);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [reduced]);

  const handlePointerMove = (e) => {
    if (!enabled || e.pointerType !== "mouse") return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rotateY = (px - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - py) * (maxTilt * 2);
      setTransformStyle(
        `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scaleOnHover}, ${scaleOnHover}, 1)`
      );
      setGlare({
        x: Number((px * 100).toFixed(1)),
        y: Number((py * 100).toFixed(1)),
        opacity: 0.12,
      });
    });
  };

  const handlePointerEnter = (e) => {
    if (!enabled || e.pointerType !== "mouse") return;
    setIsHovering(true);
  };

  const handlePointerLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setIsHovering(false);
    setTransformStyle(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    );
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={frameRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: enabled ? transformStyle : undefined,
        transformStyle: enabled ? "preserve-3d" : undefined,
        transition:
          enabled && isHovering
            ? "transform 120ms ease-out"
            : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`relative ${enabled ? "will-change-transform" : ""} ${className}`}
    >
      {children}

      {enabled ? (
        <div
          aria-hidden="true"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0) 62%)`,
            transition: "opacity 280ms ease",
          }}
          className="pointer-events-none absolute inset-0 z-20"
        />
      ) : null}
    </div>
  );
}
