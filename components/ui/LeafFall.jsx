import { useId } from "react";
import styles from "./LeafFall.module.css";

const LEAVES = [
  { left: "6%", size: 30, duration: 15.5, delay: -4, driftX: 85, swayX: 28, opacity: 0.92, blur: 0, variant: 0, grad: ["#FBE08B", "#D99538", "#975917"], rx: 46, ry: 54, rz: 28 },
  { left: "15%", size: 21, duration: 18.5, delay: -11, driftX: -52, swayX: 18, opacity: 0.72, blur: 0.7, variant: 1, grad: ["#9CC474", "#598343", "#2E4D22"], rx: 58, ry: -42, rz: -24 },
  { left: "24%", size: 34, duration: 12.5, delay: -2.5, driftX: 68, swayX: 34, opacity: 0.94, blur: 0, variant: 2, grad: ["#F7AC6A", "#D36932", "#8E3514"], rx: -44, ry: 62, rz: 36 },
  { left: "34%", size: 24, duration: 16.5, delay: -8.5, driftX: -66, swayX: 24, opacity: 0.85, blur: 0, variant: 0, grad: ["#F5D078", "#C88730", "#865114"], rx: 52, ry: -50, rz: -32 },
  { left: "44%", size: 20, duration: 19.5, delay: -14, driftX: 48, swayX: 16, opacity: 0.68, blur: 0.8, variant: 2, grad: ["#E8BD6C", "#AA752F", "#6C4415"], rx: 40, ry: 48, rz: 22 },
  { left: "54%", size: 29, duration: 14, delay: -5.5, driftX: 74, swayX: 30, opacity: 0.9, blur: 0, variant: 1, grad: ["#AAD07E", "#658F4B", "#375A28"], rx: -50, ry: 55, rz: 30 },
  { left: "64%", size: 35, duration: 11.8, delay: -1.2, driftX: -72, swayX: 36, opacity: 0.94, blur: 0, variant: 0, grad: ["#FDE084", "#DA9336", "#955515"], rx: 42, ry: -58, rz: -28 },
  { left: "73%", size: 22, duration: 17.5, delay: -9.8, driftX: 54, swayX: 20, opacity: 0.74, blur: 0.6, variant: 1, grad: ["#92BA6D", "#537B3E", "#2A471E"], rx: 60, ry: 44, rz: 26 },
  { left: "81%", size: 27, duration: 13.5, delay: -6.8, driftX: -58, swayX: 26, opacity: 0.88, blur: 0, variant: 2, grad: ["#F4A05C", "#CB5F2B", "#853113"], rx: -48, ry: -52, rz: -34 },
  { left: "89%", size: 31, duration: 15, delay: -12.5, driftX: 62, swayX: 28, opacity: 0.9, blur: 0, variant: 0, grad: ["#F7D57E", "#CC8932", "#8D5316"], rx: 48, ry: 56, rz: 24 },
  { left: "94%", size: 23, duration: 17, delay: -3.6, driftX: -46, swayX: 20, opacity: 0.76, blur: 0.5, variant: 1, grad: ["#A0C679", "#5E8646", "#325225"], rx: -54, ry: 46, rz: -20 },
  { left: "49%", size: 26, duration: 14.8, delay: -10.5, driftX: -64, swayX: 24, opacity: 0.86, blur: 0, variant: 2, grad: ["#EE9B59", "#BF5A2A", "#7C2D12"], rx: 44, ry: -60, rz: 30 },
];

/**
 * Botanical leaf SVGs (Peepal, Similipal Sal, Mango) with petiole stems,
 * half-blade midrib fold shading, and realistic venation.
 */
