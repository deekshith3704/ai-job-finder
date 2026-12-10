import type { Metadata } from "next";
import { Dashboard } from "@/components/app/pages/Dashboard";

export const metadata: Metadata = { title: "Dashboard · CareerIQ" };

export default function DashboardPage() {
  return <Dashboard />;
}
