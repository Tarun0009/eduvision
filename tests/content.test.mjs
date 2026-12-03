import test from "node:test";
import assert from "node:assert/strict";
import {
  defaultContent,
  validateContent,
  safeHref,
  safeImage,
  socialHref,
  whatsappHref,
  withContentDefaults,
} from "./content-fixture.mjs";

test("destination images render from nested local folders without accepting traversal", () => {
  assert.equal(
    safeImage("/images/destinations/germany.webp"),
    "/images/destinations/germany.webp",
  );
  for (const path of [
    "/images/../private.webp",
    "/images/%2e%2e/private.webp",
    "//example.com/photo.webp",
    "/images/destinations/photo.svg",
  ])
    assert.equal(safeImage(path), "");
});

test("social contact settings migrate safely and reject invalid destinations", () => {
  const legacy = structuredClone(defaultContent);
  delete legacy.brand.whatsappNumber;
  delete legacy.brand.socialLinks;
  assert.deepEqual(validateContent(legacy), []);
  const content = withContentDefaults(legacy);
  assert.equal(content.brand.whatsappNumber, "");
  assert.deepEqual(content.brand.socialLinks, defaultContent.brand.socialLinks);
  assert.equal(whatsappHref("+1 (202) 555-0123"), "https://wa.me/12025550123");
  for (const value of [
    "",
    "0123456789",
    "javascript:alert(1)",
    "123",
    "1234567890123456",
  ])
    assert.equal(whatsappHref(value), "");
  for (const value of [
    "javascript:alert(1)",
    "http://example.com",
    "https://user:pass@example.com",
    "/#book",
  ])
    assert.equal(socialHref(value), "");
  content.brand.socialLinks[0].href = "https://www.instagram.com/example/";
  content.brand.whatsappNumber = "+1 (202) 555-0123";
  assert.deepEqual(validateContent(content), []);
  content.brand.socialLinks[0].href = "javascript:alert(1)";
  content.brand.whatsappNumber = "123";
  assert.equal(validateContent(content).length, 2);
});

test("saved content without a logo field keeps its edits and uses the supplied logo", () => {
  const legacy = structuredClone(defaultContent);
  delete legacy.brand.logoUrl;
  legacy.home.hero.title = "Previously published heading";
  assert.deepEqual(validateContent(legacy), []);
  const migrated = withContentDefaults(legacy);
  assert.equal(migrated.brand.logoUrl, "");
  assert.equal(migrated.home.hero.title, legacy.home.hero.title);
  migrated.brand.logoUrl = "javascript:alert(1)";
  assert.ok(
    validateContent(migrated).some((error) => error.includes("logoUrl")),
  );
});

test("default content is publishable", () => {
  assert.deepEqual(validateContent(defaultContent), []);
});

test("the service expansion preserves published edits and migrates old navigation once", () => {
  const legacy = structuredClone(defaultContent);
  legacy.trade = { title: "Retired service" };
  delete legacy.home.growth;
  delete legacy.home.indiaFeature;
  for (const kind of ["india", "marketing"]) {
    for (const field of [
      "focusTitle",
      "focusDescription",
      "focusAreas",
      "faqsTitle",
      "faqs",
    ])
      delete legacy[kind][field];
  }
  legacy.marketing.title = "The client's marketing headline";
  legacy.brand.navigation = [
    { label: "Our story", href: "/about" },
    { label: "Study in India", href: "/study-in-india" },
    { label: "Trade marketing", href: "/trade-marketing" },
  ];
  legacy.contact.goals = [
    "Study abroad",
    "Study in India",
    "Digital marketing",
    "Trade marketing",
  ];
  const previousHero = structuredClone(legacy.home.hero);
  assert.deepEqual(validateContent(legacy), []);
  const migrated = withContentDefaults(legacy);
  assert.deepEqual(migrated.home.hero, previousHero);
  assert.equal(migrated.marketing.title, "The client's marketing headline");
  assert.equal(migrated.brand.navigation[0].label, "Our story");
  for (const href of ["/domestic-study", "/digital-marketing"])
    assert.ok(migrated.brand.navigation.some((item) => item.href === href));
  assert.ok(migrated.contact.goals.includes("Domestic Study"));
  assert.ok(!migrated.contact.goals.includes("Trade marketing"));
  assert.ok(
    !migrated.brand.navigation.some((item) => item.href === "/trade-marketing"),
  );
  assert.equal(
    migrated.brand.navigation.find((item) => item.href === "/domestic-study")
      .label,
    "Domestic Study",
  );
  assert.equal(migrated.trade, undefined);
  assert.ok(migrated.india.focusAreas[0].courses.length > 0);
  assert.ok(migrated.india.focusAreas.length > 0);
  assert.deepEqual(validateContent(migrated), []);
  assert.deepEqual(withContentDefaults(migrated), migrated);
  migrated.brand.navigation = [];
  migrated.home.growth.visible = false;
  assert.deepEqual(withContentDefaults(migrated).brand.navigation, []);
  assert.equal(withContentDefaults(migrated).home.growth.visible, false);
});

test("service discovery fields are validated before rendering or submitting enquiries", () => {
  const content = structuredClone(defaultContent);
  content.india.focusAreas[0].title = "x".repeat(121);
  assert.ok(
    validateContent(content).some((error) =>
      error.includes("focus area titles"),
    ),
  );
  const malformed = structuredClone(defaultContent);
  malformed.india.focusAreas = null;
  assert.ok(validateContent(malformed).length);
  const invalidImage = structuredClone(defaultContent);
  invalidImage.india.imageAlt = "";
  assert.ok(
    validateContent(invalidImage).some((error) =>
      error.includes("alternative text"),
    ),
  );
});

