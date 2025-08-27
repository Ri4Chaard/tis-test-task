import React from "react";
import { cn } from "@/lib/utils";
import { IRandomUser } from "../../app/types/user";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Props {
  className?: string;
  firstName: string;
  lastName: string;
  gender: string;
  location: string;
  email: string;
  image: string;
}

export const UserCard: React.FC<Props> = ({
  className,
  firstName,
  lastName,
  gender,
  location,
  email,
  image,
}) => {
  const imagePlaceholder = firstName[0] + lastName[0];
  return (
    <div
      className={cn(
        "min-h-[200px] h-full flex flex-col justify-center p-5 rounded-xl border",
        className
      )}
    >
      <div className="flex gap-5 items-center">
        <Avatar className="size-32">
          <AvatarImage src={image} />
          <AvatarFallback className="text-2xl">
            {imagePlaceholder}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-medium">{firstName + " " + lastName}</h2>
          <span>{gender}</span>
          <span>{email}</span>
          <span>{location}</span>
        </div>
      </div>
    </div>
  );
};
