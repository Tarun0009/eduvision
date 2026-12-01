"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  getIdTokenResult,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { auth, db, firebaseConfigured } from "@/lib/firebase";
import ContentEditor from "@/components/ContentEditor";
import BrandLogo from "@/components/BrandLogo";

type LeadStatus = "new" | "contacted" | "qualified" | "closed";
type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  goal: string;
  country: string;
  interest: string;
  section: string;
  status: LeadStatus;
  createdAt: Timestamp | null;
};

const leadStatuses: LeadStatus[] = ["new", "contacted", "qualified", "closed"];

function messageFromError(error: unknown) {
  if (error instanceof Error) return error.message;
  return "Something went wrong. Please try again.";
}

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("content");
  const [dirty, setDirty] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [updating, setUpdating] = useState<string | null>(null);
  const [demo, setDemo] = useState(false);
  const visibleLeads = leads.filter((lead) => (filter === "all" || lead.status === filter) && [lead.name, lead.email, lead.phone, lead.country, lead.goal, lead.interest].join(" ").toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    if (!auth || !db) {
      return;
    }
    const firebaseAuth = auth;
    const firestore = db;

    return onAuthStateChanged(firebaseAuth, async (currentUser) => {
      setLoading(true);
      setUser(currentUser);
      setIsAdmin(false);
      setError("");

      if (!currentUser) {
        setLeads([]);
        setLoading(false);
        return;
      }

      try {
        const token = await getIdTokenResult(currentUser);
        if (token.claims.admin !== true) {
          setLoading(false);
          setError("This account doesn’t have EduVision admin access.");
          return;
        }

        setIsAdmin(true);
        const result = await getDocs(query(collection(firestore, "leads"), orderBy("createdAt", "desc")));
        setLeads(result.docs.map((lead) => ({ id: lead.id, ...lead.data() }) as Lead));
      } catch (loadError) {
        console.error("Unable to load EduVision leads.", loadError);
        setError("Couldn’t load enquiries. Check the Firebase configuration and Firestore rules.");
      } finally {
        setLoading(false);
      }
    });
  }, []);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!auth) return;
    const formData = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      await signInWithEmailAndPassword(
        auth,
        String(formData.get("email") ?? "").trim(),
        String(formData.get("password") ?? ""),
      );
    } catch (loginError) {
      setError(messageFromError(loginError));
      setLoading(false);
    } finally {
      setBusy(false);
    }
  }

  async function handleStatusChange(id: string, status: LeadStatus) {
    if (!db) return;
    setError("");
    setUpdating(id);
    try {
      await updateDoc(doc(db, "leads", id), { status });
      setLeads((current) => current.map((lead) => lead.id === id ? { ...lead, status } : lead));
    } catch (updateError) {
      console.error("Unable to update lead status.", updateError);
      setError("Couldn’t update this enquiry. Please check the Firestore rules and try again.");
    } finally {
      setUpdating(null);
    }
  }

  async function removeLead(lead: Lead) {
    if (!db || !window.confirm(`Permanently delete the enquiry from ${lead.name}? This cannot be undone.`)) return;
    setUpdating(lead.id);
    setError("");
    try {
      await deleteDoc(doc(db, "leads", lead.id));
      setLeads((current) => current.filter((item) => item.id !== lead.id));
    } catch { setError("Couldn’t delete the enquiry. Please try again."); }
    finally { setUpdating(null); }
  }

  function exportLeads() {
    const escapeCell = (value: string) => '"' + (/^[\s]*[=+@-]/.test(value) ? "'" : "") + value.replaceAll('"', '""') + '"';
    const rows = [["Name", "Email", "Phone", "Goal", "Country", "Interest", "Status", "Received"], ...visibleLeads.map((lead) => [lead.name, lead.email, lead.phone, lead.goal, lead.country, lead.interest, lead.status, lead.createdAt?.toDate().toISOString() ?? ""])];
    const url = URL.createObjectURL(new Blob(["\uFEFF" + rows.map((row) => row.map((value) => escapeCell(value ?? "")).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "eduvision-enquiries.csv";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function handleSignOut() {
    if (!auth) return;
    if (dirty && !window.confirm("You have unsaved content changes. Sign out and discard them?")) return;
    try { await signOut(auth); setDirty(false); } catch { setError("Couldn’t sign out. Please try again."); }
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <Link className="brand" href="/" aria-label="EduVision home" onClick={(event) => { if (dirty && !window.confirm("Discard unsaved changes and leave the editor?")) event.preventDefault(); }}>
          <BrandLogo />
        </Link>
        {user && <button type="button" onClick={handleSignOut}>Sign out</button>}
      </header>
      <div className="admin-wrap">
        <div className="eyebrow"><span /> EDUVISION · ADMIN</div>
        <h1>Website manager</h1>
        <p className="admin-subtitle">Update your website, publish new content, and manage enquiries in one place.</p>

        {!firebaseConfigured ? (
          <><div className="admin-card"><h2>Your admin workspace is ready</h2><p>Connect Firebase once to enable secure sign-in, saved content, image uploads, and publishing. Ask your site manager to complete the setup in the project README.</p><button className="button button-dark" type="button" onClick={() => setDemo(!demo)}>{demo ? "Close editor demo" : "Try the content editor"}</button></div>{demo && <ContentEditor demo onDirtyChange={setDirty} />}</>
        ) : loading ? (
          <div className="admin-card"><p className="admin-info">Loading your dashboard…</p></div>
        ) : !user ? (
          <div className="admin-card admin-login">
            <strong>Sign in to manage your website</strong>
            <form className="lead-form" onSubmit={handleLogin}>
              <div className="field">
                <label htmlFor="admin-email">Email address</label>
                <input id="admin-email" name="email" type="email" autoComplete="username" required />
              </div>
              <div className="field">
                <label htmlFor="admin-password">Password</label>
                <input id="admin-password" name="password" type="password" autoComplete="current-password" required />
              </div>
              {error && <p className="admin-error" role="alert">{error}</p>}
              <button className="submit-button" type="submit" disabled={busy}>
                {busy ? "Signing in…" : "Sign in"} <span aria-hidden="true">→</span>
              </button>
            </form>
          </div>
        ) : !isAdmin ? (
          <div className="admin-card">
            <p className="admin-info">{error || "This account doesn’t have EduVision admin access."}</p>
          </div>
        ) : (
          <><div className="admin-tabs" role="group" aria-label="Admin workspace"><button type="button" aria-pressed={tab === "content"} onClick={() => setTab("content")}>Website content</button><button type="button" aria-pressed={tab === "leads"} onClick={() => setTab("leads")}>Enquiries ({leads.length})</button><Link href="/" target="_blank" rel="noopener noreferrer">View website ↗</Link></div><div hidden={tab !== "content"}><ContentEditor onDirtyChange={setDirty} /></div><div className="admin-card" hidden={tab !== "leads"}>
            <div className="lead-toolbar"><div className="field"><label htmlFor="lead-search">Search enquiries</label><input id="lead-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, email, country…" /></div><div className="field"><label htmlFor="status-filter">Status</label><select id="status-filter" value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All statuses</option>{leadStatuses.map((status) => <option key={status}>{status}</option>)}</select></div><button type="button" className="button button-outline" onClick={exportLeads} disabled={!visibleLeads.length}>Export CSV</button><button type="button" className="button button-outline" disabled={busy} onClick={async () => { if (!db) return; setBusy(true); setError(""); try { const result = await getDocs(query(collection(db, "leads"), orderBy("createdAt", "desc"))); setLeads(result.docs.map((lead) => ({ id: lead.id, ...lead.data() }) as Lead)); } catch { setError("Couldn’t refresh enquiries. Please try again."); } finally { setBusy(false); } }}>{busy ? "Refreshing…" : "Refresh"}</button></div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th scope="col">Name</th><th scope="col">Contact</th><th scope="col">Pathway</th><th scope="col">Country</th><th scope="col">Course / role</th><th scope="col">Received</th><th scope="col">Status</th><th scope="col">Actions</th></tr></thead>
                <tbody>
                  {visibleLeads.map((lead) => (
                    <tr key={lead.id}>
                      <td>{lead.name}</td>
                      <td>{lead.email}<br />{lead.phone}</td>
                      <td>{lead.goal}<br /><small>{lead.section || "general enquiry"}</small></td>
                      <td>{lead.country || "Not specified"}</td>
                      <td>{lead.interest || "Not specified"}</td>
                      <td>{lead.createdAt?.toDate().toLocaleDateString() ?? "Just now"}</td>
                      <td>
                        <select
                          className="lead-status"
                          aria-label={`Update status for ${lead.name}`}
                          value={lead.status}
                          disabled={updating === lead.id}
                          onChange={(event) => {
                            const status = leadStatuses.find((value) => value === event.target.value);
                            if (status) void handleStatusChange(lead.id, status);
                          }}
                        >
                          {leadStatuses.map((status) => <option key={status} value={status}>{status}</option>)}
                        </select>
                      </td>
                      <td><button className="danger-link" type="button" disabled={updating === lead.id} onClick={() => void removeLead(lead)} aria-label={`Delete enquiry from ${lead.name}`}>Delete</button></td>
                    </tr>
                  ))}
                  {visibleLeads.length === 0 && <tr><td colSpan={8}>{leads.length ? "No enquiries match your search." : "No enquiries yet. New bookings will appear here."}</td></tr>}
                </tbody>
              </table>
            </div>
            {error && <p className="admin-error" role="alert">{error}</p>}
          </div></>
        )}
      </div>
    </main>
  );
}
