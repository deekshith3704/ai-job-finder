import type { Metadata } from "next";
import { AnalyticsPage } from "@/components/app/pages/GrowthPages";

export const metadata: Metadata = { title: "Career Analytics · CareerIQ" };

export default function Page() {
  return <AnalyticsPage />;
}
