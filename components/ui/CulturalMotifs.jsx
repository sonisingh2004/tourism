export function KonarkWheelWatermark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="120" cy="120" r="112" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="120" cy="120" r="96" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 4" />
      <circle cx="120" cy="120" r="32" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="120" cy="120" r="12" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.2" />
      {Array.from({ length: 16 }).map((_, idx) => {
        const angle = idx * 22.5;
        const isMajor = idx % 2 === 0;
        return (
          <g key={angle} transform={`rotate(${angle} 120 120)`}>
            <line
              x1="120"
              y1="32"
              x2="120"
              y2={isMajor ? "112" : "96"}
              stroke="currentColor"
              strokeWidth={isMajor ? "1.6" : "0.9"}
              transform="translate(0, -100)"
            />
            <circle
              cx="120"
              cy={isMajor ? "14" : "24"}
              r={isMajor ? "4" : "2.2"}
              stroke="currentColor"
              strokeWidth="1"
            />
          </g>
        );
      })}
    </svg>
  );
}

export function KalingaBorderDivider({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`flex w-full items-center justify-center gap-3 overflow-hidden ${className}`}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-brand-gold/40 to-brand-gold/60" />
      <svg viewBox="0 0 120 16" className="h-3.5 w-28 shrink-0 text-brand-primary">
        <path
          d="M0 8 H38 L46 2 L54 8 L60 1 L66 8 L74 2 L82 8 H120"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <polygon points="60,4 64,8 60,12 56,8" fill="#C2955B" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-brand-gold/40 to-brand-gold/60" />
    </div>
  );
}
