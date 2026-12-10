import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "FAQ · CareerIQ" };

export default function FaqPage() {
  return (
    <ComingSoon
      eyebrow="FAQ"
      title="Frequently asked questions"
      body="Answers about how CareerIQ finds jobs, uses your data and supports your career."
    />
  );
}
