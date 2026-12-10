import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "Terms & Conditions · CareerIQ" };

export default function TermsPage() {
  return (
    <ComingSoon
      eyebrow="Terms & Conditions"
      title="Terms & Conditions"
      body="The terms that govern use of CareerIQ. The full terms will be published before launch."
    />
  );
}
