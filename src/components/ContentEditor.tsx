"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Image from "next/image";
import { doc, getDoc, runTransaction, serverTimestamp } from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { auth, db, storage } from "@/lib/firebase";
import { defaultContent, safeImage, validateContent, withContentDefaults, type SiteContent } from "@/lib/site-content";
import ContentProvider from "@/components/providers/ContentProvider";
import HomePage from "@/features/home/HomePage";
import PathwayPage from "@/features/pathways/PathwayPage";
import ContentSections from "@/components/sections/ContentSections";
import AboutPage from "@/features/about/AboutPage";
import ServicePage from "@/features/services/ServicePage";

type FieldValue = string | boolean | FieldValue[] | { [key: string]: FieldValue };
const UploadContext = createContext<(uploading: boolean) => void>(() => {});
const labels: Record<string, string> = {
  brand: "Brand & navigation", home: "Home page", study: "Study abroad", work: "Work abroad", contact: "Contact & enquiry form", pages: "Additional pages",
  href: "Link address", imageUrl: "Image", imageAlt: "Image description (for accessibility)", cta: "Button text", slug: "Page address", visible: "Show on website", sections: "Content sections", code: "Country code", examples: "Universities / example roles", interests: "Courses / roles", countries: "Destinations", faqs: "Frequently asked questions",
  goals: "Enquiry options",
  about: "About & team", india: "Domestic Study", marketing: "Digital marketing", testimonials: "Testimonials",
  consentConfirmed: "Permission confirmed to publish this real testimonial", sourceUrl: "Original review URL (optional)", mapUrl: "Office map URL (optional)", preparation: "First-call checklist",
  whatsappNumber: "WhatsApp number (include country code)", socialLinks: "Social profile links",
};
function labelFor(key: string) { return labels[key] ?? key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase()); }
function itemTitle(value: FieldValue, index: number) {
  if (typeof value === "object" && !Array.isArray(value)) return String(value.title || value.name || value.country || value.question || value.label || `Item ${index + 1}`);
  return `Item ${index + 1}`;
}

function ImageField({ value, onChange, id, logo = false }: { value: string; onChange: (value: string) => void; id: string; logo?: boolean }) {
  const setUploading = useContext(UploadContext);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return <div className="field"><label htmlFor={id}>{logo ? "Logo image URL (optional)" : "Image URL"}</label><input id={id} value={value} type="text" placeholder="https://… or /images/…" onChange={(event) => onChange(event.target.value)} /><span className="field-help">Use an HTTPS link, a bundled /images/ path, or upload a JPG, PNG, or WebP (up to 5 MB).{logo && " Leave blank to use the supplied EduVision logo."}</span>
    <label className="upload-label">{busy ? "Uploading…" : "Upload image"}<input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy || !storage} onChange={async (event) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file || !storage) return;
      setError("");
      if (file.size > 5 * 1024 * 1024 || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) { setError("Choose a JPG, PNG, or WebP smaller than 5 MB."); return; }
      setBusy(true);
      setUploading(true);
      try {
        const target = ref(storage, `site-media/${crypto.randomUUID()}`);
        await uploadBytes(target, file, { contentType: file.type });
        onChange(await getDownloadURL(target));
      } catch { setError("Upload failed. Check your connection and ask your site manager to check Storage access if this continues."); }
      finally { setBusy(false); setUploading(false); }
    }} /></label>
    {safeImage(value) && <Image className="editor-image" src={safeImage(value)} alt="Selected image preview" width={240} height={160} unoptimized />}
    {error && <p className="admin-error" role="alert">{error}</p>}
  </div>;
}

