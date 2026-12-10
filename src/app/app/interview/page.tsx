import type { Metadata } from "next";
import { InterviewPage } from "@/components/app/pages/GrowthPages";

export const metadata: Metadata = { title: "AI Interview Arena · CareerIQ" };

export default function Page() {
  return <InterviewPage />;
}
