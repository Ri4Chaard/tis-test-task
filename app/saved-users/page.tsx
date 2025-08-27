import { PageTitle } from "@/components/page-title";
import { SavedUsersList } from "@/components/saved-users-list";

export default function SavedUsers() {
  return (
    <main className="container mx-auto py-10">
      <PageTitle text="Saved users" />
      <SavedUsersList />
    </main>
  );
}
