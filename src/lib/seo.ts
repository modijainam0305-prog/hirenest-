import type { Metadata } from "next";

export const SITE_URL = "https://www.hirenestgloball.com";
const OG_IMAGE = "/logo.png";

/**
 * Per-page metadata. Next.js replaces (not merges) nested objects like
 * `openGraph`, so the shared image is re-added on every page.
 */
export function pageMetadata(opts: {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
}): Metadata {
  return {
    title: opts.title,
    description: opts.description,
    openGraph: {
      title: opts.ogTitle,
      description: opts.ogDescription,
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: { images: [OG_IMAGE] },
  };
}
