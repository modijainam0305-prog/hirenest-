import type { Metadata } from "next";
import HomePage from "@/views/HomePage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "HireNest Global — Connecting Global Talent with World-Class Companies",
  description:
    "Premium international recruitment, executive search, contract staffing, C2C, payroll, and global hiring across seven continents.",
  ogTitle: "HireNest Global — Premium International Recruitment",
  ogDescription: "Connecting world-class companies with elite global talent.",
});

export default function Page() {
  return <HomePage />;
}
