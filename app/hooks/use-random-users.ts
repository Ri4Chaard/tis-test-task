import { useState } from "react";
import { getRandomUsers } from "../lib/api";
import { IRandomUser } from "../types/user";

export const useRandomUsers = () => {
  const [users, setUsers] = useState<IRandomUser[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const data = await getRandomUsers(5);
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

export default useRandomUsers;
