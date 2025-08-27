import { IRandomUser } from "../types/user";

export async function getRandomUsers(
  count: number = 5
): Promise<IRandomUser[]> {
  const res = await fetch(`/api/users?count=${count}`);
  const data = await res.json();
  return data.results;
}

export async function getWeather(lat: string, lon: string): Promise<any> {
  const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
  return res.json();
}
