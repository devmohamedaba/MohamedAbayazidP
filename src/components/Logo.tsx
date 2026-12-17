export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Mohamed Abayazid">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" role="img" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="rgb(var(--accent))" />
        <path
          d="M9 28V13l7 9 7-9v15M27 13h4m-4 7h4m-4 8h4"
          fill="none"
          stroke="rgb(var(--on-accent))"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="hidden font-bold tracking-tight sm:inline lg:hidden xl:inline">Mohamed Abayazid</span>
    </span>
  );
}
