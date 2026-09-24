import type { Metadata } from "next";
import { site } from "@/content/site";
export function pageMetadata(title: string, description: string, path: string, image = { url: "/images/lakeside.webp", width: 1920, height: 816, alt: "Lakeside frame from the Job San Biju archive" }): Metadata { return { title, description, alternates: { canonical: path }, openGraph: { title: `${title} — ${site.name}`, description, url: path, type: "website", images: [image] }, twitter: { card: "summary_large_image", title: `${title} — ${site.name}`, description, images: [{ url: image.url, alt: image.alt }] } }; }
