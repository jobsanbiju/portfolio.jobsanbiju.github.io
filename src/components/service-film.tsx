"use client";
import { useEffect, useRef, useState } from "react";

export function ServiceFilm() {
 const video = useRef<HTMLVideoElement>(null);
 const toggle = useRef<() => void>(() => {});
 const [playing, setPlaying] = useState(false);
 useEffect(() => {
  const v = video.current!;
  const fieldset = v.closest('fieldset')!;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  let visible = false;
  let wantsPlay = !motion.matches && !saveData;
  let selected = '';
  const sync = () => {
   const id = fieldset.querySelector<HTMLInputElement>('input:checked')?.id || 'service-business';
   if (selected !== id) {
    selected = id;
    v.pause();
    v.removeAttribute('src');
    v.poster = `/images/${id}.webp`;
    v.load();
   }
   if (!visible || document.hidden || !wantsPlay) { v.pause(); return; }
   if (!v.getAttribute('src')) v.src = `/video/${id}.mp4`;
   void v.play().catch(() => {});
  };
  const preference = () => { wantsPlay = !motion.matches && !saveData; sync(); };
  toggle.current = () => { wantsPlay = v.paused; sync(); };
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, {threshold:0.1});
  observer.observe(v);
  fieldset.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  motion.addEventListener('change',preference);
  sync();
  return () => { observer.disconnect(); fieldset.removeEventListener('change',sync); document.removeEventListener('visibilitychange',sync); motion.removeEventListener('change',preference); toggle.current=()=>{}; v.pause(); };
 }, []);
 return <div className="trades-service-image"><video ref={video} muted loop playsInline preload="none" poster="/images/service-business.webp" aria-hidden="true" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>setPlaying(false)} /><button type="button" className="service-film-control" onClick={()=>toggle.current()} aria-label={playing?'Pause service video':'Play service video'}>{playing?'Pause film':'Play film'}</button></div>;
}
