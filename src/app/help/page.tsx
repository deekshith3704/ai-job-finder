import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "Help & Support · CareerIQ" };

export default function HelpPage() {
  return (
    <ComingSoon
      eyebrow="Help & Support"
      title="How can we help?"
      body="Guides and support for using CareerIQ."
    />
  );
}