function BotanicalLeaf({ variant, gradId, grad }) {
  const [c1, c2, c3] = grad;

  if (variant === 1) {
    // Similipal Sal / Forest leaf (slightly curved, asymmetric serrated edge)
    return (
      <svg viewBox="0 0 40 58" fill="none" aria-hidden="true" className="h-auto w-full">
        <defs>
          <linearGradient id={gradId} x1="12%" y1="5%" x2="88%" y2="92%">
            <stop offset="0%" stopColor={c1} />
            <stop offset="52%" stopColor={c2} />
            <stop offset="100%" stopColor={c3} />
          </linearGradient>
        </defs>
        {/* Curved stem (petiole) */}
        <path
          d="M19.5 56.5c-.4-4.2.3-7.6 1.2-10.4"
          stroke={c3}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Leaf blade */}
        <path
          d="M20.8 46.5C11.2 44.6 5.5 34.4 6.6 22.8 7.6 12.2 13.8 4.8 21.8 1.5c5.8 5.2 11.4 13.4 11.6 24.4.2 11-5.6 19.6-12.6 20.6Z"
          fill={`url(#${gradId})`}
          stroke="rgba(255, 250, 232, 0.34)"
          strokeWidth="0.65"
        />
        {/* Fold shadow on right half of midrib for 3D depth */}
        <path
          d="M21.8 1.5C20.9 15.8 20.3 31 20.8 46.5c7-1 12.8-9.6 12.6-20.6C33.2 14.9 27.6 6.7 21.8 1.5Z"
          fill="rgba(8, 20, 12, 0.16)"
        />
        {/* Midrib + organic curved lateral veins */}
        <path
          d="M21.7 2.8c-.9 13.6-1.4 28.4-.9 43.2"
          stroke="rgba(255, 250, 232, 0.42)"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          d="M21.1 14c-4.2-1.8-7.4-4.6-9.4-8.2M21.2 23.2c-5.4-2.1-9.4-5.4-11.6-9.6M20.9 33.2c-5.2-1.9-9-4.9-11.1-8.8M21.3 15.2c4-1.6 6.9-4.2 8.8-7.6M21.1 25c4.8-1.9 8.2-4.8 10.2-8.8M20.9 35c4.1-1.7 7.1-4.3 9-7.8"
          stroke="rgba(255, 248, 224, 0.25)"
          strokeWidth="0.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 2) {
    // Slender curved Mango / Banyan breeze leaf
    return (
      <svg viewBox="0 0 46 56" fill="none" aria-hidden="true" className="h-auto w-full">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="10%" x2="100%" y2="90%">
            <stop offset="0%" stopColor={c1} />
            <stop offset="56%" stopColor={c2} />
            <stop offset="100%" stopColor={c3} />
          </linearGradient>
        </defs>
        <path
          d="M8.5 54c1.6-3.8 4-7 6.8-9.6"
          stroke={c3}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M15.2 44.5C9.4 37.8 9.2 26.2 15.5 16.4 21.8 6.6 32.4 2.1 40.8 2c-1.8 11.4-4.2 23.6-10.8 32.8-5.4 7.6-10.8 11.2-14.8 9.7Z"
          fill={`url(#${gradId})`}
          stroke="rgba(255, 248, 224, 0.34)"
          strokeWidth="0.65"
        />
        {/* Half-blade fold shadow */}
        <path
          d="M40.8 2C32 15.4 23.6 29.8 15.2 44.5c4 1.5 9.4-2.1 14.8-9.7C36.6 25.6 39 13.4 40.8 2Z"
          fill="rgba(18, 12, 8, 0.17)"
        />
        <path
          d="M39.5 3.6C31.2 16 23.2 29.6 15.5 44"
          stroke="rgba(255, 245, 225, 0.42)"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M32 13.6c-4.4.3-8.4-.7-11.6-2.9M26.8 22.8c-5 .4-9.2-.8-12.5-3.2M21.4 32.4c-4.4.4-8.1-.7-10.8-2.8M31.6 14.2c1.6 4 2 8.2 1.2 12.2M26.2 23.8c1.3 3.8 1.4 7.6.4 11.2"
          stroke="rgba(255, 242, 214, 0.24)"
          strokeWidth="0.68"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Sacred Odisha Peepal leaf (classic broad heart with long drip-tip)
  return (
    <svg viewBox="0 0 42 60" fill="none" aria-hidden="true" className="h-auto w-full">
      <defs>
        <linearGradient id={gradId} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="50%" stopColor={c2} />
          <stop offset="100%" stopColor={c3} />
        </linearGradient>
      </defs>
      {/* Petiole stem */}
      <path
        d="M21 58.2c.4-3.8-.2-7.2-1.1-10.2"
        stroke={c3}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Heart blade tapering into delicate drip-tip */}
      <path
        d="M20.2 48.2C10.5 47.2 4 38.6 4.4 28.4 4.8 17.5 14 11.2 18.8 3.2c.8-1.3 1.4-2.1 1.8-2.4.5.6 1.2 1.6 2 3 4.8 7.8 14.2 13.8 14.8 24.4.6 10.4-6 19-17.2 20Z"
        fill={`url(#${gradId})`}
        stroke="rgba(255, 250, 232, 0.36)"
        strokeWidth="0.65"
      />
      {/* Midrib crease shadow */}
      <path
        d="M20.6.8C20.4 16.5 20.2 32.4 20.2 48.2c11.2-1 17.8-9.6 17.2-20C36.8 17.6 27.4 11.6 22.6 3.8c-.8-1.4-1.5-2.4-2-3Z"
        fill="rgba(16, 14, 8, 0.15)"
      />
      <path
        d="M20.6 2.8c-.2 14.8-.4 29.8-.4 45"
        stroke="rgba(255, 250, 230, 0.45)"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      <path
        d="M20.4 17c-4.4-1.8-7.8-4.8-9.8-8.6M20.3 26.8c-5.8-2.1-10.2-5.6-12.5-9.8M20.2 36.8c-5.4-1.8-9.4-4.8-11.6-8.4M20.4 17.2c4.4-1.8 7.8-4.8 9.8-8.6M20.3 27c5.8-2.1 10.2-5.6 12.5-9.8M20.2 37c5.4-1.8 9.4-4.8 11.6-8.4"
        stroke="rgba(255, 248, 224, 0.25)"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function LeafFall({ count = 12, className = "" }) {
  const uid = useId().replace(/:/g, "");
  const leaves = LEAVES.slice(0, Math.max(0, Math.min(count, LEAVES.length)));

  return (
    <div
      aria-hidden="true"
      className={`${styles.root} pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {leaves.map((leaf, index) => (
        <span
          key={index}
          className={styles.leaf}
          style={{
            left: leaf.left,
            "--leaf-size": `${leaf.size}px`,
            "--leaf-duration": `${leaf.duration}s`,
            "--leaf-delay": `${leaf.delay}s`,
            "--leaf-drift-x": `${leaf.driftX}px`,
            "--leaf-sway-x": `${leaf.swayX}px`,
            "--leaf-opacity": leaf.opacity,
            "--leaf-blur": `${leaf.blur}px`,
            "--leaf-rx": `${leaf.rx}deg`,
            "--leaf-ry": `${leaf.ry}deg`,
            "--leaf-rz": `${leaf.rz}deg`,
          }}
        >
          <span className={styles.flutter}>
            <BotanicalLeaf
              variant={leaf.variant}
              gradId={`odisha-leaf-${uid}-${index}`}
              grad={leaf.grad}
            />
          </span>
        </span>
      ))}
    </div>
  );
}
