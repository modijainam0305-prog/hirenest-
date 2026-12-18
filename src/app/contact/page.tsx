import type { Metadata } from "next";
import ContactPage from "@/views/ContactPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact — HireNest Global",
  description:
    "Start a recruitment mandate or join our confidential talent network. Offices in USA, UK, UAE, and Canada.",
  ogTitle: "Contact HireNest Global",
  ogDescription: "Let's start a conversation.",
});

export default function Page() {
  return <ContactPage />;
}
