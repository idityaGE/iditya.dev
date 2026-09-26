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
        "text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Green arrow accent marker used as list bullets and link indicators.
 * The signature green "→" that appears throughout the design.
 */
export function GreenArrow({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "text-green-500 text-xs font-mono flex-shrink-0",
        className,
      )}
    >
      →
    </span>
  );
}

/**
 * Tag/badge chip for tech stack, categories, and labels.
 * Zero border radius, monospace, muted background.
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
        "font-mono bg-muted border text-muted-foreground",
        sizeClasses,
        className,
      )}
    >
      {children}
    </span>
  );
}


/**
 * Pulsing green availability indicator dot.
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
        <span className="animate-ping absolute inline-flex h-full w-full bg-green-500 opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 bg-green-500" />
      </span>
    );
  }
  return (
    <span
      className={cn(
        "inline-block w-1.5 h-1.5 bg-green-500 animate-pulse",
        className,
      )}
    />
  );
}

