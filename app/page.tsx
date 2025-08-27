"use client";

import { useRandomUsers } from "./hooks/use-random-users";

export default function Home() {
  const { users, isLoading, fetchUsers } = useRandomUsers();

  if (isLoading) {
    return (
      <main className="container mx-auto">
        <div>LOADING ... </div>
      </main>
    );
  }

  console.log(users);

  return (
    <main className="container mx-auto">
      <button onClick={fetchUsers}>Load users</button>
    </main>
  );
}
