import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useWeather } from "@/hooks/use-weather";
import { ICooridnates } from "@/types/user";
import {
  getParsedWeatherInfo,
  IParsedWeatherInfo,
} from "@/lib/get-parsed-weather-info";
import Image from "next/image";
import { Skeleton } from "../ui/skeleton";

interface Props {
  className?: string;
  coordinates: ICooridnates;
}

export const WeatherInfo: React.FC<Props> = ({ className, coordinates }) => {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [parsedWeatherInfo, setParsedWeatherInfo] =
    useState<IParsedWeatherInfo | null>(null);
  const { weatherInfo, isLoading, fetchWeather } = useWeather(coordinates);

  useEffect(() => {
    fetchWeather();
  }, []);

  useEffect(() => {
    if (weatherInfo) {
      const data = getParsedWeatherInfo(weatherInfo);
      setParsedWeatherInfo(data);
    }
  }, [weatherInfo]);

  if (!parsedWeatherInfo || isLoading) {
    return <Skeleton className="w-full h-[68px] rounded-xl bg-gray-200" />;
  }

  const currentTemperature =
    parsedWeatherInfo.currentTemperature +
    " " +
    parsedWeatherInfo.currentTemperatureUnits;

  const maxTemperature =
    parsedWeatherInfo.minMaxTemperature.maxTemp +
    " " +
    parsedWeatherInfo.currentTemperatureUnits;

  const minTemperature =
    parsedWeatherInfo.minMaxTemperature.minTemp +
    " " +
    parsedWeatherInfo.currentTemperatureUnits;

  return (
    <div className={cn("bg-gray-300 rounded-xl p-1 flex-col gap-1", className)}>
      <div className="flex items-center gap-2">
        <div className="relative w-8 h-8">
          {isImageLoading && (
            <Skeleton className="absolute inset-0 rounded-full" />
          )}
          <Image
            className={isImageLoading ? "opacity-0" : "opacity-100"}
            width={32}
            height={32}
            src={parsedWeatherInfo.currentWeatherImage}
            alt={parsedWeatherInfo.currentWeatherDescription}
            onLoadingComplete={() => setIsImageLoading(false)}
          />
        </div>
        <span>{parsedWeatherInfo.currentWeatherDescription}</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="text-lg font-medium px-2">{currentTemperature}</div>
        <div className="text-sm px-2">Max: {maxTemperature}</div>
        <div className="text-sm px-2">Min: {minTemperature}</div>
      </div>
    </div>
  );
};
