import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "Company Explorer · CareerIQ" };

export default function CompaniesPage() {
  return (
    <ComingSoon
      eyebrow="Company Explorer"
      title="Explore companies and openings"
      body="Verified company information and current openings, with unavailable details clearly marked."
    />
  );
}
