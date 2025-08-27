"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { UserCard } from "./user-card/user-card";
import { useUserDB } from "@/hooks/use-user-db";

interface Props {
  className?: string;
}

export const SavedUsersList: React.FC<Props> = ({ className }) => {
  const { users } = useUserDB();
  return (
    <div className={cn("flex flex-col gap-10 pt-20", className)}>
      <div className={cn("grid grid-cols-3 gap-4", className)}>
        {users.map((user) => (
          <UserCard
            key={user.email}
            firstName={user.firstName}
            lastName={user.lastName}
            gender={user.gender}
            email={user.email}
            location={user.location}
            image={user.image}
            coordinates={user.coordinates}
          />
        ))}
      </div>
    </div>
  );
};
