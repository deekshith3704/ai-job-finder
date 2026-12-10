import type { Metadata } from "next";
import { CompaniesPage } from "@/components/app/pages/GrowthPages";

export const metadata: Metadata = { title: "Company Explorer · CareerIQ" };

export default function Page() {
  return <CompaniesPage />;
}