function Fields({ value, template, path, onChange }: { value: FieldValue; template: FieldValue; path: string; onChange: (value: FieldValue) => void }) {
  if (Array.isArray(value)) {
    const itemTemplate = (template as FieldValue[])[0];
    return <div className="editor-list">
      {value.map((item, index) => <div className="editor-list-item" key={`${path}-${index}`}>
        <div className="item-toolbar"><strong>{itemTitle(item, index)}</strong><div><button type="button" disabled={index === 0} aria-label={`Move ${itemTitle(item, index)} up`} onClick={() => { const next = [...value]; [next[index - 1], next[index]] = [next[index], next[index - 1]]; onChange(next); }}>↑</button><button type="button" disabled={index === value.length - 1} aria-label={`Move ${itemTitle(item, index)} down`} onClick={() => { const next = [...value]; [next[index + 1], next[index]] = [next[index], next[index + 1]]; onChange(next); }}>↓</button><button className="danger-link" type="button" onClick={() => { if (window.confirm(`Remove ${itemTitle(item, index)}? This takes effect when you publish.`)) onChange(value.filter((_, i) => i !== index)); }}>Remove</button></div></div>
        {typeof item === "object" ? <details><summary>Edit {itemTitle(item, index)}</summary><Fields value={item} template={itemTemplate} path={`${path}-${index}`} onChange={(next) => onChange(value.map((old, i) => i === index ? next : old))} /></details> : <Fields value={item} template={itemTemplate} path={`${path}-${index}`} onChange={(next) => onChange(value.map((old, i) => i === index ? next : old))} />}
      </div>)}
      <button className="button button-outline" type="button" disabled={value.length >= 50} onClick={() => onChange([...value, structuredClone(itemTemplate)])}>+ Add {labelFor(path.split("-").at(-1) ?? "item").toLowerCase()}</button>
      {!value.length && <p className="field-help">No items yet. Add one to get started.</p>}
    </div>;
  }
  if (typeof value === "object") return <div className="editor-fields">{Object.entries(value).map(([key, field]) => {
    if (path === "home-hero" && key === "note") return null;
    const fieldPath = `${path}-${key}`;
    const update = (next: FieldValue) => onChange({ ...value, [key]: next });
    if (typeof field === "object") return <fieldset className="editor-group" key={key}><legend>{labelFor(key)}</legend><Fields value={field} template={(template as Record<string, FieldValue>)[key]} path={fieldPath} onChange={update} /></fieldset>;
    if (key === "imageUrl" || key === "logoUrl") return <ImageField key={key} id={fieldPath} value={String(field)} onChange={update} logo={key === "logoUrl"} />;
    if (typeof field === "boolean") return <label className="checkbox-field" key={key}><input type="checkbox" checked={field} onChange={(event) => update(event.target.checked)} />{labelFor(key)}</label>;
    const long = /description|text|answer|message|privacy|address|bio|quote|story$|audience$|scope$|credentials/i.test(key);
    return <div className="field" key={key}><label htmlFor={fieldPath}>{labelFor(key)}</label>{long ? <textarea id={fieldPath} rows={3} value={field} maxLength={5000} onChange={(event) => update(event.target.value)} /> : <input id={fieldPath} value={field} maxLength={5000} onChange={(event) => update(event.target.value)} />}{key === "slug" && <span className="field-help">Page link: /page?slug={field}. Published pages also appear in the footer.</span>}{key === "href" && <span className="field-help">{path.startsWith("brand-socialLinks") ? "Paste your full https:// social profile URL. Leave blank to hide this icon." : "Examples: /study-abroad, /#book, /page?slug=about, or https://example.com"}</span>}{key === "whatsappNumber" && <span className="field-help">Include the country code, without a leading zero. Leave blank to hide the floating button.</span>}</div>;
  })}</div>;
  return <div className="field"><label htmlFor={path}>Text</label><input id={path} value={String(value)} maxLength={5000} onChange={(event) => onChange(event.target.value)} /></div>;
}

