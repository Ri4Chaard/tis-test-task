import React from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface Props {
  className?: string;
}

export const UserCardSkeleton: React.FC<Props> = ({ className }) => {
  return (
    <Skeleton
      className={cn("min-h-[490px] sm:min-h-[320px] h-full rounded-xl", className)}
    ></Skeleton>
  );
};
