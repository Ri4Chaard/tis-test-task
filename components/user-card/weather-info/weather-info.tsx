import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useWeather } from "@/hooks/use-weather";
import { ICooridnates } from "@/types/user";
import {
  getParsedWeatherInfo,
  IParsedWeatherInfo,
} from "@/lib/get-parsed-weather-info";
import { Skeleton } from "../../ui/skeleton";
import { Button } from "../../ui/button";
import { WeatherModal } from "./weather-modal";
import { ImageWithLoader } from "@/components/ui/image-with-loader";

interface Props {
  className?: string;
  coordinates: ICooridnates;
  userInfo: {
    firstName: string;
    lastName: string;
    gender: string;
    location: string;
    email: string;
    image: string;
  };
}

export const WeatherInfo: React.FC<Props> = ({
  className,
  coordinates,
  userInfo,
}) => {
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

  const currentTemperature =
    parsedWeatherInfo?.currentTemperature +
    " " +
    parsedWeatherInfo?.currentTemperatureUnits;

  const maxTemperature =
    parsedWeatherInfo?.minMaxTemperature.maxTemp +
    " " +
    parsedWeatherInfo?.currentTemperatureUnits;

  const minTemperature =
    parsedWeatherInfo?.minMaxTemperature.minTemp +
    " " +
    parsedWeatherInfo?.currentTemperatureUnits;

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {!parsedWeatherInfo || isLoading ? (
        <Skeleton className="w-full h-[80px] rounded-xl bg-gray-200" />
      ) : (
        <div className={"bg-white rounded-xl px-4 py-1 flex flex-col gap-2"}>
          <div className="flex items-center gap-2">
            <ImageWithLoader
              src={parsedWeatherInfo.currentWeatherImage}
              alt={parsedWeatherInfo.currentWeatherDescription}
              width={32}
              height={32}
            />
            <span>{parsedWeatherInfo.currentWeatherDescription}</span>
          </div>
          <div className="flex items-end justify-between">
            <div className="text-2xl font-medium px-2">
              {currentTemperature}
            </div>
            <div className="flex gap-1">
              <div className="px-2">Max: {maxTemperature}</div>
              <div className="px-2">Min: {minTemperature}</div>
            </div>
          </div>
        </div>
      )}
      <div className="flex gap-2">
        <Button disabled={isLoading || !parsedWeatherInfo} className="flex-1">
          Save
        </Button>
        <WeatherModal
          isDisabled={isLoading || !parsedWeatherInfo}
          location={userInfo.location}
          parsedWeatherInfo={parsedWeatherInfo}
        />
      </div>
    </div>
  );
};
