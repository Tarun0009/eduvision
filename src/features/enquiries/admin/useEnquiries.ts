"use client";
import { useEffect, useState } from "react";
import {
  collection,
  doc,
  query,
  orderBy,
  limit,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  deleteDoc,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import {
  demoLead,
  statuses,
  validateFollowUp,
  type AdminLead,
  type FollowUp,
} from "./types";
const DEMO_KEY = "eduvision.preview-enquiries";
function normalize(id: string, data: Record<string, unknown>): AdminLead {
  const str = (key: string) =>
    typeof data[key] === "string" ? (data[key] as string) : "";
  const timestamp = data.createdAt as { toDate?: () => Date } | undefined;
  return {
    id,
    name: str("name"),
    email: str("email"),
    phone: str("phone"),
    goal: str("goal"),
    country: str("country"),
    interest: str("interest"),
    message: str("message"),
    section: str("section"),
    status: statuses.includes(data.status as AdminLead["status"])
      ? (data.status as AdminLead["status"])
      : "new",
    createdAt: timestamp?.toDate?.().toISOString() ?? str("createdAt"),
    sourcePath: str("sourcePath"),
    assignedTo: str("assignedTo"),
    followUpDate: str("followUpDate"),
    notes: str("notes"),
    notificationStatus: str("notificationStatus"),
  };
}
export function useEnquiries(demo: boolean) {
  const [leads, setLeads] = useState<AdminLead[]>([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [count, setCount] = useState(50),
    [busy, setBusy] = useState(false),
    [hasMore, setHasMore] = useState(false);
  useEffect(() => {
    if (demo) {
      try {
        setLeads(
          JSON.parse(sessionStorage.getItem(DEMO_KEY) || "null") ?? [demoLead],
        );
      } catch {
        setLeads([demoLead]);
      }
      setLoading(false);
      return;
    }
    if (!db) return;
    setLoading(true);
    return onSnapshot(
      query(
        collection(db, "leads"),
        orderBy("createdAt", "desc"),
        limit(count),
      ),
      (snap) => {
        setLeads(snap.docs.map((d) => normalize(d.id, d.data())));
        setHasMore(snap.size === count);
        setLoading(false);
        setError("");
      },
      () => {
        setError("Unable to load enquiries. Check your connection and access.");
        setLoading(false);
      },
    );
  }, [demo, count]);
  const persist = (next: AdminLead[]) => {
    setLeads(next);
    if (demo) sessionStorage.setItem(DEMO_KEY, JSON.stringify(next));
  };
  async function save(lead: AdminLead, changes: FollowUp) {
    validateFollowUp(changes);
    setBusy(true);
    try {
      if (!demo) {
        if (!db || !auth?.currentUser) throw new Error("Sign in again.");
        const user = auth.currentUser,
          ref = doc(db, "leads", lead.id);
        await runTransaction(db, async (t) => {
          const snap = await t.get(ref);
          if (!snap.exists()) throw new Error("This enquiry has been removed.");
          const current = normalize(snap.id, snap.data());
          if (
            ["status", "assignedTo", "followUpDate", "notes"].some(
              (key) =>
                current[key as keyof FollowUp] !== lead[key as keyof FollowUp],
            )
          )
            throw new Error(
              "This enquiry changed elsewhere. Reopen it before saving.",
            );
          t.update(ref, {
            ...changes,
            updatedBy: user.uid,
            updatedAt: serverTimestamp(),
          });
        });
      }
      persist(leads.map((l) => (l.id === lead.id ? { ...l, ...changes } : l)));
    } finally {
      setBusy(false);
    }
  }
  async function remove(id: string) {
    setBusy(true);
    try {
      if (!demo) {
        if (!db) throw new Error("Connect Firebase first.");
        await deleteDoc(doc(db, "leads", id));
      }
      persist(leads.filter((l) => l.id !== id));
    } finally {
      setBusy(false);
    }
  }
  return {
    leads,
    loading,
    error,
    busy,
    save,
    remove,
    hasMore,
    loadMore: () => setCount((c) => c + 50),
  };
}
