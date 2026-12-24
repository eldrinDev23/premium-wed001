/**
 * OrnamentalSeparator — Gold decorative divider between sections
 */
export default function OrnamentalSeparator() {
  return (
    <div className="ornamental-sep">
      <svg
        width="60"
        height="24"
        viewBox="0 0 60 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M30 2C30 2 27 9 20 12C27 15 30 22 30 22C30 22 33 15 40 12C33 9 30 2 30 2Z"
          fill="var(--color-gold)"
          opacity="0.8"
        />
        <line x1="0" y1="12" x2="16" y2="12" stroke="var(--color-gold)" strokeWidth="0.8" opacity="0.5" />
        <line x1="44" y1="12" x2="60" y2="12" stroke="var(--color-gold)" strokeWidth="0.8" opacity="0.5" />
      </svg>
    </div>
  );
}
