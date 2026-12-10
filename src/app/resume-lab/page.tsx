import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "Resume Intelligence Lab · CareerIQ" };

export default function ResumeLabPage() {
  return (
    <ComingSoon
      eyebrow="Resume Intelligence Lab"
      title="Build a stronger resume"
      body="Analyse, improve and tailor your resume, then export it as PDF or DOCX."
    />
  );
}
