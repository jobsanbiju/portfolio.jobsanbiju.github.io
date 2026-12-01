import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { isPreview, site } from "@/content/site";
export const metadata: Metadata = { metadataBase: new URL(site.url), title: { default: "Video Marketing & Production for Trades — Job San Biju", template: "%s — Job San Biju" }, description: "Video marketing and production for trades and contractors.", icons: { icon: { url: "/brand/job-san-biju-icon.webp", type: "image/webp", sizes: "256x256" } }, verification: { other: { "msvalidate.01": "39B5264C2900802B8CA7A1DF577F29CE" } }, robots: isPreview ? { index: false, follow: false } : { index: true, follow: true }, twitter: { card: "summary_large_image" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><main id="main">{children}</main></body></html>; }
