import type { Metadata } from "next";
import { CinemaHome } from "@/components/cinema-home";
import { pageMetadata } from "@/lib/metadata";
const homepageMetadata = pageMetadata("Job San Biju", "Job San Biju. Filmmaker. Documentary, trades, music video and colour grading.", "/");
export const metadata: Metadata = {
  ...homepageMetadata,
  title: { absolute: "Job San Biju" },
  openGraph: { ...homepageMetadata.openGraph, title: "Job San Biju" },
  twitter: { ...homepageMetadata.twitter, title: "Job San Biju" },
};
export default function Home() { return <CinemaHome />; }
