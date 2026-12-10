import type { Metadata } from "next";
import { NotificationsPage } from "@/components/app/pages/GrowthPages";

export const metadata: Metadata = { title: "Notifications · CareerIQ" };

export default function Page() {
  return <NotificationsPage />;
}
