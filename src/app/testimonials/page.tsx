import type { Metadata } from "next";
import TestimonialsPage from "@/views/TestimonialsPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Testimonials — HireNest Global",
  description:
    "What founders, CHROs and global hiring leaders say about partnering with HireNest Global.",
  ogTitle: "Testimonials — HireNest Global",
  ogDescription: "Trusted by Fortune 500 leaders and scaling unicorns.",
});

export default function Page() {
  return <TestimonialsPage />;
}