export default function ContentEditor({ demo = false, onDirtyChange }: { demo?: boolean; onDirtyChange?: (dirty: boolean) => void }) {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [saved, setSaved] = useState(JSON.stringify(defaultContent));
  const [published, setPublished] = useState<SiteContent>(defaultContent);
  const [revisions, setRevisions] = useState({ draft: 0, published: 0 });
  const [loading, setLoading] = useState(!demo);
  const [loadError, setLoadError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [section, setSection] = useState<keyof SiteContent>("home");
  const [preview, setPreview] = useState(false);
  const [previewPage, setPreviewPage] = useState("home");
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const dirty = JSON.stringify(content) !== saved;

  useEffect(() => {
    if (demo || !db) return;
    let cancelled = false;
    Promise.all([getDoc(doc(db, "siteContent", "draft")), getDoc(doc(db, "siteContent", "published"))]).then(([draft, live]) => {
      if (cancelled) return;
      const draftData = draft.data();
      const liveData = live.data();
      const next = draftData?.content ?? liveData?.content ?? defaultContent;
      if (validateContent(next).length || (liveData && validateContent(liveData.content).length)) throw new Error("Invalid stored content");
      setContent(withContentDefaults(next));
      setSaved(JSON.stringify(withContentDefaults(next)));
      setPublished(withContentDefaults(liveData?.content ?? defaultContent));
      setRevisions({ draft: draftData?.revision ?? 0, published: liveData?.revision ?? 0 });
    }).catch(() => { if (!cancelled) { setLoadError(true); setErrors(["Couldn’t load your saved content. Reload to try again. Editing is disabled to protect existing work."]); } }).finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [demo]);

  useEffect(() => { onDirtyChange?.(dirty || uploading); }, [dirty, uploading, onDirtyChange]);
  useEffect(() => {
    if (!dirty && !uploading) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, uploading]);

  async function save(publish: boolean) {
    const problems = validateContent(content);
    setErrors(problems);
    setNotice("");
    if (problems.length || !db || demo || !auth?.currentUser) return;
    const firestore = db;
    const uid = auth.currentUser.uid;
    setBusy(true);
    try {
      await runTransaction(firestore, async (transaction) => {
        const draftRef = doc(firestore, "siteContent", "draft");
        const liveRef = doc(firestore, "siteContent", "published");
        const draft = await transaction.get(draftRef);
        const live = await transaction.get(liveRef);
        if ((draft.data()?.revision ?? 0) !== revisions.draft || (publish && (live.data()?.revision ?? 0) !== revisions.published)) throw new Error("Another admin saved changes. Copy your edits before reloading to get the latest version.");
        const data = { content, updatedAt: serverTimestamp(), updatedBy: uid, schemaVersion: 1 };
        transaction.set(draftRef, { ...data, revision: revisions.draft + 1 });
        if (publish) transaction.set(liveRef, { ...data, revision: revisions.published + 1 });
      });
      setSaved(JSON.stringify(content));
      setRevisions((current) => ({ draft: current.draft + 1, published: current.published + (publish ? 1 : 0) }));
      if (publish) setPublished(content);
      setNotice(publish ? "Published. Your changes are now live on the website." : "Draft saved. The live website has not changed.");
    } catch (error) { setErrors([error instanceof Error && error.message.startsWith("Another admin") ? error.message : "Couldn’t save changes. Your edits are still here. Check your connection and try again."]); }
    finally { setBusy(false); }
  }

  if (loading) return <p className="notice" role="status">Loading website content…</p>;
  return <UploadContext.Provider value={setUploading}><div className="content-editor">
    {demo && <p className="notice">Editor demo — try the controls and preview. Changes here are not saved or published. Connect Firebase and sign in to manage the live website.</p>}
    <div className="editor-toolbar"><div><h2>Website content</h2><p role="status">{uploading ? "Uploading image…" : demo ? "Demo changes only" : dirty ? "You have unsaved changes" : "All edits saved"} · {JSON.stringify(content) === JSON.stringify(published) ? "Matches live content" : "Unpublished changes"}</p></div><div className="toolbar-actions"><button className="button button-outline" type="button" disabled={uploading} onClick={() => setPreview(!preview)}>{preview ? "Back to editor" : "Preview"}</button><button className="button button-outline" type="button" disabled={busy || uploading || demo || loadError || !dirty} onClick={() => void save(false)}>Save draft</button><button className="button button-dark" type="button" disabled={busy || uploading || demo || loadError} onClick={() => void save(true)}>{busy ? "Saving…" : "Publish changes"}</button></div></div>
    {notice && <p className="form-feedback success" role="status">{notice}</p>}
    {errors.length > 0 && <div className="admin-error" role="alert"><strong>Please check the following:</strong><ul>{errors.map((error, index) => <li key={index}>{error}</li>)}</ul></div>}
    {preview ? <><div className="preview-toolbar"><label htmlFor="preview-page">Preview page</label><select id="preview-page" value={previewPage} onChange={(event) => setPreviewPage(event.target.value)}><option value="home">Home</option><option value="about">About &amp; team</option><option value="india">Domestic Study</option><option value="marketing">Digital marketing</option><option value="study">Study abroad</option><option value="work">Work abroad</option>{content.pages.map((page, index) => <option key={index} value={`page-${index}`}>{page.title}</option>)}</select><span>Preview of your current edits. Links are disabled.</span></div><div className="site-preview" onClickCapture={(event) => { if ((event.target as HTMLElement).closest("a")) { event.preventDefault(); event.stopPropagation(); } }}><ContentProvider preview={content}>{previewPage === "home" ? <HomePage preview /> : previewPage === "about" ? <AboutPage preview /> : previewPage === "india" || previewPage === "marketing" ? <ServicePage kind={previewPage} preview /> : previewPage === "study" || previewPage === "work" ? <PathwayPage kind={previewPage} preview /> : (() => { const page = content.pages[Number(previewPage.slice(5))]; return page ? <><div className="page-hero container"><h1>{page.title}</h1><p>{page.description}</p></div><ContentSections sections={page.sections} /></> : <p>Choose a page to preview.</p>; })()}</ContentProvider></div></> : <div className="editor-layout"><nav className="editor-navigation" aria-label="Content sections">{(Object.keys(defaultContent) as (keyof SiteContent)[]).map((key) => <button key={key} type="button" aria-pressed={section === key} disabled={uploading} onClick={() => setSection(key)}>{labelFor(key)}</button>)}<button type="button" disabled={busy || uploading || loadError} onClick={() => { if (window.confirm("Replace your current edits with the live website content? Your saved draft stays unchanged until you save again.")) { setContent(structuredClone(published)); setErrors([]); setNotice(""); } }}>Restore live content</button></nav><fieldset className="editor-panel" disabled={busy || uploading || loadError}><legend>{labelFor(section)}</legend><p className="field-help">Edit the fields below. Add, reorder, or remove items, then preview and publish when you’re ready.</p><Fields key={section} value={content[section] as FieldValue} template={defaultContent[section] as FieldValue} path={section} onChange={(value) => { setContent((current) => ({ ...current, [section]: value })); setNotice(""); }} /></fieldset></div>}
  </div></UploadContext.Provider>;
}
