import "server-only";
import { cache } from "react";
import { validateJob, validJobSlug } from "@/features/jobs/validation";
import type { Job } from "@/features/jobs/types";
import { sampleJobs } from "@/features/jobs/sample-jobs";
import { isJobOpen } from "@/features/jobs/types";
export const publicJobsConfigured = Boolean(
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
  process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
  process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET &&
  process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID &&
  process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
);
type Value = {
  stringValue?: string;
  integerValue?: string;
  booleanValue?: boolean;
  mapValue?: { fields?: Record<string, Value> };
};
function decode(value: Value): unknown {
  if ("stringValue" in value) return value.stringValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("booleanValue" in value) return value.booleanValue;
  if (value.mapValue)
    return Object.fromEntries(
      Object.entries(value.mapValue.fields ?? {})
        .filter(([k]) => !["__proto__", "prototype", "constructor"].includes(k))
        .map(([k, v]) => [k, decode(v)]),
    );
  return null;
}
function base() {
  const project = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!project) return null;
  if (!/^[a-z0-9-]+$/.test(project))
    throw new Error("Invalid Firebase project.");
  return `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/jobs`;
}
export const getPublicJob = cache(async (slug: string): Promise<Job | null> => {
  if (!validJobSlug(slug)) return null;
  if (!publicJobsConfigured)
    return sampleJobs.find((job) => job.slug === slug) ?? null;
  const endpoint = base();
  if (!endpoint) return null;
  const response = await fetch(endpoint + "/" + slug, {
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  if (response.status === 404) return null;
  if (!response.ok)
    throw new Error("Vacancy details are temporarily unavailable.");
  const data = await response.json();
  const job = decode(data.fields?.content ?? {});
  return validateJob(job, true).length === 0 && (job as Job).slug === slug
    ? (job as Job)
    : null;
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
    .map((d: { fields?: Record<string, Value> }) =>
      decode(d.fields?.content ?? {}),
    )
    .filter(
      (j: unknown): j is Job =>
        validateJob(j, true).length === 0 && isJobOpen(j as Job),
    );
  return { jobs, cursor: data.nextPageToken ?? "" };
}
