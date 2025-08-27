import { useState } from "react";
import { getWeather } from "../lib/api";
import { ICooridnates } from "../types/user";
import { IWeatherInfo } from "@/types/weather";

export const useWeather = (coordinates: ICooridnates) => {
  const [weatherInfo, setWeatherInfo] = useState<IWeatherInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchWeather = async () => {
    try {
      setIsLoading(true);
      const data = await getWeather(coordinates);
      if (data) {
        setWeatherInfo(data);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  return { weatherInfo, isLoading, fetchWeather };
};