test("domestic course lists migrate without changing subject copy and reject unsafe lengths", () => {
  const legacy = structuredClone(defaultContent);
  legacy.india.focusAreas[0].description = "The client's own course guidance";
  for (const area of legacy.india.focusAreas) delete area.courses;
  assert.deepEqual(validateContent(legacy), []);
  const migrated = withContentDefaults(legacy);
  assert.equal(
    migrated.india.focusAreas[0].description,
    "The client's own course guidance",
  );
  assert.ok(migrated.india.focusAreas[0].courses.includes("B.Tech / B.E."));
  migrated.india.focusAreas[0].courses = ["x".repeat(121)];
  assert.ok(
    validateContent(migrated).some((error) =>
      error.includes("Domestic courses"),
    ),
  );
  migrated.india.focusAreas[0].courses = ["B.Tech", "B.Tech"];
  assert.ok(
    validateContent(migrated).some((error) =>
      error.includes("Domestic courses must be unique"),
    ),
  );
});

test("agency sections migrate without overwriting existing content or publishing sample profiles", () => {
  const legacy = structuredClone(defaultContent);
  for (const key of ["about", "india", "marketing", "testimonials"])
    delete legacy[key];
  legacy.home.hero.title = "Client heading";
  legacy.home.services[2].href = "/?section=study-in-india#book";
  assert.deepEqual(validateContent(legacy), []);
  const content = withContentDefaults(legacy);
  assert.equal(content.home.hero.title, "Client heading");
  assert.equal(content.home.services[2].href, "/domestic-study");
  assert.equal(content.about.team[0].visible, false);
  assert.equal(content.testimonials.items[0].visible, false);
  assert.deepEqual(validateContent(content), []);
});

test("published team profiles and testimonials need real content and permission", () => {
  const content = structuredClone(defaultContent);
  content.about.team[0].visible = true;
  content.testimonials.items[0].visible = true;
  assert.ok(
    validateContent(content).some((error) => error.startsWith("Team:")),
  );
  assert.ok(
    validateContent(content).some((error) => error.startsWith("Testimonials:")),
  );
  Object.assign(content.about.team[0], {
    name: "Test advisor",
    role: "Advisor",
    bio: "Test biography",
  });
  Object.assign(content.testimonials.items[0], {
    name: "Test student",
    detail: "Test course, 2026",
    quote: "Test quote",
    consentConfirmed: true,
  });
  assert.deepEqual(validateContent(content), []);
  content.testimonials.items[0].sourceUrl = "javascript:alert(1)";
  assert.ok(
    validateContent(content).some((error) => error.includes("sourceUrl")),
  );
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
  assert.equal(migrated.home.services[0].imageUrl, "/images/study-abroad.webp");
  assert.equal(migrated.study.imageUrl, "/images/study-abroad.webp");
  assert.equal(migrated.study.title, "My study advice");
  assert.equal(migrated.home.services[1].imageUrl, "");
  assert.deepEqual(validateContent(migrated), []);
  assert.equal(safeImage("/images/../../secret.png"), "");
});

test("new pages, destinations, services and enquiry options need no code changes", () => {
  const content = structuredClone(defaultContent);
  content.pages.push({
    ...structuredClone(content.pages[0]),
    slug: "scholarships",
    title: "Scholarships",
    visible: true,
  });
  content.study.countries.push({
    ...structuredClone(content.study.countries[0]),
    country: "Japan",
    code: "JP",
    interests: ["Design"],
  });
  content.home.services.push({
    ...content.home.services[0],
    title: "Scholarship support",
    href: "/page?slug=scholarships",
  });
  content.contact.goals.push("Scholarship support");
  assert.deepEqual(validateContent(content), []);
});

test("unsafe links and images cannot be published", () => {
  for (const href of [
    "javascript:alert(1)",
    "//evil.example",
    "/\\evil.example",
    "data:text/html,test",
    "https://example.com\n",
  ]) {
    assert.equal(safeHref(href), "/#book");
    const content = structuredClone(defaultContent);
    content.brand.navigation[0].href = href;
    assert.ok(validateContent(content).length);
  }
  for (const image of [
    "javascript:alert(1)",
    "data:image/svg+xml,test",
    "http://example.com/image.png",
  ])
    assert.equal(safeImage(image), "");
});

test("invalid stored content and empty destination lists fail safely", () => {
  for (const value of [null, [], {}, { ...defaultContent, home: null }])
    assert.ok(validateContent(value).length);
  const content = structuredClone(defaultContent);
  content.study.countries = [];
  assert.ok(
    validateContent(content).some((message) =>
      message.includes("at least one destination"),
    ),
  );
});

test("ambiguous page addresses and destination names are rejected", () => {
  const content = structuredClone(defaultContent);
  content.pages.push(structuredClone(content.pages[0]));
  content.work.countries.push(structuredClone(content.work.countries[0]));
  const errors = validateContent(content);
  assert.ok(errors.some((message) => message.includes("unique address")));
  assert.ok(
    errors.some((message) =>
      message.includes("destination names must be unique"),
    ),
  );
});

test("images require alternative text and enquiry values fit database limits", () => {
  const content = structuredClone(defaultContent);
  content.home.hero.imageAlt = "";
  assert.ok(
    validateContent(content).some((message) =>
      message.includes("alternative text"),
    ),
  );
  const longInterest = structuredClone(defaultContent);
  longInterest.study.countries[0].interests[0] = "x".repeat(121);
  assert.ok(
    validateContent(longInterest).some((message) => message.includes("1–120")),
  );
  const longGoal = structuredClone(defaultContent);
  longGoal.contact.goals = ["x".repeat(101)];
  assert.ok(
    validateContent(longGoal).some((message) => message.includes("1–100")),
  );
});
