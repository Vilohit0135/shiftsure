// Visual building blocks for the landing page, all drawn from road furniture.

/** A green mile-marker post: a number on a narrow sign, used for the evidence. */
export function MileMarker({ value, unit }: { value: string; unit?: string }) {
  return (
    <div className="guide-sign w-[6.75rem] shrink-0 self-start p-[4px]" aria-hidden="true">
      <div className="guide-sign-inner flex min-h-[6.5rem] flex-col items-center justify-center border-[2.5px] px-1 py-3 text-center">
        <span className="whitespace-nowrap text-[1.6rem] font-extrabold leading-none tracking-tight">{value}</span>
        {unit && <span className="mt-1 text-sm font-semibold leading-none">{unit}</span>}
      </div>
    </div>
  );
}

/** An asphalt strip with a dashed centre line, used once to divide the page. */
export function RoadStrip({ children }: { children?: React.ReactNode }) {
  return (
    <div className="bg-asphalt pt-[22px]">
      <div
        className="h-[6px]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to right, var(--color-lane) 0 44px, var(--color-asphalt) 44px 76px)",
        }}
        aria-hidden="true"
      />
      {children ? (
        <div className="mx-auto w-full max-w-6xl px-5 py-6 text-paint sm:px-8">{children}</div>
      ) : (
        <div className="h-[22px]" aria-hidden="true" />
      )}
    </div>
  );
}

/** Two posts under the hero sign, so it reads as an overhead gantry. */
export function Posts() {
  return (
    <div className="flex justify-between px-[18%]" aria-hidden="true">
      <span className="h-20 w-3 rounded-b-sm bg-asphalt-soft" />
      <span className="h-20 w-3 rounded-b-sm bg-asphalt-soft" />
    </div>
  );
}

export function Check({ ok }: { ok: boolean | "partial" }) {
  if (ok === true)
    return (
      <span className="inline-flex items-center gap-2 font-semibold text-sign-dark">
        <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
          <path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
        Yes
      </span>
    );
  if (ok === "partial")
    return (
      <span className="inline-flex items-center gap-2 font-semibold">
        <span className="h-2.5 w-2.5 rounded-full bg-lane" aria-hidden="true" />
        Later
      </span>
    );
  return (
    <span className="inline-flex items-center gap-2 text-asphalt-soft">
      <span className="h-[3px] w-3 bg-asphalt-soft" aria-hidden="true" />
      None found
    </span>
  );
}
