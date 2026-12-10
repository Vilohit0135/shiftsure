// A highway guide sign: the one bold element in Shiftsure's design.
// It always answers the same question: where should I go right now?

export function SignArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <path
        d="M14 34 L32 16 M18 15 H33 V30"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function GuideSign({
  app,
  area,
  rate,
  basis,
  animate = false,
  className = "",
}: {
  app: string;
  area: string;
  rate: string;
  basis: string;
  animate?: boolean;
  className?: string;
}) {
  return (
    <div className={`guide-sign ${animate ? "sign-arrive" : ""} ${className}`}>
      <div className="guide-sign-inner flex gap-4 px-5 py-5 sm:px-7 sm:py-6">
        <SignArrow className="h-12 w-12 shrink-0 sm:h-16 sm:w-16" />
        <div className="min-w-0">
          <p className="text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">{app}</p>
          <p className="mt-2 text-2xl font-semibold leading-tight sm:text-3xl">{area}</p>
          <p className="mt-3 text-lg font-semibold leading-snug">{rate}</p>
          <p className="mt-1 text-sm leading-snug text-white/85">{basis}</p>
        </div>
      </div>
    </div>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-extrabold tracking-tight ${className}`}>
      <span className="guide-sign inline-block p-[3px]" aria-hidden="true">
        <span className="guide-sign-inner block h-5 w-5 border-2" />
      </span>
      Shiftsure
    </span>
  );
}
