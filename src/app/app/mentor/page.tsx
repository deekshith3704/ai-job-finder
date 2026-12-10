import type { Metadata } from "next";
import { MentorPage } from "@/components/app/pages/GrowthPages";

export const metadata: Metadata = { title: "AI Career Mentor · CareerIQ" };

export default function Page() {
  return <MentorPage />;
}
