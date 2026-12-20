export default function BrandMark({ className = "h-9 w-9" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <circle
        cx="24"
        cy="24"
        r="21"
        stroke="currentColor"
        strokeWidth="1.3"
        opacity="0.7"
      />
      <circle
        cx="24"
        cy="24"
        r="16"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="2.5 3.5"
        opacity="0.55"
      />
      <circle cx="24" cy="24" r="5" fill="currentColor" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, index) => (
        <line
          key={angle}
          x1="24"
          y1="5.5"
          x2="24"
          y2={index % 2 === 0 ? "15.5" : "13"}
          stroke="currentColor"
          strokeWidth={index % 2 === 0 ? "1.6" : "1.1"}
          strokeLinecap="round"
          transform={`rotate(${angle} 24 24)`}
        />
      ))}
    </svg>
  );
}
