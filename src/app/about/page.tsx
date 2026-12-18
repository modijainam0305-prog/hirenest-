import type { Metadata } from "next";
import AboutPage from "@/views/AboutPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About — HireNest Global",
  description:
    "A boutique international recruitment firm building bridges between elite talent and the world's most ambitious companies.",
  ogTitle: "About HireNest Global",
  ogDescription: "Boutique global recruitment with white-glove execution.",
});

export default function Page() {
  return <AboutPage />;
}
