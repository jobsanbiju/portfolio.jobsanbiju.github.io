import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { isPreview } from "@/content/site";
export const metadata: Metadata = { metadataBase: new URL("https://jobsanbiju.com"), title: {default:"Job San Biju", template:"%s — Job San Biju"}, robots: isPreview ? { index: false, follow: false } : { index: true, follow: true }, icons: { icon: { url: "/brand/job-san-biju-icon.webp", type: "image/webp", sizes: "256x256" } } };
export default function RootLayout({children}: Readonly<{children:React.ReactNode}>) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><main id="main">{children}</main></body></html>;
}
