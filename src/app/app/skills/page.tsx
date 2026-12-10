import type { Metadata } from "next";
import { SkillsPage } from "@/components/app/pages/GrowthPages";

export const metadata: Metadata = { title: "Skill Development · CareerIQ" };

export default function Page() {
  return <SkillsPage />;
}
