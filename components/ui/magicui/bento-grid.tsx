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
    <div
      className={cn(
        "mt-8 grid w-full auto-rows-auto grid-cols-1 gap-4",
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
      "relative col-span-1 flex flex-col justify-start overflow-hidden border bg-background",
      className,
    )}
  >
    {/* Card Header */}
    <div
      className={cn(
        "pointer-events-none z-10 flex w-full items-center gap-2 border-b bg-muted/70 px-3 py-2",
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
