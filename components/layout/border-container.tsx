import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface BorderContainerProps {
  children: ReactNode;
  className?: string;
}

export const BorderContainer = ({
  children,
  className,
}: BorderContainerProps) => {
  return (
    <div
      className={cn(
        "mx-auto min-h-screen max-w-3xl overflow-hidden border-x border-b bg-background shadow-sm",
        className,
      )}
    >
      {children}
    </div>
  );
};
