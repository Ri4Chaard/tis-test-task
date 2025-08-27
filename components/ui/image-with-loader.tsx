import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "./skeleton";
import Image from "next/image";

interface Props {
  className?: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const ImageWithLoader: React.FC<Props> = ({
  className,
  src,
  alt,
  width = 32,
  height = 32,
}) => {
  const [isImageLoading, setIsImageLoading] = useState(true);

  return (
    <div className={cn(`relative w-${width / 4} h-${height / 4}`, className)}>
      {isImageLoading && <Skeleton className="absolute inset-0 rounded-full" />}
      <Image
        className={
          isImageLoading ? "opacity-0" : "opacity-100 bg-gray-300 rounded-full"
        }
        width={width}
        height={height}
        src={src}
        alt={alt}
        onLoadingComplete={() => setIsImageLoading(false)}
      />
    </div>
  );
};
