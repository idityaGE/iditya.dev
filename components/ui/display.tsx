import { cn } from "@/lib/utils";

/**
 * Compact label for sections and grouped metadata.
 */
export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "text-[11px] font-medium uppercase tracking-wider text-muted-foreground",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Compact brand marker used for bullets and short labels.
 */
export function AccentMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-1.5 shrink-0 bg-brand",
        className,
      )}
    />
  );
}

/**
 * Tag/badge chip for tech stack, categories, and labels.
 *
 * @param size - "xs" (8px, compact padding), "sm" (9px), "md" (10px, default)
 */
export function Tag({
  children,
  size = "md",
  className,
}: {
  children: React.ReactNode;
  size?: "xs" | "sm" | "md";
  className?: string;
}) {
  const sizeClasses = {
    xs: "px-1.5 py-0.5 text-xs",
    sm: "px-1.5 py-0.5 text-xs",
    md: "px-2 py-0.5 text-xs",
  }[size];

  return (
    <span
      className={cn(
        "border bg-muted font-sans text-muted-foreground",
        sizeClasses,
        className,
      )}
    >
      {children}
    </span>
  );
}


/**
 * Pulsing brand-color availability indicator dot.
 *
 * @param ping - true uses double-element ping animation (larger visual),
 *               false uses simple pulse (compact)
 */
export function AvailabilityDot({
  ping = false,
  className,
}: {
  ping?: boolean;
  className?: string;
}) {
  if (ping) {
    return (
      <span className={cn("relative flex h-1.5 w-1.5", className)}>
        <span className="animate-ping absolute inline-flex h-full w-full bg-brand opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 bg-brand" />
      </span>
    );
  }
  return (
    <span
      className={cn(
        "inline-block w-1.5 h-1.5 bg-brand animate-pulse",
        className,
      )}
    />
  );
}

