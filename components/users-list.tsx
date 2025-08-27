"use client";

import React, { useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useRandomUsers } from "@/hooks/use-random-users";
import { UserCard } from "./user-card/user-card";
import { RANDOM_USERS_COUNT } from "@/constants";
import { UserCardSkeleton } from "./user-card/user-card-skeleton";

interface Props {
  className?: string;
}

export const UsersList: React.FC<Props> = ({ className }) => {
  const { users, isLoading, fetchUsers } = useRandomUsers();

  useEffect(() => {
    fetchUsers();
  }, []);

  console.log(users);
  return (
    <div className={cn("flex flex-col gap-10 pt-20", className)}>
      <div className={cn("grid grid-cols-3 gap-4", className)}>
        {users.map((user) => (
          <UserCard
            key={user.id.value ?? user.email}
            firstName={user.name.first}
            lastName={user.name.last}
            gender={user.gender}
            email={user.email}
            location={user.location.city + ", " + user.location.country}
            image={user.picture.large}
            coordinates={{
              lat: user.location.coordinates.latitude,
              lon: user.location.coordinates.longitude,
            }}
          />
        ))}
        {isLoading &&
          [...Array(RANDOM_USERS_COUNT)].map((_, index) => (
            <UserCardSkeleton key={index} />
          ))}
      </div>
      <Button className="max-w-64 w-full self-center" onClick={fetchUsers}>
        Load more
      </Button>
    </div>
  );
};
