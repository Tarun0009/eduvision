"use client";
import {
  doc,
  getDoc,
  runTransaction,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";
import { deleteObject, getBlob, ref } from "firebase/storage";
import { auth, db, storage } from "@/lib/firebase";
import {
  readSampleApplications,
  writeSampleApplications,
} from "../applications/sample-store";
import {
  jobStatuses,
  type ApplicationNotes,
  type ApplicationStatus,
  type JobApplication,
} from "../types";
export type Review = ApplicationNotes & { revision: number };
export const emptyReview = (): Review => ({
  assignedTo: "",
  notes: "",
  revision: 0,
});
const sampleNotesKey = "eduvision.sample-job-notes";
function sampleNotes(): Record<string, Review> {
  try {
    return JSON.parse(sessionStorage.getItem(sampleNotesKey) ?? "{}");
  } catch {
    return {};
  }
}
export async function loadReview(id: string, demo: boolean): Promise<Review> {
  if (demo) return sampleNotes()[id] ?? emptyReview();
  if (!db) throw new Error("Connect Firebase first.");
  const value = (await getDoc(doc(db, "jobApplicationNotes", id))).data();
  return value
    ? {
        assignedTo: value.assignedTo,
        notes: value.notes,
        revision: value.revision,
      }
    : emptyReview();
}
export async function saveReview(
  application: JobApplication,
  review: Review,
  status: ApplicationStatus,
  statusMessage: string,
  demo: boolean,
) {
  if (
    !jobStatuses.includes(status) ||
    statusMessage.length > 2000 ||
    review.notes.length > 5000 ||
    review.assignedTo.length > 100
  )
    throw new Error("Check the review fields and text lengths.");
  const check = (current: JobApplication | undefined, revision: number) => {
    if (
      !current ||
      current.status !== application.status ||
      current.statusMessage !== application.statusMessage ||
      revision !== review.revision
    )
      throw new Error(
        "This application changed elsewhere. Close and reopen it before saving.",
      );
  };
  if (demo) {
    const all = readSampleApplications(),
      notes = sampleNotes();
    check(
      all.find((a) => a.id === application.id),
      notes[application.id]?.revision ?? 0,
    );
    notes[application.id] = { ...review, revision: review.revision + 1 };
    sessionStorage.setItem(sampleNotesKey, JSON.stringify(notes));
    writeSampleApplications(
      all.map((a) =>
        a.id === application.id
          ? {
              ...a,
              status,
              statusMessage,
              updatedAt: new Date().toISOString(),
              updatedBy: "preview",
            }
          : a,
      ),
    );
    return;
  }
  if (!db || !auth?.currentUser) throw new Error("Sign in again.");
  const record = doc(db, "jobApplications", application.id),
    notes = doc(db, "jobApplicationNotes", application.id),
    uid = auth.currentUser.uid;
  await runTransaction(db, async (t) => {
    const [a, n] = await Promise.all([t.get(record), t.get(notes)]);
    check(a.data() as JobApplication | undefined, n.data()?.revision ?? 0);
    const audit = { updatedBy: uid, updatedAt: serverTimestamp() };
    t.update(record, { status, statusMessage, ...audit });
    t.set(notes, { ...review, revision: review.revision + 1, ...audit });
  });
}
export async function downloadResume(application: JobApplication) {
  if (!storage || !application.resumePath)
    throw new Error("Sample applications have no uploaded résumé.");
  const blob = await getBlob(
      ref(storage, application.resumePath),
      5 * 1024 * 1024,
    ),
    url = URL.createObjectURL(blob),
    link = document.createElement("a");
  link.href = url;
  link.download = application.resumeName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
export async function deleteApplication(
  application: JobApplication,
  demo: boolean,
) {
  if (demo) {
    const notes = sampleNotes();
    delete notes[application.id];
    sessionStorage.setItem(sampleNotesKey, JSON.stringify(notes));
    writeSampleApplications(
      readSampleApplications().filter((a) => a.id !== application.id),
    );
    return;
  }
  if (!db || !storage) throw new Error("Connect Firebase first.");
  try {
    await deleteObject(ref(storage, application.resumePath));
  } catch (e) {
    if ((e as { code?: string }).code !== "storage/object-not-found")
      throw new Error(
        "The résumé could not be deleted. The application has been retained; please retry.",
      );
  }
  const batch = writeBatch(db);
  batch.delete(doc(db, "jobApplications", application.id));
  batch.delete(doc(db, "jobApplicationNotes", application.id));
  await batch.commit();
}
