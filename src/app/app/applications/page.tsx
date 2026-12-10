import type { Metadata } from "next";
import { ApplicationsPage } from "@/components/app/pages/JobPages";

export const metadata: Metadata = { title: "Application Management · CareerIQ" };

export default function Page() {
  return <ApplicationsPage />;
}
