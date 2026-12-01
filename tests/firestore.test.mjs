import test from "node:test";
import assert from "node:assert/strict";
import { initializeApp, deleteApp } from "firebase/app";
import { collection, connectFirestoreEmulator, deleteDoc, doc, getDoc, getDocs, getFirestore, serverTimestamp, setDoc, terminate, updateDoc } from "firebase/firestore";
import { defaultContent } from "./content-fixture.mjs";

const emulator = process.env.FIRESTORE_EMULATOR_HOST;
test("content and enquiry access rules", { skip: !emulator, timeout: 60_000 }, async (t) => {
  const [host, port] = emulator.split(":");
  const apps = [];
  function client(name, claims) {
    const app = initializeApp({ projectId: "demo-eduvision", apiKey: "demo-key" }, `rules-${name}`);
    const db = getFirestore(app);
    connectFirestoreEmulator(db, host, Number(port), claims ? { mockUserToken: { sub: name, ...claims } } : undefined);
    apps.push({ app, db });
    return db;
  }
  const admin = client("admin", { admin: true });
  const visitor = client("visitor");
  const member = client("member", { admin: false });
  const record = (content) => ({ content, schemaVersion: 1, revision: 1, updatedBy: "admin", updatedAt: serverTimestamp() });
  const denied = (promise) => assert.rejects(promise, (error) => error.code === "permission-denied");
  try {
    await t.test("admin publishes content; visitors can only read the published document", async () => {
      await setDoc(doc(admin, "siteContent", "published"), record(defaultContent));
      const draft = structuredClone(defaultContent);
      draft.home.hero.title = "Private draft title";
      await setDoc(doc(admin, "siteContent", "draft"), record(draft));
      assert.equal((await getDoc(doc(visitor, "siteContent", "published"))).data().content.home.hero.title, defaultContent.home.hero.title);
      await denied(getDoc(doc(visitor, "siteContent", "draft")));
      await denied(getDoc(doc(member, "siteContent", "draft")));
      await denied(getDocs(collection(visitor, "siteContent")));
      await denied(setDoc(doc(member, "siteContent", "published"), record(draft)));
      await denied(setDoc(doc(visitor, "siteContent", "published"), record(draft)));
    });
    await t.test("content writes require audit fields and an allowed document", async () => {
      await denied(setDoc(doc(admin, "siteContent", "unexpected"), record(defaultContent)));
      await denied(setDoc(doc(admin, "siteContent", "draft"), { content: defaultContent }));
      await denied(setDoc(doc(admin, "siteContent", "draft"), { ...record(defaultContent), updatedBy: "someone-else" }));
      await denied(deleteDoc(doc(admin, "siteContent", "published")));
    });
    await t.test("visitors submit custom enquiry options but cannot read or change leads", async () => {
      const lead = { name: "Test Visitor", email: "visitor@example.com", phone: "+919876543210", goal: "Scholarship support", country: "Japan", interest: "Design", section: "general", status: "new", createdAt: serverTimestamp() };
      await setDoc(doc(visitor, "leads", "valid-enquiry"), lead);
      await setDoc(doc(visitor, "leads", "message-enquiry"), { ...lead, message: "Study plans\n" + "a".repeat(1988) });
      assert.equal((await getDoc(doc(admin, "leads", "message-enquiry"))).data().message.length, 2000);
      await setDoc(doc(visitor, "leads", "empty-message"), { ...lead, message: "" });
      await denied(setDoc(doc(visitor, "leads", "long-message"), { ...lead, message: "a".repeat(2001) }));
      await denied(setDoc(doc(visitor, "leads", "invalid-message"), { ...lead, message: 123 }));
      await denied(getDoc(doc(visitor, "leads", "message-enquiry")));
      await denied(updateDoc(doc(admin, "leads", "message-enquiry"), { message: "Changed", updatedBy: "admin", updatedAt: serverTimestamp() }));
      await denied(setDoc(doc(visitor, "leads", "invalid-enquiry"), { ...lead, status: "qualified" }));
      await denied(getDocs(collection(visitor, "leads")));
      await denied(getDocs(collection(member, "leads")));
      await denied(updateDoc(doc(visitor, "leads", "valid-enquiry"), { status: "closed" }));
      await denied(deleteDoc(doc(visitor, "leads", "valid-enquiry")));
      const audit = { updatedBy: "admin", updatedAt: serverTimestamp() };
      await updateDoc(doc(admin, "leads", "valid-enquiry"), { status: "contacted", ...audit });
      assert.equal((await getDoc(doc(admin, "leads", "valid-enquiry"))).data().status, "contacted");
      await denied(updateDoc(doc(admin, "leads", "valid-enquiry"), { email: "changed@example.com" }));
      await updateDoc(doc(admin, "leads", "valid-enquiry"), { assignedTo: "Advisor", followUpDate: "2026-12-05", notes: "Discuss course shortlist", ...audit });
      assert.equal((await getDoc(doc(admin, "leads", "valid-enquiry"))).data().notes, "Discuss course shortlist");
      await denied(updateDoc(doc(visitor, "leads", "valid-enquiry"), { notes: "Public edit", ...audit }));
      await denied(updateDoc(doc(admin, "leads", "valid-enquiry"), { notes: "x".repeat(5001), ...audit }));
      await denied(updateDoc(doc(admin, "leads", "valid-enquiry"), { followUpDate: "tomorrow", ...audit }));
      await denied(updateDoc(doc(admin, "leads", "valid-enquiry"), { notificationStatus: "sent", ...audit }));
      await denied(updateDoc(doc(admin, "leads", "valid-enquiry"), { notes: "Spoofed", ...audit, updatedBy: "other" }));
      await setDoc(doc(visitor, "leads", "source-enquiry"), { ...lead, sourcePath: "/study-in-india" });
      await setDoc(doc(visitor, "leads", "domestic-enquiry"), { ...lead, goal: "Domestic Study", section: "domestic-study", country: "", interest: "BCA", sourcePath: "/domestic-study" });
      assert.equal((await getDoc(doc(admin, "leads", "domestic-enquiry"))).data().goal, "Domestic Study");
      await denied(getDoc(doc(visitor, "leads", "domestic-enquiry")));
      await denied(setDoc(doc(visitor, "leads", "retired-service"), { ...lead, section: "trade-marketing" }));
      await denied(setDoc(doc(visitor, "leads", "unknown-section"), { ...lead, section: "unrecognised-section" }));
      await denied(setDoc(doc(visitor, "leads", "private-fields"), { ...lead, notes: "Injected" }));
      await denied(setDoc(doc(visitor, "leads", "email-fields"), { ...lead, notificationStatus: "sent" }));
      await denied(setDoc(doc(visitor, "leads", "invalid-source"), { ...lead, sourcePath: "https://other.example" }));
      await deleteDoc(doc(admin, "leads", "valid-enquiry"));
    });
  } finally {
    for (const { app, db } of apps) { await terminate(db); await deleteApp(app); }
  }
});
