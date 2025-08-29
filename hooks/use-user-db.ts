import { useEffect, useState } from "react";
import { initDB } from "@/lib/db";
import { ISavedUser } from "@/types/user";

export function useUserDB() {
  const [users, setUsers] = useState<ISavedUser[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const saveUser = async (user: ISavedUser) => {
    try {
      setIsLoading(true);
      const db = await initDB();
      const res = await db.put("users", user);
      await getAllUsers();
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const getAllUsers = async () => {
    let all: ISavedUser[] = [];
    try {
      setIsLoading(true);
      const db = await initDB();
      all = await db.getAll("users");
      setUsers(all);
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
    return all;
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  return { users, isLoading, saveUser, getAllUsers };
}
