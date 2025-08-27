import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useWeather } from "@/hooks/use-weather";
import { ICooridnates } from "@/types/user";
import {
  getParsedWeatherInfo,
  IParsedWeatherInfo,
} from "@/lib/get-parsed-weather-info";
import { Skeleton } from "../ui/skeleton";
import { Button } from "../ui/button";
import { WeatherModal } from "./weather-modal";
import { WeatherCard } from "./weather-card";
import { useUserDB } from "@/hooks/use-user-db";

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
  const { saveUser } = useUserDB();

  useEffect(() => {
    fetchWeather();
  }, []);

  useEffect(() => {
    if (weatherInfo) {
      const data = getParsedWeatherInfo(weatherInfo);
      setParsedWeatherInfo(data);
    }
  }, [weatherInfo]);

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {!parsedWeatherInfo || isLoading ? (
        <Skeleton className="w-full h-[80px] rounded-xl bg-gray-200" />
      ) : (
        <WeatherCard parsedWeatherInfo={parsedWeatherInfo} />
      )}
      <div className="flex gap-2">
        <Button
          disabled={isLoading || !parsedWeatherInfo}
          className="flex-1"
          onClick={() => {
            if (parsedWeatherInfo) {
              saveUser({
                ...userInfo,
                coordinates,
                weatherInfo: parsedWeatherInfo,
              });
            }
          }}
        >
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
