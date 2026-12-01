"use client";

import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";
import { useSiteContent } from "./ContentProvider";
import { safeHref } from "@/lib/site-content";

export default function ExploreSearch() {
  const searchId = useId();
  const resultsId = `${searchId}-results`;
  const content = useSiteContent();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const results = useMemo(() => {
    const items = content.home.services.filter((service) => service.visible).map((service) => ({ title: service.title, category: "Service", href: safeHref(service.href), keywords: service.description }));
    for (const kind of ["study", "work"] as const) {
      for (const country of content[kind].countries) {
        const base = `/${kind}-abroad?country=${encodeURIComponent(country.country)}`;
        items.push({ title: country.country, category: content[kind].label, href: base, keywords: country.tagline });
        for (const interest of country.interests) items.push({ title: interest, category: `${country.country} · ${content[kind].label}`, href: `${base}&interest=${encodeURIComponent(interest)}`, keywords: `${country.country} ${interest}` });
      }
    }
    const words = query.toLowerCase().trim().split(/\s+/);
    return items.filter((item) => words.every((word) => `${item.title} ${item.category} ${item.keywords}`.toLowerCase().includes(word))).slice(0, 7);
  }, [content, query]);

  return <div className="explore-search" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); input.current?.focus(); setOpen(false); } }}>
    <form role="search" onSubmit={(event) => { event.preventDefault(); setOpen(true); input.current?.focus(); }}>
      <span className="search-symbol" aria-hidden="true">⌕</span>
      <label className="visually-hidden" htmlFor={searchId}>Search services, countries, or courses</label>
      <input ref={input} id={searchId} type="search" autoComplete="off" placeholder="What would you like to explore?" value={query} onChange={(event) => { setQuery(event.target.value); setOpen(true); }} onFocus={() => { if (query) setOpen(true); }} aria-controls={open ? resultsId : undefined} />
      <button type="submit" aria-label="Search options">→</button>
    </form>
    {open && <div className="explore-results" id={resultsId} role="region" aria-label="Search results"><p className="search-result-label" role="status">{results.length ? `${results.length} options to explore` : "No matching options yet"}</p>{results.length ? <ul>{results.map((result) => <li key={result.href}><Link href={result.href} onClick={() => setOpen(false)}><span><strong>{result.title}</strong><small>{result.category}</small></span><span aria-hidden="true">↗</span></Link></li>)}</ul> : <div className="search-empty"><p>Try a country, course, or service. An advisor can also help you find your next step.</p><Link href="/#book" onClick={() => setOpen(false)}>Talk to an advisor →</Link></div>}</div>}
  </div>;
}
