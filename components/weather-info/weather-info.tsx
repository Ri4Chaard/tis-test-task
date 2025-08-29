import React, { useCallback, useEffect, useState } from "react";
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
import { CheckIcon, Loader2 } from "lucide-react";

interface Props {
  className?: string;
  coordinates: ICooridnates;
  shouldHideSaveButton?: boolean;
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
  shouldHideSaveButton,
  userInfo,
}) => {
  const [parsedWeatherInfo, setParsedWeatherInfo] =
    useState<IParsedWeatherInfo | null>(null);
  const [userSaved, setUserSaved] = useState(false);

  const { weatherInfo, isLoading, fetchWeather } = useWeather(coordinates);
  const { isLoading: isUserDBLoading, saveUser } = useUserDB();

  const handleSaveUser = useCallback(async () => {
    await saveUser({
      ...userInfo,
      coordinates,
    });
    setUserSaved(true);
  }, [parsedWeatherInfo]);

  const isButtonDisabled =
    isLoading || !parsedWeatherInfo || isUserDBLoading || userSaved;

  useEffect(() => {
    fetchWeather();

    const interval = setInterval(() => {
      fetchWeather();
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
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
        <Skeleton className="w-full h-[100px] sm:h-[80px] rounded-xl bg-gray-200" />
      ) : (
        <WeatherCard parsedWeatherInfo={parsedWeatherInfo} />
      )}
      <div className="flex gap-2">
        {shouldHideSaveButton ? null : (
          <Button
            variant={userSaved ? "secondary" : "default"}
            disabled={isButtonDisabled}
            className={cn("flex-1", userSaved ? "bg-green-800 text-white" : "")}
            onClick={handleSaveUser}
          >
            {userSaved ? (
              <CheckIcon />
            ) : isUserDBLoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              "Save"
            )}
          </Button>
        )}
        <WeatherModal
          isDisabled={isLoading || !parsedWeatherInfo}
          location={userInfo.location}
          parsedWeatherInfo={parsedWeatherInfo}
        />
      </div>
    </div>
  );
};
