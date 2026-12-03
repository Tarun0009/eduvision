import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { moduleUrl } from "./blog-fixture.mjs";
import {
  jobTypesUrl,
  jobValidationUrl,
  samplesUrl,
  sampleJobs,
  completeJob,
} from "./jobs-fixture.mjs";

const publicContentUrl = moduleUrl(
  "../src/features/jobs/public-job-content.ts",
  {
    "./sample-jobs": samplesUrl,
  },
);
const { selectPublicJobs } = await import(publicContentUrl);

test("configured Firebase does not hide fallback cards behind initial loading", async () => {
  const { usePublishedJobs } = await import(
    moduleUrl("../src/features/jobs/hooks/usePublishedJobs.ts", {
      react: import.meta.resolve("react"),
      "firebase/firestore":
        "data:text/javascript,export const collection=()=>{},limit=()=>{},onSnapshot=()=>{},orderBy=()=>{},query=()=>{},where=()=>{};",
      "@/lib/firebase": "data:text/javascript,export const db = {};",
      "../validation": jobValidationUrl,
      "../types": jobTypesUrl,
      "../public-job-content": publicContentUrl,
    })
  );
  let result;
  function Listing() {
    result = usePublishedJobs("germany", true);
    return null;
  }
  renderToStaticMarkup(createElement(Listing));
  assert.equal(result.loading, false);
  assert.equal(result.error, "");
  assert.equal(result.hasMore, false);
  assert.equal(result.sampleMode, true);
  assert.equal(result.openJobs.length, 1);
  assert.equal(result.openJobs[0].country, "germany");
});

test("public job cards fall back only when matching backend records are absent", () => {
  assert.deepEqual(selectPublicJobs([]).jobs, sampleJobs);
  assert.equal(selectPublicJobs([]).sampleMode, true);
  const germany = selectPublicJobs([], "germany", true);
  assert.equal(germany.jobs.length, 1);
  assert.equal(germany.jobs[0].country, "germany");
  assert.deepEqual(selectPublicJobs([], "unknown-country").jobs, []);

  const published = completeJob("verified-nurse");
  assert.deepEqual(selectPublicJobs([published]).jobs, [published]);
  assert.equal(selectPublicJobs([published]).sampleMode, false);
  assert.deepEqual(selectPublicJobs([published], "germany").jobs, germany.jobs);
  assert.deepEqual(selectPublicJobs([{ ...published, closingAt: 1 }]).jobs, [
    { ...published, closingAt: 1 },
  ]);
  assert.equal(
    selectPublicJobs([{ ...published, featured: false }], "", true).sampleMode,
    true,
  );
});

function encode(value) {
  if (typeof value === "string") return { stringValue: value };
  if (typeof value === "boolean") return { booleanValue: value };
  if (typeof value === "number") return { integerValue: String(value) };
  return {
    mapValue: {
      fields: Object.fromEntries(
        Object.entries(value).map(([key, entry]) => [key, encode(entry)]),
      ),
    },
  };
}
const document = (content) => ({ fields: { content: encode(content) } });

test("configured production job details prefer live records and retain known sample fallbacks", async () => {
  const keys = [
    "API_KEY",
    "AUTH_DOMAIN",
    "PROJECT_ID",
    "STORAGE_BUCKET",
    "MESSAGING_SENDER_ID",
    "APP_ID",
  ].map((key) => "NEXT_PUBLIC_FIREBASE_" + key);
  const original = new Map(keys.map((key) => [key, process.env[key]]));
  const originalFetch = global.fetch;
  try {
    for (const key of keys) process.env[key] = "demo-eduvision";
    const api = await import(
      moduleUrl("../src/features/jobs/api/public-jobs.ts", {
        "server-only": "data:text/javascript,export {};",
        react: "data:text/javascript,export const cache = fn => fn;",
        "@/features/jobs/validation": jobValidationUrl,
        "@/features/jobs/types": jobTypesUrl,
        "@/features/jobs/sample-jobs": samplesUrl,
        "@/lib/cms/firestore-rest": moduleUrl(
          "../src/lib/cms/firestore-rest.ts",
        ),
      })
    );
    assert.equal(api.publicJobsConfigured, true);
    const sample = sampleJobs[0];

    global.fetch = async () => new Response(null, { status: 404 });
    assert.deepEqual(await api.getPublicJob(sample.slug), sample);
    assert.equal(await api.getPublicJob("missing-vacancy"), null);

    const published = {
      ...completeJob(sample.slug),
      title: "Verified Backend Role",
    };
    global.fetch = async () => Response.json(document(published));
    assert.deepEqual(await api.getPublicJob(sample.slug), published);
    assert.equal((await api.getPublicJob(sample.slug)).confirmed, true);

    global.fetch = async () => new Response(null, { status: 503 });
    assert.deepEqual(await api.getPublicJob(sample.slug), sample);
    await assert.rejects(
      api.getPublicJob("verified-vacancy"),
      /temporarily unavailable/,
    );

    global.fetch = async () => {
      throw new DOMException("Timed out", "TimeoutError");
    };
    assert.deepEqual(await api.getPublicJob(sample.slug), sample);

    global.fetch = async () =>
      Response.json(document({ ...published, confirmed: false }));
    assert.deepEqual(await api.getPublicJob(sample.slug), sample);
    assert.equal(await api.getPublicJob("unverified-vacancy"), null);

    global.fetch = async () =>
      Response.json({ documents: [document(sample), document(published)] });
    assert.deepEqual((await api.listPublicJobs()).jobs, [published]);

    global.fetch = async () => {
      throw new Error("Invalid slugs must not make requests");
    };
    assert.equal(await api.getPublicJob("../private"), null);
  } finally {
    global.fetch = originalFetch;
    for (const [key, value] of original) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});
