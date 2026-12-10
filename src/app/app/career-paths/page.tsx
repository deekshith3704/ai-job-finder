import type { Metadata } from "next";
import { CareerPathsPage } from "@/components/app/pages/GrowthPages";

export const metadata: Metadata = { title: "Career Path Explorer · CareerIQ" };

export default function Page() {
  return <CareerPathsPage />;
}
