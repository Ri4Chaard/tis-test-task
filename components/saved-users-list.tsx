"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { UserCard } from "./user-card/user-card";
import { useUserDB } from "@/hooks/use-user-db";
import { Grid } from "./ui/grid";

interface Props {
  className?: string;
}

export const SavedUsersList: React.FC<Props> = ({ className }) => {
  const { users } = useUserDB();
  return (
    <div className={cn("flex flex-col gap-10 pt-5 xl:pt-20", className)}>
      {users.length > 0 ? (
        <Grid>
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
              shouldHideSaveButton={true}
            />
          ))}
        </Grid>
      ) : (
        <div className="w-full flex justify-center text-xl">No users saved</div>
      )}
    </div>
  );
};
