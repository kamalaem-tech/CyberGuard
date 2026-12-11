import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";
import { content } from "../lib/content";
import { SiteFrame } from "../components/site-frame";

export const metadata: Metadata = {
  applicationName: "CyberGuard",
  openGraph: {
    type: "website",
    siteName: "CyberGuard",
    locale: "az_AZ",
    alternateLocale: ["en_US"],
    title: content.az.metaTitle,
    description: content.az.metaDescription,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="az"><body><SiteFrame>{children}</SiteFrame></body></html>;
}
