import test from "node:test";
import assert from "node:assert/strict";
import {
  validateJob,
  validateApplicant,
  validateResume,
  closingTimestamp,
  isJobOpen,
  completeJob,
  applicant,
  sampleJobs,
} from "./jobs-fixture.mjs";
test("sample vacancies cannot be accidentally published without confirmation", () => {
  assert.equal(sampleJobs.length, 6);
  assert.equal(new Set(sampleJobs.map((j) => j.country)).size, 6);
  for (const job of sampleJobs) {
    assert.deepEqual(validateJob(job), []);
    assert.ok(validateJob(job, true).some((e) => e.includes("Confirm")));
    assert.equal(job.employer, "");
  }
  assert.deepEqual(validateJob(completeJob(), true), []);
});
test("jobs validate URLs, countries, publication details and exact closing dates", () => {
  for (const change of [
    { slug: "track" },
    { slug: "../private" },
    { country: "unsupported" },
    { title: "" },
    { summary: "" },
    { confirmed: false },
  ])
    assert.ok(validateJob({ ...completeJob(), ...change }, true).length);
  assert.ok(Number.isNaN(closingTimestamp("2026-02-30")));
  const close = closingTimestamp("2026-12-31");
  assert.equal(new Date(close).toISOString(), "2026-12-31T18:29:59.999Z");
  const job = { ...completeJob(), closingDate: "2026-12-31", closingAt: close };
  assert.deepEqual(validateJob(job, true), []);
  assert.ok(validateJob({ ...job, closingAt: 0 }, true).length);
  assert.equal(isJobOpen(job, close - 1), true);
  assert.equal(isJobOpen(job, close), false);
});
test("applications require permission, valid contact information and bounded experience", () => {
  assert.deepEqual(validateApplicant(applicant), []);
  for (const change of [
    { consent: false },
    { email: "bad" },
    { phone: "letters" },
    { experience: "61" },
    { experience: "-1" },
    { availability: "tomorrow" },
    { skills: "" },
    { message: "x".repeat(2001) },
  ])
    assert.ok(validateApplicant({ ...applicant, ...change }).length);
});
test("resume checks reject renamed non-PDF files and oversized uploads", async () => {
  await validateResume(
    new File(["%PDF-1.7\nfixture"], "resume.pdf", { type: "application/pdf" }),
  );
  await assert.rejects(
    validateResume(
      new File(["not a pdf"], "resume.pdf", { type: "application/pdf" }),
    ),
    /valid PDF/,
  );
  await assert.rejects(
    validateResume(
      new File(["%PDF-1.7"], "resume.txt", { type: "text/plain" }),
    ),
    /PDF/,
  );
  await assert.rejects(
    validateResume(
      new File(["%PDF-", new Uint8Array(5 * 1024 * 1024)], "resume.pdf", {
        type: "application/pdf",
      }),
    ),
    /5 MB/,
  );
});
