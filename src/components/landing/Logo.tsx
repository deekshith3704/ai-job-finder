export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4b5fd" />
          <stop offset="0.55" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
        <filter id="logo-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        filter="url(#logo-glow)"
        fill="url(#logo-g)"
        d="M20 2c1.2 8.6 4.6 13.3 16 18-11.4 4.7-14.8 9.4-16 18-1.2-8.6-4.6-13.3-16-18 11.4-4.7 14.8-9.4 16-18Z"
      />
      <path fill="#a78bfa" d="M33 3c.4 2.4 1.3 3.4 4 4.5-2.7 1.1-3.6 2.1-4 4.5-.4-2.4-1.3-3.4-4-4.5 2.7-1.1 3.6-2.1 4-4.5Z" />
    </svg>
  );
}
