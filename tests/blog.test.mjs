import test from "node:test";
import assert from "node:assert/strict";
import {
  emptyPost,
  completePost,
  slugify,
  validSlug,
  validateBlog,
  validMediaUrl,
  enquiryCsv,
} from "./blog-fixture.mjs";
test("drafts can be incomplete; publishing requires a summary, author, date and body", () => {
  const p = { ...emptyPost(), slug: "draft-title", title: "Draft title" };
  assert.deepEqual(validateBlog(p), []);
  assert.ok(validateBlog(p, true).length >= 3);
  assert.deepEqual(validateBlog(completePost(), true), []);
});
test("malformed article data fails closed without throwing", () => {
  for (const value of [
    null,
    {},
    [],
    { ...completePost(), blocks: [null] },
    { ...completePost(), blocks: [{ id: "one", type: "script", text: "x" }] },
    { ...completePost(), blocks: [{ id: "one", type: "paragraph", text: 8 }] },
    { ...completePost(), unexpected: true },
  ])
    assert.ok(validateBlog(value, true).length);
  const post = completePost();
  post.blocks.push({ ...post.blocks[0] });
  assert.ok(validateBlog(post).length);
});
test("article URLs and media reject unsafe destinations", () => {
  assert.equal(slugify("Choose a Course & Career"), "choose-a-course-career");
  for (const slug of [
    "../admin",
    "new",
    "a--b",
    "x",
    "Bad-Slug",
    "a".repeat(101),
  ])
    assert.equal(validSlug(slug), false);
  for (const url of [
    "javascript:alert(1)",
    "http://example.com/a.jpg",
    "https://user:password@example.com/a.jpg",
    "/images/../secret",
  ])
    assert.equal(validMediaUrl(url), false);
  assert.equal(validMediaUrl("/images/study-abroad.webp"), true);
  assert.ok(
    validateBlog({
      ...completePost(),
      coverImage: "https://example.com/image.webp",
      coverAlt: "",
    }).length,
  );
});
test("enquiry CSV escapes quotes and neutralises spreadsheet formulas", () => {
  const csv = enquiryCsv([
    {
      id: "csv-test",
      name: '=HYPERLINK("bad")',
      email: " +SUM(1)",
      phone: "+919000000000",
      message: "Hello,\nworld",
      status: "new",
      createdAt: "",
      goal: "",
      country: "",
      interest: "",
      assignedTo: "",
      followUpDate: "",
      notes: "",
      sourcePath: "",
    },
  ]);
  assert.ok(csv.includes("'=HYPERLINK"));
  assert.ok(csv.includes("' +SUM"));
  assert.ok(csv.includes('"Hello,\nworld"'));
});
