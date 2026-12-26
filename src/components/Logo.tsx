export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Mohamed Abayazid">
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="rgb(var(--logo-bg))" />
        <g transform="translate(0 3)" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 49L18 33.25L25 45.5L39 21L55 49" stroke="rgb(var(--logo-line))" strokeWidth="5.5" />
          <path d="M35.5 40H42.5" stroke="rgb(var(--logo-signal))" strokeWidth="4.5" />
          <circle cx="39" cy="10" r="4.25" fill="rgb(var(--logo-signal))" />
        </g>
      </svg>
      <span className="hidden font-bold tracking-tight sm:inline lg:hidden xl:inline">Mohamed Abayazid</span>
    </span>
  );
}
