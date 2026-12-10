import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "Career Path Explorer · CareerIQ" };

export default function CareerPathsPage() {
  return (
    <ComingSoon
      eyebrow="Career Path Explorer"
      title="See where your career can go"
      body="Explore suitable roles, possible transitions and what each step requires."
    />
  );
}
