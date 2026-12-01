"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { tradesPath } from "@/content/site";


export function CinemaHome() {
  const water = useRef<HTMLVideoElement>(null);
  const nature = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const control = useRef<(action: "toggle" | "retry") => void>(() => {});
  useEffect(() => {
    const videos = [water.current!, nature.current!];
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 700px)").matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let desired = !preference.matches && !connection?.saveData;
    let active = true;
    let generation = 0;
    const sources = mobile
      ? ["/video/water-mobile.mp4", "/video/nature-mobile.mp4"]
      : ["/video/water-bg.mp4", "/video/nature-bg-v2.mp4"];
    function updateState() {
      if (!active) return;
      setPlaying(videos.some(v => !v.paused && !v.error));
      setFailed(videos.some(v => Boolean(v.error)));
    }
    async function sync() {
      const request = ++generation;
      if (!desired || document.hidden) { videos.forEach(v => v.pause()); updateState(); return; }
      videos.forEach((video, index) => { if (!video.getAttribute("src")) video.src = sources[index]; });
      const results = await Promise.allSettled(videos.map(v => v.play()));
      if (!active || request !== generation) return;
      if (results.every(r => r.status === "rejected")) desired = false;
      updateState();
      // Autoplay denial is recoverable through the play control, not a media error.
      setFailed(results.some(r => r.status === "rejected" && r.reason?.name !== "NotAllowedError" && r.reason?.name !== "AbortError"));
    }
    function preferenceChanged() { desired = !preference.matches && !connection?.saveData; void sync(); }
    control.current = action => {
      if (action === "retry") { videos.filter(v => v.error).forEach(v => v.load()); desired = true; }
      else desired = !desired;
      void sync();
    };
    videos.forEach(v => { v.addEventListener("error", updateState); v.addEventListener("playing", updateState); v.addEventListener("pause", updateState); });
    void sync();
    document.addEventListener("visibilitychange", sync);
    preference.addEventListener("change", preferenceChanged);
    return () => { active = false; generation++; control.current = () => {}; document.removeEventListener("visibilitychange", sync); preference.removeEventListener("change", preferenceChanged); videos.forEach(v => { v.removeEventListener("error", updateState); v.removeEventListener("playing", updateState); v.removeEventListener("pause", updateState); v.pause(); }); };
  }, []);
  return <section className="cinema-home" aria-label="Job San Biju filmmaker">
    <video ref={water} className="water-background" muted loop playsInline preload="none" poster="/images/water-poster.webp" aria-hidden="true" tabIndex={-1}></video>
    <div className="cinema-composition">
      <div className="nature-frame">
        <video ref={nature} muted loop playsInline preload="none" poster="/images/nature-poster-v2.webp" aria-hidden="true" tabIndex={-1}></video>
        <div className="cinema-title"><h1>JOB SAN BIJU</h1><p>FILMMAKER</p></div>
      </div>
      <nav className="cinema-nav" aria-label="Production and about">
        <div className="cinema-nav-side cinema-nav-left"><Link href="/production/documentary">Documentary</Link>
        <Link href={tradesPath}>Trades</Link></div>
        <Link href="/production/music-video">Music video</Link>
        <div className="cinema-nav-side cinema-nav-right"><Link href="/production/colour-grading">Color</Link>
        <Link href="/about">About / Contact</Link></div>
      </nav>
    </div>
    <footer className="cinema-footer"><Link href="/privacy">Privacy</Link></footer>
    {failed && <p className="motion-message" role="status">Some motion is unavailable. <button onClick={() => control.current("retry")}>Retry</button></p>}
    <button title={playing ? "Pause background videos" : "Play background videos"} className="motion-control" onClick={() => control.current("toggle")} aria-label={playing ? "Pause background videos" : "Play background videos"}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">{playing ? <><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></> : <path d="M7 3 21 12 7 21Z" />}</svg></button>
  </section>;
}
