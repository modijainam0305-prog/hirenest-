import type { Metadata } from "next";
import IndustriesPage from "@/views/IndustriesPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries — HireNest Global",
  description:
    "Specialist recruitment across technology, finance, healthcare, energy, retail, aviation, manufacturing and venture-backed startups.",
  ogTitle: "Industries — HireNest Global",
  ogDescription: "Deep specialisation across eight global sectors.",
});

export default function Page() {
  return <IndustriesPage />;
}
