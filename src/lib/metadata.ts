import type { Metadata } from "next";
import { site } from "@/content/site";
export function pageMetadata(title: string, description: string, path: string, image = { url: "/images/nature-poster-v2.webp", width: 1920, height: 1080, alt: "Nature still from Job San Biju's homepage film" }): Metadata {
  const fullTitle = title.startsWith(site.name) ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
