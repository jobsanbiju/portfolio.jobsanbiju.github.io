"use client";
import { useEffect, useRef, useState } from "react";
import { emailLink } from "@/content/site";
import Link from "next/link";

export function BookCallButton({ autoFocus = false }: { autoFocus?: boolean }) {
 const [state, setState] = useState<"idle" | "loading" | "error">("idle");
 const cleanup = useRef<() => void>(() => {});
 const active = useRef(true);
 useEffect(() => { active.current = true; return () => { active.current = false; cleanup.current(); }; }, []);
 async function openCalendar() {
  if (state === "loading") return;
  cleanup.current();
  setState("loading");
  let cancelled = false;
  let unsubscribe = () => {};
  const timer = setTimeout(() => { if (active.current) setState("error"); }, 12000);
  cleanup.current = () => { cancelled = true; clearTimeout(timer); unsubscribe(); };
  try {
   const { getCalApi } = await import("@calcom/embed-react");
   const cal = await getCalApi({ namespace: "trades-book" });
   if (!active.current || cancelled) return;
   const ready = () => { clearTimeout(timer); if (active.current) setState("idle"); };
   cal("on", { action: "linkReady", callback: ready });
   unsubscribe = () => cal("off", { action: "linkReady", callback: ready });
   cal("ui", { hideEventTypeDetails: false, layout: "month_view", theme: "dark" });
   cal("modal", { calLink: "jobsanbiju/trades-book", config: { layout: "month_view", useSlotsViewOnSmallScreen: "true" } });
  } catch {
   clearTimeout(timer);
   if (active.current) setState("error");
  }
 }
 return <div className="book-call-control"><button autoFocus={autoFocus} type="button" className="trades-service-cta" aria-busy={state === "loading"} onClick={() => void openCalendar()}>{state === "loading" ? "Opening calendar…" : state === "error" ? "Try calendar again" : "Book a call"}</button><p className="booking-privacy">Opens Cal.com, which uses security cookies, to choose a time. <Link href="/privacy">Privacy</Link></p>{state === "error" && <p role="status" className="booking-help">The calendar is taking longer than expected. Try again or <a href={emailLink("Book a trades consultation")}>email to arrange a call.</a></p>}</div>;
}
export function TradesBooking() {
 return <div className="trades-booking"><BookCallButton /><p className="trades-call-duration">15-minute phone call.</p><p className="trades-booking-email">Prefer email? <a href={emailLink("Video for my trade business")}>Reach out</a></p></div>;
}
