import { requireUserId } from "@/lib/session";
import { listContacts } from "@/lib/progress";
import SupportClient from "./SupportClient";

export const dynamic = "force-dynamic";

export default async function SupportPage() {
  const userId = await requireUserId();
  const initialContacts = userId ? listContacts(userId) : [];
  return <SupportClient signedIn={!!userId} initialContacts={initialContacts} />;
}
