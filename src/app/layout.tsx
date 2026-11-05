import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
export const metadata: Metadata = { metadataBase: new URL("https://jobsanbiju.com"), title: {default:"Job San Biju — Filmmaker", template:"%s — Job San Biju"} };
export default function RootLayout({children}: Readonly<{children:React.ReactNode}>) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><main id="main">{children}</main></body></html>;
}
