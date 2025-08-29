import React, { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

interface Props {
  className?: string;
}

export const Grid: React.FC<PropsWithChildren<Props>> = ({
  className,
  children,
}) => {
  return (
    <div className={cn("grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4", className)}>
      {children}
    </div>
  );
};
