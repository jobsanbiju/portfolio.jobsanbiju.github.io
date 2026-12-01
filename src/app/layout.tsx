import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { isPreview, site } from "@/content/site";
export const metadata: Metadata = { metadataBase: new URL(site.url), title: { default: "Video Marketing & Production for Trades — Job San Biju", template: "%s — Job San Biju" }, description: "Video marketing and production for trades and contractors.", robots: isPreview ? { index: false, follow: false } : { index: true, follow: true }, twitter: { card: "summary_large_image" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><main id="main">{children}</main></body></html>; }
