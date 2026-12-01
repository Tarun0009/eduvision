"use client";

import { useEffect, useState } from "react";
import { useSiteContent } from "./ContentProvider";

export default function SitePreloader() {
  const { brand } = useSiteContent();
  const [phase, setPhase] = useState<"loading" | "leaving" | "done">("loading");

  useEffect(() => {
    const started = performance.now();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let readyTimer: ReturnType<typeof setTimeout>;
    let removeTimer: ReturnType<typeof setTimeout>;
    let closing = false;
    const finish = () => {
      if (closing) return;
      closing = true;
      readyTimer = setTimeout(() => {
        setPhase(reducedMotion ? "done" : "leaving");
        if (!reducedMotion) removeTimer = setTimeout(() => setPhase("done"), 600);
      }, reducedMotion ? 0 : Math.max(0, 900 - (performance.now() - started)));
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    // A slow third-party resource must never hold up the website.
    const deadline = setTimeout(finish, 1800);
    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(readyTimer);
      clearTimeout(removeTimer);
      clearTimeout(deadline);
    };
  }, []);

  if (phase === "done") return null;
  return <div className={`site-preloader${phase === "leaving" ? " is-leaving" : ""}`} aria-hidden="true">
    <div className="preloader-content">
      <div className="preloader-wordmark"><span>{brand.name}<svg viewBox="0 0 32 32" fill="none"><path d="M16 0c2.5 9.5 6.5 13.5 16 16-9.5 2.5-13.5 6.5-16 16C13.5 22.5 9.5 18.5 0 16 9.5 13.5 13.5 9.5 16 0Z" fill="currentColor" /></svg></span></div>
      <div className="preloader-rule"><span /></div>
      <p>Education. Careers. Growth.</p>
    </div>
    <span className="preloader-caption">A wider world awaits.</span>
  </div>;
}
