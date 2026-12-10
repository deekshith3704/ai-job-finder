import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "Skill Development · CareerIQ" };

export default function SkillsPage() {
  return (
    <ComingSoon
      eyebrow="Skill Development"
      title="Close the gaps that matter"
      body="Personalised learning roadmaps and progress tracking for the roles you want."
    />
  );
}
