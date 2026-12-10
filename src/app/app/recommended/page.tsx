import type { Metadata } from "next";
import { RecommendedPage } from "@/components/app/pages/JobPages";

export const metadata: Metadata = { title: "Recommended Jobs · CareerIQ" };

export default function Page() {
  return <RecommendedPage />;
}
