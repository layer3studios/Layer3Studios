import type { Metadata } from "next";
import { company } from "@/brand";
import SampleReport from "@/components/report/SampleReport";

export const metadata: Metadata = {
  title: `Sample report — ${company.name}`,
  description: "A sample of the free review we send, not a real client: the summary, the three things to fix first, every finding with its evidence and fix, and what we did not do.",
};

export default function Page() {
  return <SampleReport />;
}
