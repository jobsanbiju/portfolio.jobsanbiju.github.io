import Link from "next/link";
import { emailLink, isTradesSite, portfolioUrl } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Privacy", "How this website handles visits, project enquiries and optional call bookings. Contact Job San Biju with privacy questions.", "/privacy");

export default function Privacy() {
  return <article className="about-film privacy-page">
    <header className="about-top">
      <Link href={isTradesSite ? portfolioUrl : "/"}>JOB SAN BIJU</Link>
      <Link href="/">Home</Link>
    </header>
    <section className="about-bio privacy-copy">
      <h1>Privacy</h1>
      <p>This site has no analytics or advertising trackers and sets no cookies of its own. Fonts and films load directly from this site. Hosting receives connection details, such as your IP address.</p>
      <p>Email enquiries are used to respond and discuss your project.</p>
      <p>Choosing “Book a call” loads Cal.com, which handles your booking details, uses Cloudflare security cookies and may load a Google-hosted profile image. Read <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer">Cal.com’s privacy policy</a>, or email instead.</p>
      <p>For privacy questions or requests to access, correct or delete your information, email <a href={emailLink("Privacy enquiry")}>job@jobsanbiju.com</a>.</p>
    </section>
  </article>;
}
