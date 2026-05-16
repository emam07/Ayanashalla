export default function Logo({ variant = "full", className = "" }) {
  if (variant === "mark") return <LogoMark className={className} />;
  if (variant === "wordmark") return <LogoWordmark className={className} />;
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-6 w-6" />
      <LogoWordmark className="text-lg" />
    </span>
  );
}

function LogoMark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="miter"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 40 L50 12 L85 40 L85 88 L15 88 Z" />
      <path d="M42 88 L42 62 L58 62 L58 88" />
    </svg>
  );
}

function LogoWordmark({ className = "" }) {
  return (
    <span className={`font-display lowercase tracking-tight ${className}`}>
      ayaanashala
    </span>
  );
}
