export type WeatherCodeTypes =
  | "0"
  | "1"
  | "2"
  | "3"
  | "45"
  | "48"
  | "51"
  | "53"
  | "55"
  | "56"
  | "57"
  | "61"
  | "63"
  | "65"
  | "66"
  | "67"
  | "71"
  | "73"
  | "75"
  | "77"
  | "80"
  | "81"
  | "82"
  | "85"
  | "86"
  | "95"
  | "96"
  | "99";

export interface IWeatherInfo {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_weather_units: {
    time: string;
    interval: string;
    temperature: string;
    windspeed: string;
    winddirection: string;
    is_day: string;
    weathercode: string;
  };
  current_weather: {
    time: string;
    interval: number;
    temperature: number;
    windspeed: number;
    winddirection: number;
    is_day: number;
    weathercode: WeatherCodeTypes;
  };
  hourly_units: {
    time: string;
    temperature_2m: string;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
  };
}
