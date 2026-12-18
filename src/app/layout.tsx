import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "../styles.css";
import { Providers } from "./providers";
import { Navigation } from "@/components/site/Navigation";
import { Footer } from "@/components/site/Footer";
import { LoadingScreen } from "@/components/site/LoadingScreen";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { CursorGlow } from "@/components/site/CursorGlow";
import { PageTransition } from "@/components/site/PageTransition";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "HireNest Global — Connecting Global Talent with World-Class Companies",
  description:
    "Premium international recruitment, executive search, contract staffing, C2C, payroll, and global hiring across USA, UK, Germany, UAE, Canada, and Australia.",
  authors: [{ name: "HireNest Global" }],
  openGraph: {
    title: "HireNest Global — Premium International Recruitment",
    description:
      "Connecting world-class companies with elite global talent across seven continents.",
    type: "website",
    images: ["/logo.png"],
  },
  twitter: { images: ["/logo.png"] },
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,300..700,0..100&family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body>
        <Providers>
          <LoadingScreen />
          <SmoothScroll />
          <ScrollProgress />
          <CursorGlow />
          <Navigation />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
