import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "Opportunity Radar · CareerIQ" };

export default function OpportunityRadarPage() {
  return (
    <ComingSoon
      eyebrow="Opportunity Radar"
      title="Discover roles beyond the obvious"
      body="New and highly relevant openings, plus job titles that fit your skills that you may not have considered."
    />
  );
}
