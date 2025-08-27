import React from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { IParsedWeatherInfo } from "@/lib/get-parsed-weather-info";
import { ImageWithLoader } from "@/components/ui/image-with-loader";
import { formatDateTime } from "@/lib/format-date-time";

interface Props {
  isDisabled: boolean;
  location: string;
  parsedWeatherInfo: IParsedWeatherInfo | null;
}

export const WeatherModal: React.FC<Props> = ({
  isDisabled,
  location,
  parsedWeatherInfo,
}) => {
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

  const maxTemperatureDate = formatDateTime(
    parsedWeatherInfo?.minMaxTemperature.maxTime ?? ""
  );
  const minTemperatureDate = formatDateTime(
    parsedWeatherInfo?.minMaxTemperature.minTime ?? ""
  );

  console.log(parsedWeatherInfo);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button disabled={isDisabled} className="flex-1" variant="outline">
          Weather
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Weather details</DialogTitle>
          <DialogDescription>{location}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-10">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <ImageWithLoader
                src={parsedWeatherInfo?.currentWeatherImage ?? ""}
                alt={parsedWeatherInfo?.currentWeatherDescription ?? ""}
                width={48}
                height={48}
              />
              <span className="text-2xl">
                {parsedWeatherInfo?.currentWeatherDescription}
              </span>
            </div>
            <span className="text-4xl">{currentTemperature}</span>
          </div>
          <div className="flex flex-col gap-2 text-xl">
            <div>
              Max temperature is {maxTemperature} at {maxTemperatureDate}
            </div>
            <div>
              Min temperature is {minTemperature} at {minTemperatureDate}
            </div>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
