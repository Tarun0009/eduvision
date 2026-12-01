import test from "node:test";
import assert from "node:assert/strict";
import { defaultContent, validateContent, safeHref, safeImage, withContentDefaults } from "./content-fixture.mjs";

test("saved content without a logo field keeps its edits and uses the supplied logo", () => {
  const legacy = structuredClone(defaultContent);
  delete legacy.brand.logoUrl;
  legacy.home.hero.title = "Previously published heading";
  assert.deepEqual(validateContent(legacy), []);
  const migrated = withContentDefaults(legacy);
  assert.equal(migrated.brand.logoUrl, "");
  assert.equal(migrated.home.hero.title, legacy.home.hero.title);
  migrated.brand.logoUrl = "javascript:alert(1)";
  assert.ok(validateContent(migrated).some((error) => error.includes("logoUrl")));
});

test("default content is publishable", () => {
  assert.deepEqual(validateContent(defaultContent), []);
});

test("older content gains local photos without overwriting client copy or hidden images", () => {
  const legacy = structuredClone(defaultContent);
  delete legacy.home.services[0].imageUrl;
  delete legacy.home.services[0].imageAlt;
  delete legacy.study.imageUrl;
  delete legacy.study.imageAlt;
  legacy.home.services[1].imageUrl = "";
  legacy.study.title = "My study advice";
  assert.deepEqual(validateContent(legacy), []);
  const migrated = withContentDefaults(legacy);
  assert.equal(migrated.home.services[0].imageUrl, "/images/study-abroad.jpg");
  assert.equal(migrated.study.imageUrl, "/images/study-abroad.jpg");
  assert.equal(migrated.study.title, "My study advice");
  assert.equal(migrated.home.services[1].imageUrl, "");
  assert.deepEqual(validateContent(migrated), []);
  assert.equal(safeImage("/images/../../secret.png"), "");
});

test("new pages, destinations, services and enquiry options need no code changes", () => {
  const content = structuredClone(defaultContent);
  content.pages.push({ ...structuredClone(content.pages[0]), slug: "scholarships", title: "Scholarships", visible: true });
  content.study.countries.push({ ...structuredClone(content.study.countries[0]), country: "Japan", code: "JP", interests: ["Design"] });
  content.home.services.push({ ...content.home.services[0], title: "Scholarship support", href: "/page?slug=scholarships" });
  content.contact.goals.push("Scholarship support");
  assert.deepEqual(validateContent(content), []);
});

test("unsafe links and images cannot be published", () => {
  for (const href of ["javascript:alert(1)", "//evil.example", "/\\evil.example", "data:text/html,test", "https://example.com\n"] ) {
    assert.equal(safeHref(href), "/#book");
    const content = structuredClone(defaultContent);
    content.brand.navigation[0].href = href;
    assert.ok(validateContent(content).length);
  }
  for (const image of ["javascript:alert(1)", "data:image/svg+xml,test", "http://example.com/image.png"]) assert.equal(safeImage(image), "");
});

test("invalid stored content and empty destination lists fail safely", () => {
  for (const value of [null, [], {}, { ...defaultContent, home: null }]) assert.ok(validateContent(value).length);
  const content = structuredClone(defaultContent);
  content.study.countries = [];
  assert.ok(validateContent(content).some((message) => message.includes("at least one destination")));
});

test("ambiguous page addresses and destination names are rejected", () => {
  const content = structuredClone(defaultContent);
  content.pages.push(structuredClone(content.pages[0]));
  content.work.countries.push(structuredClone(content.work.countries[0]));
  const errors = validateContent(content);
  assert.ok(errors.some((message) => message.includes("unique address")));
  assert.ok(errors.some((message) => message.includes("destination names must be unique")));
});

test("images require alternative text and enquiry values fit database limits", () => {
  const content = structuredClone(defaultContent);
  content.home.hero.imageAlt = "";
  assert.ok(validateContent(content).some((message) => message.includes("alternative text")));
  const longInterest = structuredClone(defaultContent);
  longInterest.study.countries[0].interests[0] = "x".repeat(121);
  assert.ok(validateContent(longInterest).some((message) => message.includes("1–120")));
  const longGoal = structuredClone(defaultContent);
  longGoal.contact.goals = ["x".repeat(101)];
  assert.ok(validateContent(longGoal).some((message) => message.includes("1–100")));
});
