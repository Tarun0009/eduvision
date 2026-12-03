import "server-only";
import { cache } from "react";
import { validateJob, validJobSlug } from "@/features/jobs/validation";
import type { Job } from "@/features/jobs/types";
import { sampleJobs } from "@/features/jobs/sample-jobs";
import { isJobOpen } from "@/features/jobs/types";
import {
  decodeFirestoreValue,
  firestoreCollectionEndpoint,
  type FirestoreValue,
} from "@/lib/cms/firestore-rest";
export const publicJobsConfigured = Boolean(
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET &&
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID &&
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
);
const base = () =>
  firestoreCollectionEndpoint("jobs", "Invalid Firebase project.");
export const getPublicJob = cache(async (slug: string): Promise<Job | null> => {
  if (!validJobSlug(slug)) return null;
  const fallback = sampleJobs.find((job) => job.slug === slug) ?? null;
  if (!publicJobsConfigured) return fallback;
  try {
    const endpoint = base();
    if (!endpoint) return fallback;
    const response = await fetch(endpoint + "/" + slug, {
      cache: "no-store",
      signal: AbortSignal.timeout(fallback ? 2500 : 10000),
    });
    if (response.status === 404) return fallback;
    if (!response.ok)
      throw new Error("Vacancy details are temporarily unavailable.");
    const data = await response.json();
    const job = decodeFirestoreValue(data.fields?.content ?? {});
    return validateJob(job, true).length === 0 && (job as Job).slug === slug
      ? (job as Job)
      : fallback;
  } catch (error) {
    if (fallback) return fallback;
    throw error;
  }
});
export async function listPublicJobs(
  cursor = "",
): Promise<{ jobs: Job[]; cursor: string }> {
  if (!publicJobsConfigured) return { jobs: [], cursor: "" };
  const endpoint = base();
  if (!endpoint) return { jobs: [], cursor: "" };
  const params = new URLSearchParams({ pageSize: "100" });
  if (cursor) params.set("pageToken", cursor);
  const response = await fetch(endpoint + "?" + params, {
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("Vacancies are temporarily unavailable.");
  const data = await response.json();
  const jobs = (data.documents ?? [])
    .map((d: { fields?: Record<string, FirestoreValue> }) =>
      decodeFirestoreValue(d.fields?.content ?? {}),
    )
    .filter(
      (j: unknown): j is Job =>
        validateJob(j, true).length === 0 && isJobOpen(j as Job),
    );
  return { jobs, cursor: data.nextPageToken ?? "" };
}
