import type { Metadata } from "next";
import { ProfilePage } from "@/components/app/pages/ProfilePages";

export const metadata: Metadata = { title: "My Career Profile · CareerIQ" };

export default function Page() {
  return <ProfilePage />;
}
