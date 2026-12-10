import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "Pricing · CareerIQ" };

export default function PricingPage() {
  return (
    <ComingSoon
      eyebrow="Pricing"
      title="Plans for every stage of your career"
      body="Pricing details for CareerIQ will be published here."
    />
  );
}
