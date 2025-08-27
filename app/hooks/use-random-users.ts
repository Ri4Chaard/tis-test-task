import { useState } from "react";
import { getRandomUsers } from "../lib/api";
import { IRandomUser } from "../types/user";
import { RANDOM_USERS_COUNT } from "../constants";

export const useRandomUsers = () => {
  const [users, setUsers] = useState<IRandomUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const data = await getRandomUsers(RANDOM_USERS_COUNT);
      if (data) {
        setUsers((prev) => [...prev, ...data]);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  return { users, isLoading, fetchUsers };
};

export default { useRandomUsers };
