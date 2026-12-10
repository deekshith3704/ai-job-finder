import type { Metadata } from "next";
import { JobDetailsPage } from "@/components/app/pages/JobPages";

export const metadata: Metadata = { title: "Job Details · CareerIQ" };

export default function Page() {
  return <JobDetailsPage />;
}
