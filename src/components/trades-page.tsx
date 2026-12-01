import { TradesBooking } from "./trades-booking";
import { ServiceFilm } from "./service-film";
import { ServiceEnquiry } from "./service-enquiry";
import { TradesFilm } from "./trades-film";
import Link from "next/link";

export function TradesPage() {
 return <article className="trades-page" id="trades-top">
  <section className="trades-hero" aria-labelledby="trades-title">
   <TradesFilm />
   <header className="trades-header"><div className="trades-brand"><span>JOB SAN BIJU</span><span>Video Marketing &amp; Production</span></div><a href="#trades-contact">Reach out ↗</a></header>
   <div className="trades-opening">
    <h1 id="trades-title">Get Seen.<br/>Get Trusted.<br/><span className="trades-title-accent">Get More Jobs.</span></h1>
    <p>Video marketing &amp; production for trades and contractors.<br/>Turn the work you&#39;re already doing into a reason to hire you.</p>
    <div className="trades-hero-actions"><a className="trades-action" href="#trades-offer">View services <span aria-hidden="true">↓</span></a></div>
   </div>
  </section>
  <section id="trades-offer" className="trades-offer" aria-labelledby="trades-services-title">
   <h2 id="trades-services-title">What do you need?</h2>
   <fieldset className="trades-picker">
    <legend className="sr-only">Choose a video service</legend>
    <input type="radio" name="trades-service" id="service-business" defaultChecked /><label htmlFor="service-business">Build trust</label>
    <input type="radio" name="trades-service" id="service-project" /><label htmlFor="service-project">Show your work</label>
    <input type="radio" name="trades-service" id="service-social" /><label htmlFor="service-social">Stay visible</label>
    <div className="trades-service-view">
     <ServiceFilm />
     <div className="trades-service-panel service-project"><p className="trades-service-kind">Project films</p><h3>Let them see<br/>the quality.</h3><p>A film of your process and the finished job, for customers deciding who to hire.</p><details className="trades-more"><summary>Find out more</summary><p>We’ll discuss which project to film, the stages worth capturing, and where you want to use the finished video.</p></details><ServiceEnquiry label="Discuss a project film" subject="Project film enquiry" id="enquiry-project" /></div>
     <div className="trades-service-panel service-business"><p className="trades-service-kind">Business introductions</p><h3>Put your team<br/>in the picture.</h3><p>A short introduction to your people, your services, and how you work.</p><details className="trades-more"><summary>Find out more</summary><p>We’ll work out who should be on camera and what customers need to know about your business.</p></details><ServiceEnquiry label="Discuss an introduction" subject="Business introduction video enquiry" id="enquiry-business" /></div>
     <div className="trades-service-panel service-social"><p className="trades-service-kind">Social content</p><h3>More of your work.<br/>Out in the world.</h3><p>Short videos from your job sites, edited for your social channels.</p><details className="trades-more"><summary>Find out more</summary><p>We’ll discuss your channels, the topics to cover, and the video formats you need.</p></details><ServiceEnquiry label="Discuss social content" subject="Social content enquiry" id="enquiry-social" /></div>
    </div>
   </fieldset>
  </section>
  <section id="trades-contact" className="trades-contact-strip" aria-labelledby="trades-contact-title"><div><h2 id="trades-contact-title">Have a job in mind?</h2><p>Tell me what you do and what you&#39;ve got coming up.</p></div><TradesBooking /></section>
  <footer className="trades-footer"><span>Video marketing &amp; production</span><Link href="/privacy">Privacy</Link><a href="https://jobsanbiju.com">By Job San Biju</a></footer>
 </article>;
}
