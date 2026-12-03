"use client";
import { useEffect, useState } from "react";
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { validateJob } from "../validation";
import { isJobOpen, type Job } from "../types";
import { selectPublicJobs } from "../public-job-content";

type JobsResult = {
  key: string;
  jobs: Job[];
  hasMore: boolean;
  error: string;
};

export function usePublishedJobs(country = "", featured = false) {
  const [result, setResult] = useState<JobsResult | null>(null),
    [count, setCount] = useState(featured ? 6 : 12),
    [attempt, setAttempt] = useState(0);
  const queryKey = `${country}:${featured}`;

  useEffect(() => {
    if (!db) return;
    const filters = [];
    if (country) filters.push(where("content.country", "==", country));
    if (featured) filters.push(where("content.featured", "==", true));
    return onSnapshot(
      query(
        collection(db, "jobs"),
        ...filters,
        orderBy("updatedAt", "desc"),
        limit(count),
      ),
      (snapshot) => {
        setResult({
          key: queryKey,
          jobs: snapshot.docs
            .map((d) => d.data().content)
            .filter((p): p is Job => validateJob(p, true).length === 0),
          hasMore: snapshot.size === count,
          error: "",
        });
      },
      () => {
        setResult((previous) => ({
          key: queryKey,
          jobs: previous?.key === queryKey ? previous.jobs : [],
          hasMore: false,
          error: "We couldn’t load vacancies. Please try again.",
        }));
      },
    );
  }, [country, featured, count, attempt, queryKey]);
  const current = result?.key === queryKey ? result : null;
  const { jobs: visibleJobs, sampleMode } = selectPublicJobs(
    current?.jobs ?? [],
    country,
    featured,
  );

  return {
    jobs: visibleJobs,
    openJobs: visibleJobs.filter((job) => isJobOpen(job)),
    sampleMode,
    loading: Boolean(db && !current && visibleJobs.length === 0),
    error: visibleJobs.length ? "" : (current?.error ?? ""),
    hasMore: !sampleMode && Boolean(current?.hasMore),
    loadMore: () => setCount((n) => n + 12),
    retry: () => setAttempt((n) => n + 1),
  };
}
