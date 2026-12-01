"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useSiteContent } from "./ContentProvider";
import { safeHref } from "@/lib/site-content";

export default function ExploreMenu({ onNavigate }: { onNavigate: () => void }) {
  const menuId = useId();
  const content = useSiteContent();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  const navigate = () => { setOpen(false); onNavigate(); };
  return <div className="explore-menu" ref={root} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }} onKeyDown={(event) => { if (event.key === "Escape" && open) { event.stopPropagation(); setOpen(false); trigger.current?.focus(); } }}>
    <button ref={trigger} type="button" className="explore-trigger" aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(!open)}>Explore options <span aria-hidden="true">⌄</span></button>
    {open && <div className="explore-dropdown" id={menuId}><div><h3>Our services</h3>{content.home.services.filter((item) => item.visible).map((item, index) => <Link key={index} href={safeHref(item.href)} onClick={navigate}>{item.title}<span aria-hidden="true">↗</span></Link>)}</div>{(["study", "work"] as const).map((kind) => <div key={kind}><h3>{content[kind].label}</h3>{content[kind].countries.map((country) => <Link key={country.country} href={`/${kind}-abroad?country=${encodeURIComponent(country.country)}`} onClick={navigate}>{country.country}<span aria-hidden="true">→</span></Link>)}</div>)}</div>}
  </div>;
}
