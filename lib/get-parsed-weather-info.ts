import { WMO_CODES } from "@/constants";
import { IWeatherInfo } from "@/types/weather";
import { getMinMaxTemperature, IMinMaxTemp } from "./get-min-max-temperature";

export interface IParsedWeatherInfo {
  currentTemperature: number;
  currentTemperatureUnits: string;
  currentWeatherImage: string;
  currentWeatherDescription: string;
  minMaxTemperature: IMinMaxTemp;
}

export const getParsedWeatherInfo = (
  weatherInfo: IWeatherInfo
): IParsedWeatherInfo => {
  const isDay = weatherInfo.current_weather.is_day;
  const currentWeatherData =
    WMO_CODES[
      weatherInfo.current_weather.weathercode as keyof typeof WMO_CODES
    ][isDay ? "day" : "night"];

  const minMaxTemperature = getMinMaxTemperature(
    weatherInfo.hourly.time,
    weatherInfo.hourly.temperature_2m
  );

  const currentTemperature = weatherInfo.current_weather.temperature;
  const currentTemperatureUnits = weatherInfo.current_weather_units.temperature;

  return {
    currentTemperature,
    currentTemperatureUnits,
    currentWeatherImage: currentWeatherData.image,
    currentWeatherDescription: currentWeatherData.description,
    minMaxTemperature: minMaxTemperature,
  };
};
