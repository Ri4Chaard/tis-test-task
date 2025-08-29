import React, { useEffect } from "react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ICooridnates } from "@/types/user";
import { WeatherInfo } from "../weather-info/weather-info";
import { MailIcon, MapPinIcon, MarsIcon, VenusIcon } from "lucide-react";

interface Props {
  className?: string;
  firstName: string;
  lastName: string;
  gender: string;
  location: string;
  email: string;
  image: string;
  coordinates: ICooridnates;
  shouldHideSaveButton?: boolean;
}

export const UserCard: React.FC<Props> = ({
  className,
  firstName,
  lastName,
  gender,
  location,
  email,
  image,
  coordinates,
  shouldHideSaveButton,
}) => {
  const imagePlaceholder = firstName[0] + lastName[0];

  return (
    <div
      className={cn(
        "min-h-[490px] sm:min-h-[320px] h-full flex flex-col justify-center p-5 rounded-xl border bg-gray-100",
        className
      )}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-5 items-center">
          <Avatar className="size-32">
            <AvatarImage src={image} />
            <AvatarFallback className="text-2xl">
              {imagePlaceholder}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1 flex-1">
            <h2 className="text-3xl sm:text-xl font-semibold">
              {firstName + " " + lastName}
            </h2>
            <div className="flex items-center gap-1">
              {gender === "male" ? (
                <MarsIcon className="w-3 h-3" />
              ) : (
                <VenusIcon className="w-3 h-3" />
              )}
              <span className="sm:text-xs">{gender}</span>
            </div>
            <div className="flex items-center gap-1">
              <MailIcon className="w-3 h-3" />
              <span className="sm:text-sm">{email}</span>
            </div>
            <div className="flex items-center gap-1 mt-2">
              <MapPinIcon className="w-3 h-3" />
              <span className="text-lg sm:text-base font-medium">{location}</span>
            </div>
          </div>
        </div>
        <WeatherInfo
          coordinates={coordinates}
          userInfo={{ firstName, lastName, gender, location, email, image }}
          shouldHideSaveButton={shouldHideSaveButton}
        />
      </div>
    </div>
  );
};
