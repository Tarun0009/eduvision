"use client";
import { signInAnonymously } from "firebase/auth";
import {
  doc,
  getDoc,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";
import { deleteObject, ref, uploadBytes } from "firebase/storage";
import { auth, db, storage } from "@/lib/firebase";
import {
  isJobOpen,
  type Applicant,
  type Job,
  type JobApplication,
} from "../types";
import { validateApplicant, validateJob, validateResume } from "../validation";
export async function submitApplication(
  job: Job,
  applicant: Applicant,
  resume: File,
): Promise<string> {
  const errors = validateApplicant(applicant);
  if (errors.length) throw new Error(errors.join(" "));
  await validateResume(resume);
  if (!auth || !db || !storage)
    throw new Error("Online applications are not available yet.");
  await auth.authStateReady();
  const user = auth.currentUser ?? (await signInAnonymously(auth)).user;
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(user.uid + ":" + job.slug),
  );
  const id = Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 32);
  const application = doc(db, "jobApplications", id),
    existing = await getDoc(application);
  if (existing.exists()) return id;
  const resumePath = `resumes/${user.uid}/${id}/${crypto.randomUUID()}.pdf`,
    fileRef = ref(storage, resumePath);
  await uploadBytes(fileRef, resume, {
    contentType: "application/pdf",
    cacheControl: "private,no-store",
    contentDisposition: "attachment",
  });
  try {
    const savedPath = await runTransaction(db, async (t) => {
      const [current, record] = await Promise.all([
        t.get(application),
        t.get(doc(db!, "jobs", job.slug)),
      ]);
      if (current.exists()) return current.data().resumePath as string;
      const currentJob = record.data()?.content as Job;
      if (
        !record.exists() ||
        validateJob(currentJob, true).length ||
        !isJobOpen(currentJob)
      )
        throw new Error("This vacancy is no longer accepting applications.");
      t.set(application, {
        ...applicant,
        applicantId: user.uid,
        jobId: currentJob.slug,
        jobTitle: currentJob.title,
        employer: currentJob.employer,
        country: currentJob.country,
        resumePath,
        resumeName: resume.name.slice(0, 180),
        resumeSize: resume.size,
        status: "submitted",
        statusMessage: "",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        updatedBy: user.uid,
        sourcePath: "/jobs/" + currentJob.slug,
      });
      return resumePath;
    });
    if (savedPath !== resumePath) await deleteObject(fileRef).catch(() => {});
    return id;
  } catch (error) {
    // A lost response can follow a successful write. Confirm the record before
    // deleting its file or asking the applicant to submit a second time.
    let current: JobApplication | null = null;
    let confirmed = false;
    try {
      const snapshot = await getDoc(application);
      confirmed = true;
      current = snapshot.exists() ? (snapshot.data() as JobApplication) : null;
    } catch {}
    if (confirmed && current?.resumePath !== resumePath)
      await deleteObject(fileRef).catch(() => {});
    if (current) return id;
    throw error;
  }
}
