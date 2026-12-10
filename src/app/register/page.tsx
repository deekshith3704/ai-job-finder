import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "Get started · CareerIQ" };

export default function RegisterPage() {
  return (
    <ComingSoon
      eyebrow="Get started"
      title="Create your CareerIQ account"
      body="Sign up to upload your resume, build your Career Twin and start receiving job matches."
    />
  );
}
