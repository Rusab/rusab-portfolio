/** Decorative top seen from above. Stays still for people who prefer reduced motion. */
export default function SpinningTop({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`motion-safe:animate-[spin_1.2s_linear_infinite] ${className}`}>
      <circle cx="50" cy="50" r="38" fill="#0A0A0A" stroke="var(--color-blue-800, #1e40af)" strokeWidth="3" />
      {[0, 120, 240].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 50 50)`}>
          <path d="M50 4 C70 4 86 16 92 34 L74 40 C69 29 61 23 50 23 Z" fill="var(--color-blue-500, #3b82f6)" />
          <path d="M50 11 C64 11 75 18 82 30 L75 33 C69 24 61 19 50 18 Z" fill="var(--color-cyan-300, #67e8f9)" />
        </g>
      ))}
      <circle cx="50" cy="50" r="17" fill="#050505" stroke="#f97316" strokeWidth="4" />
      <path d="M50 39 L60 56 H40 Z" fill="#f97316" />
    </svg>
  );
}
