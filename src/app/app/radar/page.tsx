import type { Metadata } from "next";
import { RadarPage } from "@/components/app/pages/JobPages";

export const metadata: Metadata = { title: "Opportunity Radar · CareerIQ" };

export default function Page() {
  return <RadarPage />;
}
