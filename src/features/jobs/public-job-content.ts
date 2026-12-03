import { sampleJobs } from "./sample-jobs";
import type { Job } from "./types";

/** Published records replace temporary cards for the requested country/pathway. */
export function selectPublicJobs(
  published: Job[],
  country = "",
  featured = false,
) {
  const matches = (job: Job) =>
    (!country || job.country === country) && (!featured || job.featured);
  const liveJobs = published.filter(matches);
  const sampleMode = liveJobs.length === 0;
  return {
    jobs: sampleMode ? sampleJobs.filter(matches) : liveJobs,
    sampleMode,
  };
}
