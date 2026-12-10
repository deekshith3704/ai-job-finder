import type { Metadata } from "next";
import { JobDiscoveryPage } from "@/components/app/pages/JobPages";

export const metadata: Metadata = { title: "Job Discovery · CareerIQ" };

export default function Page() {
  return <JobDiscoveryPage />;
}
