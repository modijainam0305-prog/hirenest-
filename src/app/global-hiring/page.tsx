import type { Metadata } from "next";
import GlobalHiringPage from "@/views/GlobalHiringPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Global Hiring — HireNest Global",
  description:
    "Employer-of-record, visa sponsorship and cross-border placement programs across seven international markets.",
  ogTitle: "Global Hiring — HireNest Global",
  ogDescription: "Hire anywhere. Compliantly. In 48 hours.",
});

export default function Page() {
  return <GlobalHiringPage />;
}
