import Image from "next/image";
import Link from "next/link";
import { emailLink, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("About", "Job San Biju — filmmaker and cinematographer. Documentary, music videos, video production and colour grading.", "/about");
export default function About() {
  return <article className="about-film">
    <header className="about-top"><Link href="/">JOB SAN BIJU</Link><Link href="/">Home &#8599;</Link></header>
    <div className="about-body">
      <figure className="about-still"><Image src="/images/about-portrait-lossless.webp" alt="A softly focused side profile outdoors beneath an evening sky" unoptimized fill sizes="(max-width: 896px) 90vw, 43vw" loading="eager" /></figure>
      <section className="about-bio"><h1>I&#8217;m Job</h1><p className="about-introduction">A filmmaker, cinematographer, and colourist.</p><p>I work across documentaries, music videos, and video for trades and businesses. I’m interested in the choices that give a film its character: the light, the pacing, the colour, and what stays outside the frame.</p><p>I can join a project for filming or post-production, or take it from development through to the finished film.</p><section className="about-contact" aria-label="Contact"><div className="about-invitation"><p>Have an idea you’d like to bring to life?</p></div><a className="about-email" href={emailLink()}>Reach out &#8599;</a><a className="about-social" href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram &#8599;</a></section></section>
    </div>

    <footer className="about-love">I Love You</footer>
  </article>;
}
