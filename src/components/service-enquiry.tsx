"use client";

import { useRef, useState } from "react";
import { BookCallButton } from "./trades-booking";
import { emailLink } from "@/content/site";

type Props = { label: string; subject: string; id: string };
export function ServiceEnquiry({ label, subject, id }: Props) {
 const [open, setOpen] = useState(false);
 const trigger = useRef<HTMLButtonElement>(null);
 return <div className="service-enquiry">
  {!open && <button ref={trigger} className="trades-service-cta" type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(true)}>{label} <span aria-hidden="true">+</span></button>}
  {open && <div id={id} className="service-enquiry-options" role="group" aria-label={label} onKeyDown={event => { if (event.key === "Escape") { setOpen(false); requestAnimationFrame(() => trigger.current?.focus()); } }}>
   <BookCallButton autoFocus />
   <a className="trades-service-cta service-enquiry-email" href={emailLink(subject)}>Email <span aria-hidden="true">↗</span></a>
  </div>}
 </div>;
}

