import { IWeatherInfo } from "@/types/weather";
import { RANDOM_USERS_COUNT } from "../constants";
import { ICooridnates, IRandomUser } from "../types/user";

export async function getRandomUsers(
  count: number = RANDOM_USERS_COUNT
): Promise<IRandomUser[]> {
  const res = await fetch(`/api/users?count=${count}`);
  const data = await res.json();
  return data.results;
}

export async function getWeather({
  lat,
  lon,
}: ICooridnates): Promise<IWeatherInfo> {
  const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
  return res.json();
}
