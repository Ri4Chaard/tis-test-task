import { useEffect, useState } from "react";
import { initDB } from "@/lib/db";
import { ISavedUser } from "@/types/user";

export function useUserDB() {
  const [users, setUsers] = useState<ISavedUser[]>([]);

  const saveUser = async (user: ISavedUser) => {
    const db = await initDB();
    await db.put("users", user);
    await getAllUsers();
  };

  const getAllUsers = async () => {
    const db = await initDB();
    const all = await db.getAll("users");
    setUsers(all);
    return all;
  };

  useEffect(() => {
    getAllUsers();
  }, [getAllUsers]);

  return { users, saveUser, getAllUsers };
}
