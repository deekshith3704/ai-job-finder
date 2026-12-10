import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "AI Interview Arena · CareerIQ" };

export default function InterviewArenaPage() {
  return (
    <ComingSoon
      eyebrow="AI Interview Arena"
      title="Practise interviews with feedback"
      body="Technical, HR, behavioural and job-specific practice sessions with feedback on every answer."
    />
  );
}
