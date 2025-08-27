export interface IMinMaxTemp {
  minTemp: number;
  minTime: string;
  maxTemp: number;
  maxTime: string;
}

export function getMinMaxTemperature(
  time: string[],
  temperature: number[]
): IMinMaxTemp {
  if (time.length !== temperature.length) {
    throw new Error("Array time and temperature must be the same length");
  }

  let minIndex = 0;
  let maxIndex = 0;

  temperature.forEach((temp, i) => {
    if (temp < temperature[minIndex]) minIndex = i;
    if (temp > temperature[maxIndex]) maxIndex = i;
  });

  return {
    minTemp: temperature[minIndex],
    minTime: time[minIndex],
    maxTemp: temperature[maxIndex],
    maxTime: time[maxIndex],
  };
}
