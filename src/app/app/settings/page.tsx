import type { Metadata } from "next";
import { SettingsPage } from "@/components/app/pages/GrowthPages";

export const metadata: Metadata = { title: "Settings · CareerIQ" };

export default function Page() {
  return <SettingsPage />;
}
