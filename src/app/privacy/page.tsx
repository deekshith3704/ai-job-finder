import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "Privacy Policy · CareerIQ" };

export default function PrivacyPage() {
  return (
    <ComingSoon
      eyebrow="Privacy Policy"
      title="Privacy Policy"
      body="How CareerIQ collects, uses and protects your information. The full policy will be published before launch."
    />
  );
}
