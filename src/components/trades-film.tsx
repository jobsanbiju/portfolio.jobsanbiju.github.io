"use client";
import { useEffect, useRef, useState } from "react";

export function TradesFilm() {
 const ref = useRef<HTMLVideoElement>(null);
 const toggle = useRef<() => void>(() => {});
 const [playing, setPlaying] = useState(false);
 useEffect(() => {
  const video = ref.current!;
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  let visible = false;
  let wantsPlay = !preference.matches && !saveData;
  const sync = () => {
   if (!visible || document.hidden || !wantsPlay) { video.pause(); return; }
   video.src ||= "/video/trades-bg.mp4";
   void video.play().catch(() => {});
  };
  const preferenceChanged = () => { wantsPlay = !preference.matches && !saveData; sync(); };
  toggle.current = () => { wantsPlay = video.paused; sync(); };
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  observer.observe(video);
  preference.addEventListener("change", preferenceChanged);
  document.addEventListener("visibilitychange", sync);
  return () => {
   observer.disconnect();
   preference.removeEventListener("change", preferenceChanged);
   document.removeEventListener("visibilitychange", sync);
   toggle.current = () => {};
   video.pause();
  };
 }, []);
 return <><video ref={ref} className="trades-film" muted loop playsInline preload="none" poster="/images/trades-poster.webp" aria-hidden="true" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setPlaying(false)} /><button type="button" className="trades-motion" aria-label={playing ? "Pause background film" : "Play background film"} onClick={() => toggle.current()}>{playing ? "Pause film" : "Play film"}</button></>;
}
