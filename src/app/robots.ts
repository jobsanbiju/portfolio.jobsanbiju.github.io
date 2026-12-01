import type { MetadataRoute } from "next";
import { isPreview, site } from "@/content/site";
export default function robots(): MetadataRoute.Robots {
  return { rules: isPreview ? [{ userAgent: "*", disallow: "/" }] : [
    { userAgent: "*", allow: "/" },
    { userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot"], allow: "/" },
    { userAgent: "GPTBot", disallow: "/" },
  ], sitemap: `${site.url}/sitemap.xml` };
}
