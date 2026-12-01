import { notFound } from "next/navigation";
import Link from "next/link";
import { site, emailLink, isTradesSite, services } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Contact", "Discuss a video production project with Job San Biju. Enquiries for trades, music videos, and documentary production.", "/contact");
export default function Contact() {
  if (isTradesSite) notFound();
  return <><section className="page-hero contact-page shell"><p className="eyebrow">Start a conversation</p><h1>Every film starts<br />with a <span className="accent">hello.</span></h1><div className="contact-layout"><div><a className="email-link" href={emailLink()}>{site.email}</a><p className="contact-description">Tell us what you have in mind, who it’s for, and when you’d like to make it happen. A rough idea is enough to start.</p></div><div className="enquiry-list"><p className="eyebrow">What are you making?</p>{services.map(s => <a key={s.number} href={emailLink(s.subject)}>{s.name}</a>)}<a href={emailLink("Other production enquiry")}>Something else</a><p className="muted small">These links open your email app with a project subject ready to go.</p></div></div></section><footer className="site-footer shell"><Link href="/privacy">Privacy</Link></footer></>;
}
