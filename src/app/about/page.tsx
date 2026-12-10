import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "About · CareerIQ" };

export default function AboutPage() {
  return (
    <ComingSoon
      eyebrow="About"
      title="About CareerIQ"
      body="Who we are and why we are building an AI career platform."
    />
  );
}
