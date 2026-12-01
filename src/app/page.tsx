import type { Metadata } from "next";
import { CinemaHome } from "@/components/cinema-home";
import { pageMetadata } from "@/lib/metadata";
import { professionalBio, site } from "@/content/site";
const homepageMetadata = pageMetadata("Job San Biju", professionalBio, "/");
export const metadata: Metadata = {
  ...homepageMetadata,
  title: { absolute: "Job San Biju" },
  openGraph: { ...homepageMetadata.openGraph, title: "Job San Biju" },
  twitter: { ...homepageMetadata.twitter, title: "Job San Biju" },
};
export default function Home() {
  const person = {
    "@context": "https://schema.org", "@type": "Person", "@id": `${site.url}/#person`,
    name: site.name, url: site.url, description: professionalBio,
    jobTitle: ["Filmmaker", "Cinematographer", "Colourist"],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} /><CinemaHome /></>;
}
