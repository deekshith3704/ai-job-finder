import type { Metadata } from "next";
import { SavedJobsPage } from "@/components/app/pages/JobPages";

export const metadata: Metadata = { title: "Saved Jobs · CareerIQ" };

export default function Page() {
  return <SavedJobsPage />;
}
