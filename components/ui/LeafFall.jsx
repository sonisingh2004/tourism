import styles from "./LeafFall.module.css";

const LEAVES = [
  { left: "5%", size: 22, duration: 14, delay: -3, drift: 64, rotate: 220, opacity: 0.72, color: "#7FB8AE", variant: 0, blur: 0 },
  { left: "11%", size: 15, duration: 11.5, delay: -8, drift: -42, rotate: 280, opacity: 0.55, color: "#C4A05E", variant: 1, blur: 0 },
  { left: "19%", size: 26, duration: 16, delay: -11, drift: 56, rotate: 180, opacity: 0.62, color: "#527B78", variant: 2, blur: 1.1 },
  { left: "28%", size: 17, duration: 12.5, delay: -1.5, drift: 48, rotate: 300, opacity: 0.6, color: "#D5A35D", variant: 0, blur: 0 },
  { left: "37%", size: 14, duration: 10.5, delay: -6, drift: -50, rotate: 240, opacity: 0.5, color: "#88C0B6", variant: 1, blur: 0 },
  { left: "46%", size: 20, duration: 15, delay: -12.5, drift: 70, rotate: 200, opacity: 0.56, color: "#C9714B", variant: 2, blur: 0 },
  { left: "55%", size: 16, duration: 13, delay: -4.5, drift: -38, rotate: 320, opacity: 0.54, color: "#7FB8AE", variant: 0, blur: 0 },
  { left: "64%", size: 24, duration: 17, delay: -9.5, drift: 62, rotate: 210, opacity: 0.68, color: "#E0BE7E", variant: 1, blur: 0 },
  { left: "73%", size: 18, duration: 12, delay: -2, drift: -56, rotate: 270, opacity: 0.6, color: "#5D928E", variant: 2, blur: 0 },
  { left: "81%", size: 15, duration: 11, delay: -7, drift: 44, rotate: 250, opacity: 0.62, color: "#D9A45B", variant: 0, blur: 0 },
  { left: "88%", size: 25, duration: 15.5, delay: -13, drift: -60, rotate: 190, opacity: 0.64, color: "#7FB8AE", variant: 1, blur: 0.8 },
  { left: "94%", size: 19, duration: 13.5, delay: -5, drift: 42, rotate: 310, opacity: 0.58, color: "#C9714B", variant: 2, blur: 0 },
];

function LeafShape({ variant }) {
  if (variant === 1) {
    return (
      <svg viewBox="0 0 32 42" fill="none" aria-hidden="true" className="h-auto w-full">
        <path
          d="M16 1.8C8.6 9.3 4 18 4 26.8 4 35.3 9.4 41 16 41s12-5.7 12-14.2C28 18 23.4 9.3 16 1.8Z"
          fill="currentColor"
        />
        <path
          d="M16 4v35M16 14.5c-2.8-1.5-4.7-3.7-5.7-6.1M16 14.5c2.8-1.5 4.7-3.7 5.7-6.1M16 23.5c-3.3-1.5-5.6-3.8-6.7-6.6M16 23.5c3.3-1.5 5.6-3.8 6.7-6.6"
          stroke="rgba(255,255,255,0.32)"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg viewBox="0 0 38 38" fill="none" aria-hidden="true" className="h-auto w-full">
        <path
          d="M33.5 5.5C20 4.5 9.5 10 5.2 19.6c-3.5 7.8.6 13.4 6.6 13.1 12.4-.6 19.8-12 21.7-27.2Z"
          fill="currentColor"
        />
        <path
          d="M31.5 7.8C21.8 14 13.9 21.8 8.2 30.6M22.8 14.2c2.6 0 5.1-.7 7.2-2M18.6 18.7c-.4 2.6 0 5.1 1 7.2"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 26 44" fill="none" aria-hidden="true" className="h-auto w-full">
      <path
        d="M13 1.8C7.3 10 3 19.5 3 28.2 3 36.3 7.4 42 13 42s10-5.7 10-13.8C23 19.5 18.7 10 13 1.8Z"
        fill="currentColor"
      />
      <path
        d="M13 3.8v36.4M13 15c-2.1-1.6-3.4-3.8-4-6.3M13 15c2.1-1.6 3.4-3.8 4-6.3M13 24.5c-2.4-1.6-4.1-3.9-4.9-6.7M13 24.5c2.4-1.6 4.1-3.9 4.9-6.7"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function LeafFall({ count = 12, className = "" }) {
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
            color: leaf.color,
            "--leaf-size": `${leaf.size}px`,
            "--leaf-duration": `${leaf.duration}s`,
            "--leaf-delay": `${leaf.delay}s`,
            "--leaf-drift": `${leaf.drift}px`,
            "--leaf-rotate": `${leaf.rotate}deg`,
            "--leaf-opacity": leaf.opacity,
            "--leaf-blur": `${leaf.blur}px`,
          }}
        >
          <span className={styles.sway}>
            <LeafShape variant={leaf.variant} />
          </span>
        </span>
      ))}
    </div>
  );
}
