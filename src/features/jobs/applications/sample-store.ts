"use client";
import { SAMPLE_APPLICATIONS_KEY } from "../sample-jobs";
import type { Applicant, Job, JobApplication } from "../types";
export const SAMPLE_APPLICATION_EVENT = "eduvision-sample-applications";
export function readSampleApplications(): JobApplication[] {
  try {
    const value = JSON.parse(
      sessionStorage.getItem(SAMPLE_APPLICATIONS_KEY) ?? "[]",
    );
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
export function writeSampleApplications(applications: JobApplication[]) {
  sessionStorage.setItem(SAMPLE_APPLICATIONS_KEY, JSON.stringify(applications));
  window.dispatchEvent(new Event(SAMPLE_APPLICATION_EVENT));
}
export function submitSampleApplication(
  job: Job,
  applicant: Applicant,
  resume: File,
) {
  const applications = readSampleApplications();
  const id = crypto.randomUUID().replaceAll("-", "");
  const now = new Date().toISOString();
  const application: JobApplication = {
    ...applicant,
    id,
    applicantId: "sample",
    jobId: job.slug,
    jobTitle: job.title,
    employer: job.employer,
    country: job.country,
    resumePath: "",
    resumeName: resume.name.slice(0, 180),
    resumeSize: resume.size,
    status: "submitted",
    statusMessage: "",
    createdAt: now,
    updatedAt: now,
    updatedBy: "sample",
    sourcePath: "/jobs/" + job.slug,
  };
  // Store form text only in this tab. The résumé itself is never stored or uploaded.
  writeSampleApplications([application, ...applications].slice(0, 100));
  return id;
}
