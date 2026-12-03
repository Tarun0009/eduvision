import test from "node:test";
import assert from "node:assert/strict";
import { moduleUrl, completePost } from "./blog-fixture.mjs";
const empty = "data:text/javascript,export {}";
const slug = moduleUrl("../src/lib/slug.ts");
const types = moduleUrl("../src/features/blog/types.ts", {
  "@/lib/slug": slug,
});
const validation = moduleUrl("../src/features/blog/validation.ts", {
  "./types": types,
});
const firestoreRest = moduleUrl("../src/lib/cms/firestore-rest.ts");
const api = await import(
  moduleUrl("../src/features/blog/api/public-blog.ts", {
    "server-only": empty,
    react: "data:text/javascript,export const cache = fn => fn;",
    "@/features/blog/validation": validation,
    "@/features/blog/types": types,
    "@/lib/cms/firestore-rest": firestoreRest,
  })
);
function encode(value) {
  if (value === null) return { nullValue: null };
  if (typeof value === "string") return { stringValue: value };
  if (typeof value === "number") return { integerValue: String(value) };
  if (Array.isArray(value))
    return { arrayValue: { values: value.map(encode) } };
  return {
    mapValue: {
      fields: Object.fromEntries(
        Object.entries(value).map(([key, v]) => [key, encode(v)]),
      ),
    },
  };
}
const document = (content) => ({
  name:
    "projects/demo-eduvision/databases/(default)/documents/blogPosts/" +
    content.slug,
  fields: encode({
    content,
    revision: 1,
    updatedAt: "2026-12-02T12:00:00.000Z",
    updatedBy: "private-admin-id",
  }).mapValue.fields,
});
test("public blog reads only published data, paginates, and reports failures", async () => {
  const originalFetch = global.fetch,
    originalProject = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  try {
    delete process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    assert.deepEqual(await api.listPublicPosts(), { posts: [], cursor: null });
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID = "demo-eduvision";
    let requested = "";
    global.fetch = async (url) => {
      requested = String(url);
      return Response.json({
        documents: [
          document(completePost()),
          document({ ...completePost("bad-content"), blocks: [null] }),
        ],
        nextPageToken: "next-page",
      });
    };
    const page = await api.listPublicPosts("previous-page");
    assert.equal(page.posts.length, 1);
    assert.equal(page.cursor, "next-page");
    assert.match(requested, /documents\/blogPosts\?/);
    assert.match(requested, /pageToken=previous-page/);
    assert.equal("updatedBy" in page.posts[0], false);
    global.fetch = async () => Response.json(document(completePost()));
    assert.equal(
      (await api.getPublicPost("test-article")).content.slug,
      "test-article",
    );
    assert.equal(await api.getPublicPost("../admin"), null);
    global.fetch = async () => new Response("", { status: 404 });
    assert.equal(await api.getPublicPost("missing-article"), null);
    global.fetch = async () => new Response("", { status: 503 });
    await assert.rejects(api.listPublicPosts(), /temporarily unavailable/);
    await assert.rejects(
      api.getPublicPost("test-article"),
      /temporarily unavailable/,
    );
  } finally {
    global.fetch = originalFetch;
    if (originalProject === undefined)
      delete process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    else process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID = originalProject;
  }
});
