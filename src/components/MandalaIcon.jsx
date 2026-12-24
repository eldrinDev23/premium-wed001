/**
 * Mandala SVG — Reusable decorative element inspired by Kerala temple art
 */
export default function MandalaIcon({ size = 180, className = "" }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 500 500"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g
        fill="none"
        stroke="var(--color-gold)"
        strokeWidth="0.6"
        opacity="0.35"
        transform="translate(250, 250)"
      >
        <circle r="40" strokeDasharray="3, 3" />
        <circle r="80" />
        <circle r="120" strokeDasharray="6, 4" />
        <circle r="160" />
        <circle r="200" strokeDasharray="2, 6" />
        <circle r="240" />
        {/* Petals */}
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={`petal-${i}`}
            d="M 0,-240 Q 15,-120 0,0 Q -15,-120 0,-240 Z"
            transform={`rotate(${i * 30})`}
          />
        ))}
        {/* Inner dots */}
        {Array.from({ length: 12 }, (_, i) => (
          <circle
            key={`dot-inner-${i}`}
            cx="0"
            cy="-80"
            r="3.5"
            fill="var(--color-gold)"
            transform={`rotate(${i * 30})`}
          />
        ))}
        {/* Outer dots */}
        {Array.from({ length: 8 }, (_, i) => (
          <circle
            key={`dot-outer-${i}`}
            cx="0"
            cy="-160"
            r="4.5"
            fill="var(--color-gold)"
            transform={`rotate(${i * 45})`}
          />
        ))}
      </g>
    </svg>
  );
}
