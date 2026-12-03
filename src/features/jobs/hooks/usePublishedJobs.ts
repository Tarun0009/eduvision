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
import { sampleJobs } from "../sample-jobs";
export function usePublishedJobs(country = "", featured = false) {
  const [jobs, setJobs] = useState<Job[]>([]),
    [loading, setLoading] = useState(Boolean(db)),
    [error, setError] = useState(""),
    [count, setCount] = useState(featured ? 6 : 12),
    [hasMore, setHasMore] = useState(false),
    [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!db) return;
    setLoading(true);
    setError("");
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
        setJobs(
          snapshot.docs
            .map((d) => d.data().content)
            .filter((p): p is Job => validateJob(p, true).length === 0),
        );
        setHasMore(snapshot.size === count);
        setLoading(false);
      },
      () => {
        setError("We couldn’t load vacancies. Please try again.");
        setLoading(false);
      },
    );
  }, [country, featured, count, attempt]);
  const visibleJobs = db
    ? jobs
    : sampleJobs.filter(
        (job) =>
          (!country || job.country === country) && (!featured || job.featured),
      );
  return {
    jobs: visibleJobs,
    openJobs: visibleJobs.filter((job) => isJobOpen(job)),
    sampleMode: !db,
    loading,
    error,
    hasMore,
    loadMore: () => setCount((n) => n + 12),
    retry: () => setAttempt((n) => n + 1),
  };
}
