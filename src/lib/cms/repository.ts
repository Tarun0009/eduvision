"use client";
import {
  doc,
  getDoc,
  runTransaction,
  serverTimestamp,
  type DocumentData,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import {
  CONFLICT_MESSAGE,
  versionsOf,
  type ManagedArea,
  type ManagedPair,
  type ManagedRecord,
  type Versions,
} from "./types";
import { readPreview, writePreview } from "./preview-store";
function references(area: ManagedArea, id: string) {
  if (!db) throw new Error("Connect Firebase first.");
  return area === "settings"
    ? {
        draft: doc(db, "siteContent", "draft"),
        published: doc(db, "siteContent", "published"),
      }
    : {
        draft: doc(db, area === "jobs" ? "jobDrafts" : "blogDrafts", id),
        published: doc(db, area === "jobs" ? "jobs" : "blogPosts", id),
      };
}
function record<T>(
  exists: boolean,
  data: DocumentData | undefined,
): ManagedRecord<T> | null {
  if (!exists) return null;
  if (!data || typeof data.revision !== "number" || !data.content)
    throw new Error(
      "Stored content is unreadable. Ask your developer to inspect this record.",
    );
  return data as ManagedRecord<T>;
}
export async function loadManaged<T>(
  area: ManagedArea,
  id: string,
  demo: boolean,
): Promise<ManagedPair<T>> {
  if (demo) return readPreview<T>(area, id);
  const refs = references(area, id);
  const [draft, published] = await Promise.all([
    getDoc(refs.draft),
    getDoc(refs.published),
  ]);
  return {
    draft: record<T>(draft.exists(), draft.data()),
    published: record<T>(published.exists(), published.data()),
  };
}
export async function saveManaged<T>(
  area: ManagedArea,
  id: string,
  content: T,
  expected: Versions,
  publish: boolean,
  demo: boolean,
): Promise<ManagedPair<T>> {
  const check = (pair: ManagedPair<T>) => {
    const current = versionsOf(pair);
    if (
      current.draft !== expected.draft ||
      current.published !== expected.published
    )
      throw new Error(CONFLICT_MESSAGE);
  };
  if (demo) {
    const pair = readPreview<T>(area, id);
    check(pair);
    const next = {
      content: structuredClone(content),
      revision: expected.draft + 1,
      updatedBy: "preview",
      updatedAt: new Date().toISOString(),
      schemaVersion: 1 as const,
    };
    const result = {
      draft: next,
      published: publish
        ? { ...next, revision: expected.published + 1 }
        : pair.published,
    };
    writePreview(area, id, result);
    return result;
  }
  if (!db || !auth?.currentUser)
    throw new Error("Sign in again before saving.");
  const database = db,
    user = auth.currentUser,
    refs = references(area, id);
  return runTransaction(database, async (transaction) => {
    const [draft, published] = await Promise.all([
      transaction.get(refs.draft),
      transaction.get(refs.published),
    ]);
    check({
      draft: record<T>(draft.exists(), draft.data()),
      published: record<T>(published.exists(), published.data()),
    });
    const next = {
      content,
      revision: expected.draft + 1,
      updatedBy: user.uid,
      updatedAt: serverTimestamp(),
      schemaVersion: 1 as const,
    };
    transaction.set(refs.draft, next);
    if (publish)
      transaction.set(refs.published, {
        ...next,
        revision: expected.published + 1,
      });
    // Return the revisions written by this transaction. A separate read could
    // adopt a later editor's revisions while retaining this editor's older text.
    return {
      draft: next,
      published: publish
        ? { ...next, revision: expected.published + 1 }
        : record<T>(published.exists(), published.data()),
    };
  });
}
async function unpublishRecord(
  id: string,
  expected: Versions,
  demo: boolean,
  removeDraft = false,
  area: "blog" | "jobs" = "blog",
) {
  if (demo) {
    const pair = readPreview(area, id);
    if (JSON.stringify(versionsOf(pair)) !== JSON.stringify(expected))
      throw new Error(CONFLICT_MESSAGE);
    writePreview(area, id, {
      draft: removeDraft ? null : pair.draft,
      published: null,
    });
    return;
  }
  if (!db || !auth?.currentUser) throw new Error("Sign in again.");
  const refs = references(area, id);
  await runTransaction(db, async (t) => {
    const [draft, published] = await Promise.all([
      t.get(refs.draft),
      t.get(refs.published),
    ]);
    if (
      (draft.data()?.revision ?? 0) !== expected.draft ||
      (published.data()?.revision ?? 0) !== expected.published
    )
      throw new Error(CONFLICT_MESSAGE);
    t.delete(refs.published);
    if (removeDraft) t.delete(refs.draft);
  });
}
export const unpublishBlog = (
  id: string,
  expected: Versions,
  demo: boolean,
  removeDraft = false,
) => unpublishRecord(id, expected, demo, removeDraft, "blog");
export const unpublishJob = (
  id: string,
  expected: Versions,
  demo: boolean,
  removeDraft = false,
) => unpublishRecord(id, expected, demo, removeDraft, "jobs");
