import Link from "next/link";
import { notFound } from "next/navigation";
export const metadata = { title:"Under maintenance", robots:{index:false, follow:true} };
const pages = new Set(["work","design-study","production/documentary","production/music-video","production/colour-grading"]);
export function generateStaticParams() { return Array.from(pages, page => ({path:page.split("/")})); }
export default async function Maintenance({params}:{params:Promise<{path:string[]}>}) {
  if (!pages.has((await params).path.join("/"))) notFound();
  return <section className="maintenance"><p>Job San Biju / Filmmaker</p><h1>We’re undergoing maintenance and will be back soon.</h1><Link href="/">Back to home ↗</Link></section>;
}

