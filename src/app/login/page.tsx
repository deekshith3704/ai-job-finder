import type { Metadata } from "next";
import { ComingSoon } from "@/components/landing/ComingSoon";

export const metadata: Metadata = { title: "Welcome back · CareerIQ" };

export default function LoginPage() {
  return (
    <ComingSoon
      eyebrow="Welcome back"
      title="Log in to CareerIQ"
      body="Access your profile, saved jobs, applications and career tools."
    />
  );
}
