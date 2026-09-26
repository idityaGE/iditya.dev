import { ReactNode } from "react";
import { cn } from "@/lib/utils";

const BentoGrid = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div className="mt-8">
      <div
        className={cn(
          "grid w-full auto-rows-auto grid-cols-3 gap-4 pt-4",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
};

export interface BentoCardProps {
  name: string;
  className: string;
  background: ReactNode;
  Icon: any;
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
      "group relative col-span-3 flex flex-col justify-start overflow-hidden bg-background border border-border",
      className,
    )}
  >
    {/* Card Header */}
    <div
      className={cn(
        "pointer-events-none z-10 flex gap-2 px-2.5 py-1.5 items-center w-full border-b bg-muted/70",
        isIconHidden && "hidden",
        makeAbsolute && "absolute",
      )}
    >
      <Icon className="h-3 w-3 text-muted-foreground" />
      <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
        {name}
      </h3>
    </div>
    <div className="flex-1">{background}</div>
  </div>
);

export { BentoCard, BentoGrid };
