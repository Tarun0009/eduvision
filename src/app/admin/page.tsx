"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { getIdTokenResult, onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from "firebase/auth";
import { auth, firebaseConfigured } from "@/lib/firebase";
import ContentEditor from "@/components/ContentEditor";
import EnquiryManager from "@/components/EnquiryManager";
import BrandLogo from "@/components/layout/BrandLogo";

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(firebaseConfigured);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("content");
  const [contentDirty, setContentDirty] = useState(false);
  const [leadDirty, setLeadDirty] = useState(false);
  const [demo, setDemo] = useState(false);
  const dirty = contentDirty || leadDirty;
  useEffect(() => {
    if (!auth) return;
    let generation = 0;
    const unsubscribe = onAuthStateChanged(auth, async (current) => {
      const version = ++generation;
      setUser(current); setIsAdmin(false); setLoading(true); setError("");
      try {
        if (current) {
          const token = await getIdTokenResult(current);
          if (version !== generation) return;
          setIsAdmin(token.claims.admin === true);
          if (token.claims.admin !== true) setError("This account doesn’t have EduVision admin access.");
        }
      } catch { if (version === generation) setError("Couldn’t verify admin access. Please sign in again."); }
      finally { if (version === generation) setLoading(false); }
    });
    return () => { generation++; unsubscribe(); };
  }, []);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!auth) return;
    const data = new FormData(event.currentTarget); setBusy(true); setError("");
    try { await signInWithEmailAndPassword(auth, String(data.get("email") ?? "").trim(), String(data.get("password") ?? "")); }
    catch { setError("Couldn’t sign in. Check your email and password and try again."); }
    finally { setBusy(false); }
  }
  const workspace = (demoMode: boolean) => <><div className="admin-tabs" role="group" aria-label="Admin workspace"><button type="button" aria-pressed={tab === "content"} onClick={() => setTab("content")}>Website content</button><button type="button" aria-pressed={tab === "leads"} onClick={() => setTab("leads")}>Enquiries</button><Link href="/" target="_blank" rel="noopener noreferrer">View website</Link></div><div hidden={tab !== "content"}><ContentEditor demo={demoMode} onDirtyChange={setContentDirty} /></div><div hidden={tab !== "leads"}><EnquiryManager demo={demoMode} onDirtyChange={setLeadDirty} /></div></>;

  return <main className="admin-page"><header className="admin-header"><Link className="brand" href="/" aria-label="EduVision home" onClick={(event) => { if (dirty && !window.confirm("Discard unsaved changes and leave the editor?")) event.preventDefault(); }}><BrandLogo /></Link>{user && <button type="button" onClick={async () => { if (!auth || (dirty && !window.confirm("Discard unsaved changes and sign out?"))) return; try { await signOut(auth); setContentDirty(false); setLeadDirty(false); } catch { setError("Couldn’t sign out. Please try again."); } }}>Sign out</button>}</header><div className="admin-wrap"><p className="eyebrow">EDUVISION · ADMIN</p><h1>Website manager</h1><p className="admin-subtitle">Update your website, publish content, and follow up with enquiries.</p>
    {!firebaseConfigured ? <><div className="admin-card"><h2>Your admin workspace is ready</h2><p>Connect Firebase to enable secure sign-in, saved content, image uploads, enquiries, and publishing. The demos below use fictional or unpublished content and do not send messages.</p><button className="button button-dark" type="button" onClick={() => { if (dirty && !window.confirm("Discard unsaved demo changes?")) return; setDemo(!demo); setContentDirty(false); setLeadDirty(false); }}>{demo ? "Close editor demo" : "Try the content editor"}</button></div>{demo && workspace(true)}</> : loading ? <p role="status">Loading your dashboard…</p> : !user ? <div className="admin-card admin-login"><h2>Sign in to manage your website</h2><form className="lead-form" onSubmit={login}><div className="field"><label htmlFor="admin-email">Email address</label><input id="admin-email" name="email" type="email" autoComplete="username" required /></div><div className="field"><label htmlFor="admin-password">Password</label><input id="admin-password" name="password" type="password" autoComplete="current-password" required /></div>{error && <p className="admin-error" role="alert">{error}</p>}<button className="submit-button" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button></form></div> : !isAdmin ? <p className="admin-error" role="alert">{error || "This account does not have admin access."}</p> : workspace(false)}
  </div></main>;
}
