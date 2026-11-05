import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { return ["/", "/about", "/contact"].map(path => ({url:`https://jobsanbiju.com${path}`})); }

