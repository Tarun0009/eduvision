"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, Timestamp, updateDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

const statuses = ["new", "contacted", "qualified", "closed"] as const;
type Status = typeof statuses[number];
type Lead = { id: string; name: string; email: string; phone: string; goal: string; country: string; interest: string; message?: string; section: string; status: Status; createdAt: Timestamp | null; sourcePath?: string; assignedTo?: string; followUpDate?: string; notes?: string; notificationStatus?: string };
const demoLead: Lead = { id: "sample-enquiry", name: "Sample enquiry", email: "learner@example.com", phone: "+1 202 555 0123", goal: "Study abroad", country: "Canada", interest: "Computer science", section: "study-abroad", status: "new", createdAt: null, sourcePath: "/study-abroad", message: "I’m comparing postgraduate courses in Canada.\nCould we discuss the next intake and application steps?" };

export default function EnquiryManager({ demo = false, onDirtyChange }: { demo?: boolean; onDirtyChange?: (dirty: boolean) => void }) {
  const [leads, setLeads] = useState<Lead[]>(demo ? [demoLead] : []);
  const [loading, setLoading] = useState(!demo);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [updating, setUpdating] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftVersion, setDraftVersion] = useState(0);
  const [dirty, setDirty] = useState(false);
  const selected = leads.find((lead) => lead.id === selectedId);
  const detailRef = useRef<HTMLElement>(null);
  const known = useRef<Set<string> | null>(null);
  const visible = leads.filter((lead) => (filter === "all" || lead.status === filter) && [lead.name, lead.email, lead.phone, lead.goal, lead.country, lead.interest, lead.message, lead.assignedTo, lead.id].join(" ").toLowerCase().includes(search.toLowerCase()));
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

  useEffect(() => {
    if (demo || !db) return;
    return onSnapshot(query(collection(db, "leads"), orderBy("createdAt", "desc")), (snapshot) => {
      const next = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }) as Lead);
      if (known.current) {
        const added = next.filter((item) => !known.current!.has(item.id)).length;
        if (added) setNotice(`${added} new ${added === 1 ? "enquiry has" : "enquiries have"} arrived.`);
      }
      known.current = new Set(next.map((item) => item.id));
      setLeads(next); setLoading(false); setError("");
    }, () => { setError("Couldn’t load enquiries. Check your connection and admin access, then reload."); setLoading(false); });
  }, [demo]);
  useEffect(() => { onDirtyChange?.(dirty); }, [dirty, onDirtyChange]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  async function save(id: string, changes: Partial<Lead>) {
    setUpdating(id); setError("");
    try {
      if (!demo) {
        if (!db || !auth?.currentUser) throw new Error("Sign in again.");
        await updateDoc(doc(db, "leads", id), { ...changes, updatedAt: serverTimestamp(), updatedBy: auth.currentUser.uid });
      }
      setLeads((current) => current.map((lead) => lead.id === id ? { ...lead, ...changes } : lead));
      setNotice(demo ? "Demo enquiry updated. Nothing was saved or sent." : "Enquiry updated.");
      return true;
    } catch { setError("Couldn’t save the enquiry. Your entries are still here; please try again."); return false; }
    finally { setUpdating(null); }
  }
  async function saveFollowUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!selected) return;
    const data = new FormData(event.currentTarget);
    if (await save(selected.id, { assignedTo: String(data.get("assignedTo") ?? "").trim(), followUpDate: String(data.get("followUpDate") ?? ""), notes: String(data.get("notes") ?? "").trim() })) setDirty(false);
  }
  async function remove(lead: Lead) {
    if (!window.confirm(`Permanently delete the enquiry from ${lead.name}? This cannot be undone.`)) return;
    setUpdating(lead.id); setError("");
    try {
      if (!demo) { if (!db) throw new Error("Not connected"); await deleteDoc(doc(db, "leads", lead.id)); }
      setLeads((current) => current.filter((item) => item.id !== lead.id));
      if (selectedId === lead.id) { setSelectedId(null); setDirty(false); }
      setNotice(demo ? "Removed from this demo only." : "Enquiry deleted.");
    } catch { setError("Couldn’t delete this enquiry. Please try again."); }
    finally { setUpdating(null); }
  }
  function exportCsv() {
    const cell = (value: string) => '"' + (/^[\s]*[=+@-]/.test(value) ? "'" : "") + value.replaceAll('"', '""') + '"';
    const rows = [["Reference", "Name", "Email", "Phone", "Goal", "Country", "Interest", "Message", "Status", "Assigned to", "Follow-up date", "Notes", "Source", "Received"], ...visible.map((lead) => [lead.id, lead.name, lead.email, lead.phone, lead.goal, lead.country, lead.interest, lead.message ?? "", lead.status, lead.assignedTo ?? "", lead.followUpDate ?? "", lead.notes ?? "", lead.sourcePath ?? lead.section, lead.createdAt?.toDate().toISOString() ?? ""])];
    const url = URL.createObjectURL(new Blob(["\uFEFF" + rows.map((row) => row.map((value) => cell(value ?? "")).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = demo ? "eduvision-demo-enquiries.csv" : "eduvision-enquiries.csv"; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  if (loading) return <p role="status">Loading enquiries…</p>;
  return <section className="admin-card" aria-label="Enquiry manager">
    {demo && <p className="notice">Enquiry demo — this fictional sample is local to this page. No messages are sent and changes are not saved.</p>}
    <div className="lead-summary"><span><strong>{leads.filter((lead) => lead.status === "new").length}</strong> new enquiries</span><span><strong>{leads.filter((lead) => lead.status !== "closed" && lead.followUpDate && lead.followUpDate <= today).length}</strong> follow-ups due</span><span>{demo ? "Unsaved demo" : "Updates arrive automatically"}</span></div>
    {notice && <p className="lead-alert" role="status">{notice}</p>}{error && <p className="admin-error" role="alert">{error}</p>}
    <div className="lead-toolbar"><div className="field"><label htmlFor="lead-search">Search enquiries</label><input id="lead-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, contact, country, advisor…" /></div><div className="field"><label htmlFor="status-filter">Status</label><select id="status-filter" value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select></div><button className="button button-outline" type="button" onClick={exportCsv} disabled={!visible.length}>Export CSV</button></div>
    <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th scope="col">Enquiry</th><th scope="col">Contact</th><th scope="col">Interest</th><th scope="col">Follow-up</th><th scope="col">Status</th><th scope="col">Actions</th></tr></thead><tbody>{visible.map((lead) => <tr key={lead.id}><td><strong>{lead.name}</strong><br /><small>{lead.createdAt?.toDate().toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" }) ?? (demo ? "Sample" : "Just now")}</small></td><td><a href={`mailto:${lead.email}`}>{lead.email}</a><br /><a href={`tel:${lead.phone.replace(/[^+\d]/g, "")}`}>{lead.phone}</a></td><td>{lead.goal}<br /><small>{[lead.country, lead.interest].filter(Boolean).join(" · ")}</small></td><td>{lead.assignedTo || "Unassigned"}<br /><small>{lead.followUpDate || "No date set"}</small></td><td><select className="lead-status" aria-label={`Update status for ${lead.name}`} value={lead.status} disabled={updating === lead.id} onChange={(event) => { const status = statuses.find((item) => item === event.target.value); if (status) void save(lead.id, { status }); }}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></td><td><div className="lead-actions"><button type="button" onClick={() => { if (dirty && !window.confirm("Discard unsaved follow-up notes?")) return; setDirty(false); setSelectedId(lead.id); setDraftVersion((version) => version + 1); setTimeout(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 0); }}>Manage</button><button className="danger-link" type="button" disabled={updating === lead.id} onClick={() => void remove(lead)}>Delete</button></div></td></tr>)}{!visible.length && <tr><td colSpan={6}>{leads.length ? "No enquiries match your filters." : "New enquiries will appear here."}</td></tr>}</tbody></table></div>
    {selected && <section className="enquiry-detail" ref={detailRef}><div className="enquiry-detail-heading"><h3>Follow up with {selected.name}</h3><button className="button button-outline" type="button" onClick={() => { if (!dirty || window.confirm("Discard unsaved follow-up notes?")) { setDirty(false); setSelectedId(null); } }}>Close</button></div><p className="field-help">Reference: {selected.id} · Source: {selected.sourcePath || selected.section || "Website"} · Email alert: {selected.notificationStatus || "No delivery recorded"}</p><div className="enquiry-message"><h4>Message from visitor</h4><p>{selected.message || "No message provided."}</p></div><form key={`${selected.id}-${draftVersion}`} onSubmit={saveFollowUp} onChange={() => setDirty(true)}><div className="followup-fields"><div className="field"><label htmlFor="assigned-to">Assigned advisor</label><input id="assigned-to" name="assignedTo" defaultValue={selected.assignedTo ?? ""} maxLength={100} placeholder="Advisor name" /></div><div className="field"><label htmlFor="follow-up-date">Follow-up date (India)</label><input id="follow-up-date" name="followUpDate" type="date" defaultValue={selected.followUpDate ?? ""} /></div><div className="field field-wide"><label htmlFor="enquiry-notes">Internal notes</label><textarea id="enquiry-notes" name="notes" defaultValue={selected.notes ?? ""} maxLength={5000} rows={4} /></div><button className="button button-dark" type="submit" disabled={updating === selected.id}>{updating === selected.id ? "Saving…" : "Save follow-up"}</button></div></form></section>}
  </section>;
}

