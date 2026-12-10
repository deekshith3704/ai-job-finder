import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "Contact · CareerIQ" };

export default function ContactPage() {
  return (
    <ComingSoon
      eyebrow="Contact"
      title="Get in touch"
      body="Contact details for the CareerIQ team will be listed here."
    />
  );
}
