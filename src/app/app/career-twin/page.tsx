import type { Metadata } from "next";
import { CareerTwinPage } from "@/components/app/pages/ProfilePages";

export const metadata: Metadata = { title: "AI Career Twin · CareerIQ" };

export default function Page() {
  return <CareerTwinPage />;
}
