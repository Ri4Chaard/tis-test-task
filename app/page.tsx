import { PageTitle } from "@/components/page-title";
import { UsersList } from "../components/user-list/users-list";

export default function Home() {
  return (
    <main className="container mx-auto py-10">
      <PageTitle text="Home page" />
      <UsersList />
    </main>
  );
}
