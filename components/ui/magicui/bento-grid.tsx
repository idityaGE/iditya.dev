import type { ComponentType, ReactNode } from "react";
import { cn } from "@/lib/utils";

const BentoGrid = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "mt-10 grid w-full auto-rows-auto grid-cols-1 gap-6 px-6 sm:px-8",
        className,
      )}
    >
      {children}
    </div>
  );
};

export interface BentoCardProps {
  name: string;
  className: string;
  background: ReactNode;
  Icon: ComponentType<{ className?: string }>;
  isIconHidden?: boolean;
  makeAbsolute?: boolean;
}

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  isIconHidden = false,
  makeAbsolute = false,
}: BentoCardProps) => (
  <div
    key={name}
    className={cn(
      "relative col-span-1 flex flex-col justify-start overflow-hidden border bg-muted/20",
      className,
    )}
  >
    {/* Card Header */}
    <div
      className={cn(
        "pointer-events-none z-10 flex w-full items-center gap-2 border-b bg-muted/60 px-5 py-3.5",
        isIconHidden && "hidden",
        makeAbsolute && "absolute",
      )}
    >
      <Icon className="h-3.5 w-3.5 text-muted-foreground" />
      <h2 className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        {name}
      </h2>
    </div>
    <div className="flex-1">{background}</div>
  </div>
);

export { BentoCard, BentoGrid };
