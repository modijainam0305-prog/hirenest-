import type { Metadata } from "next";
import ServicesPage from "@/views/ServicesPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services — HireNest Global",
  description:
    "Recruitment, executive search, contract staffing, C2C, payroll and global hiring delivered with white-glove precision.",
  ogTitle: "Services — HireNest Global",
  ogDescription: "Six recruitment disciplines, one global standard.",
});

export default function Page() {
  return <ServicesPage />;
}
