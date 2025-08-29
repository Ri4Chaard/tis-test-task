import React from "react";
import { cn } from "@/lib/utils";
import { ImageWithLoader } from "../ui/image-with-loader";
import { IParsedWeatherInfo } from "@/lib/get-parsed-weather-info";

interface Props {
  className?: string;
  parsedWeatherInfo: IParsedWeatherInfo;
}

export const WeatherCard: React.FC<Props> = ({
  className,
  parsedWeatherInfo,
}) => {
  return (
    <div
      className={cn(
        "bg-white rounded-xl px-4 py-1 flex flex-col gap-2",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <ImageWithLoader
          src={parsedWeatherInfo.currentWeatherImage}
          alt={parsedWeatherInfo.currentWeatherDescription}
          width={32}
          height={32}
        />
        <span>{parsedWeatherInfo.currentWeatherDescription}</span>
      </div>
      <div className="flex flex-row items-center sm:items-end justify-between">
        <div className="text-2xl font-medium px-2">
          {parsedWeatherInfo.currentTemperature}
        </div>
        <div className="flex flex-col items-end sm:items-baseline sm:flex-row gap-1">
          <div className="px-2">
            Max: {parsedWeatherInfo.minMaxTemperature.maxTemp}
          </div>
          <div className="px-2">
            Min: {parsedWeatherInfo.minMaxTemperature.minTemp}
          </div>
        </div>
      </div>
    </div>
  );
};
