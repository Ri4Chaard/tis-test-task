import React from "react";
import { cn } from "@/lib/utils";

interface Props {
  className?: string;
  text: string;
}

export const PageTitle: React.FC<Props> = ({ className, text }) => {
  return <h1 className={cn("text-3xl md:text-4xl xl:text-6xl font-bold", className)}>{text}</h1>;
};
