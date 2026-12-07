/**
 * Society mark: an open door (stepping through, stepping out, or simply
 * looking in), set on the society's navy tile with an amber threshold.
 *
 * Door artwork: Lucide "door-open" icon (https://lucide.dev/icons/door-open),
 * ISC Licence, © Lucide Contributors. The same mark is used as the favicon
 * (src/app/icon.svg), so keep the two in sync if you change it.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="10" fill="#002147" />
      <g
        transform="translate(8 8)"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Door frame and open leaf */}
        <path d="M10 3H7a2 2 0 0 0-2 2v16" stroke="#FAF9F6" />
        <path
          d="M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"
          stroke="#FAF9F6"
        />
        {/* Threshold and handle */}
        <path d="M10 21H2" stroke="#D97706" />
        <path d="M22 21h-3" stroke="#D97706" />
        <path d="M14 12h.01" stroke="#D97706" strokeWidth="2.6" />
      </g>
    </svg>
  );
}
