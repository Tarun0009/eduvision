import test from "node:test";
import assert from "node:assert/strict";
import { initializeApp, deleteApp } from "firebase/app";
import {
  collection,
  connectFirestoreEmulator,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  query,
  where,
  serverTimestamp,
  setDoc,
  terminate,
  updateDoc,
} from "firebase/firestore";
import {
  connectStorageEmulator,
  deleteObject,
  getBytes,
  getStorage,
  ref,
  uploadBytes,
} from "firebase/storage";
import { completeJob, applicant } from "./jobs-fixture.mjs";
import { moduleUrl } from "./blog-fixture.mjs";
test(
  "jobs and private application access rules",
  { skip: !process.env.FIRESTORE_EMULATOR_HOST, timeout: 90000 },
  async (t) => {
    const apps = [];
    function client(name, claims) {
      const app = initializeApp(
          {
            projectId: "demo-eduvision",
            apiKey: "demo-key",
            storageBucket: "demo-eduvision.appspot.com",
          },
          "jobs-" + name,
        ),
        db = getFirestore(app),
        storage = getStorage(app);
      const [host, port] = process.env.FIRESTORE_EMULATOR_HOST.split(":");
      const options = claims
        ? { mockUserToken: { sub: name, ...claims } }
        : undefined;
      connectFirestoreEmulator(db, host, Number(port), options);
      if (process.env.FIREBASE_STORAGE_EMULATOR_HOST) {
        const [sh, sp] = process.env.FIREBASE_STORAGE_EMULATOR_HOST.split(":");
        connectStorageEmulator(storage, sh, Number(sp), options);
      }
      apps.push({ app, db });
      return { db, storage };
    }
    const admin = client("job-admin", { admin: true }),
      owner = client("applicant-one", {}),
      other = client("applicant-two", {}),
      visitor = client("public");
    const denied = (p) =>
      assert.rejects(
        p,
        (e) =>
          e.code === "permission-denied" || e.code === "storage/unauthorized",
      );
    const record = (content) => ({
      content,
      revision: 1,
      schemaVersion: 1,
      updatedBy: "job-admin",
      updatedAt: serverTimestamp(),
    });
    const job = completeJob(),
      id = "a".repeat(32),
      path = `resumes/applicant-one/${id}/00000000-0000-0000-0000-000000000000.pdf`;
    const application = () => ({
      ...applicant,
      applicantId: "applicant-one",
      jobId: job.slug,
      jobTitle: job.title,
      employer: job.employer,
      country: job.country,
      resumePath: path,
      resumeName: "resume.pdf",
      resumeSize: 50,
      status: "submitted",
      statusMessage: "",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      updatedBy: "applicant-one",
      sourcePath: "/jobs/" + job.slug,
    });
    try {
      await t.test(
        "private drafts, verified publication and transactional revisions",
        async () => {
          await denied(setDoc(doc(other.db, "jobs", job.slug), record(job)));
          await denied(
            setDoc(
              doc(admin.db, "jobs", job.slug),
              record({ ...job, confirmed: false }),
            ),
          );
          globalThis.__jobRuleDb = admin.db;
          const repo = await import(
            moduleUrl("../src/lib/cms/repository.ts", {
              "firebase/firestore": import.meta.resolve("firebase/firestore"),
              "@/lib/firebase":
                'data:text/javascript,export const db=globalThis.__jobRuleDb;export const auth={currentUser:{uid:"job-admin"}};',
              "./types": moduleUrl("../src/lib/cms/types.ts"),
              "./preview-store": moduleUrl("../src/lib/cms/preview-store.ts"),
            })
          );
          const pair = await repo.saveManaged(
            "jobs",
            job.slug,
            job,
            { draft: 0, published: 0 },
            true,
            false,
          );
          assert.equal(pair.published.revision, 1);
          await denied(getDoc(doc(owner.db, "jobDrafts", job.slug)));
          assert.equal(
            (await getDoc(doc(visitor.db, "jobs", job.slug))).data().content
              .title,
            job.title,
          );
          await repo.saveManaged(
            "jobs",
            job.slug,
            { ...job, title: "Private revision" },
            { draft: 1, published: 1 },
            false,
            false,
          );
          assert.equal(
            (await getDoc(doc(visitor.db, "jobs", job.slug))).data().content
              .title,
            job.title,
          );
          await assert.rejects(
            repo.saveManaged(
              "jobs",
              job.slug,
              job,
              { draft: 1, published: 1 },
              true,
              false,
            ),
            /changed|updated|elsewhere/i,
          );
          const closing = completeJob("closed-vacancy");
          await repo.saveManaged(
            "jobs",
            closing.slug,
            closing,
            { draft: 0, published: 0 },
            true,
            false,
          );
          await repo.unpublishJob(
            closing.slug,
            { draft: 1, published: 1 },
            false,
          );
          assert.equal(
            (await getDoc(doc(visitor.db, "jobs", closing.slug))).exists(),
            false,
          );
          delete globalThis.__jobRuleDb;
        },
      );
      await t.test(
        "only the owner can submit and read their application",
        async () => {
          assert.equal(
            (await getDoc(doc(owner.db, "jobApplications", id))).exists(),
            false,
          );
          await denied(
            setDoc(doc(visitor.db, "jobApplications", id), application()),
          );
          await denied(
            setDoc(doc(other.db, "jobApplications", id), application()),
          );
          for (const change of [
            { jobTitle: "Forged role" },
            { status: "offered" },
            { consent: false },
            { resumePath: path.replace("applicant-one", "applicant-two") },
            { notes: "Injected private notes" },
            { jobId: "closed-vacancy" },
          ])
            await denied(
              setDoc(doc(owner.db, "jobApplications", id), {
                ...application(),
                ...change,
              }),
            );
          const expired = {
            ...completeJob("expired-vacancy"),
            closingDate: "2020-01-01",
            closingAt: 1577903399999,
          };
          await setDoc(doc(admin.db, "jobs", expired.slug), record(expired));
          await denied(
            setDoc(doc(owner.db, "jobApplications", id), {
              ...application(),
              jobId: expired.slug,
              sourcePath: "/jobs/" + expired.slug,
            }),
          );
          await setDoc(doc(owner.db, "jobApplications", id), application());
          assert.equal(
            (await getDoc(doc(owner.db, "jobApplications", id))).data().email,
            applicant.email,
          );
          await denied(getDoc(doc(other.db, "jobApplications", id)));
          await denied(getDoc(doc(visitor.db, "jobApplications", id)));
          await denied(getDocs(collection(owner.db, "jobApplications")));
          assert.equal(
            (
              await getDocs(
                query(
                  collection(owner.db, "jobApplications"),
                  where("applicantId", "==", "applicant-one"),
                ),
              )
            ).size,
            1,
          );
          await denied(
            updateDoc(doc(owner.db, "jobApplications", id), {
              status: "offered",
            }),
          );
        },
      );
      await t.test(
        "admin progress updates preserve applicant data and keep notes private",
        async () => {
          const audit = {
            updatedBy: "job-admin",
            updatedAt: serverTimestamp(),
          };
          await updateDoc(doc(admin.db, "jobApplications", id), {
            status: "reviewing",
            statusMessage: "Review in progress",
            ...audit,
          });
          await denied(
            updateDoc(doc(admin.db, "jobApplications", id), {
              email: "changed@example.com",
              ...audit,
            }),
          );
          await denied(
            updateDoc(doc(admin.db, "jobApplications", id), {
              status: "unexpected",
              ...audit,
            }),
          );
          await setDoc(doc(admin.db, "jobApplicationNotes", id), {
            assignedTo: "Advisor",
            notes: "Private note",
            revision: 1,
            ...audit,
          });
          await denied(getDoc(doc(owner.db, "jobApplicationNotes", id)));
          await denied(getDocs(collection(other.db, "jobApplicationNotes")));
          assert.equal(
            (await getDoc(doc(owner.db, "jobApplications", id))).data()
              .statusMessage,
            "Review in progress",
          );
          assert.equal(
            (await getDoc(doc(owner.db, "jobApplications", id))).data().notes,
            undefined,
          );
        },
      );
      await t.test(
        "private PDF access, immutable uploads and limits",
        { skip: !process.env.FIREBASE_STORAGE_EMULATOR_HOST },
        async () => {
          const bytes = new TextEncoder().encode("%PDF-1.7\nTest fixture");
          await denied(
            uploadBytes(ref(other.storage, path), bytes, {
              contentType: "application/pdf",
            }),
          );
          await denied(
            uploadBytes(ref(owner.storage, path), bytes, {
              contentType: "text/plain",
            }),
          );
          await denied(
            uploadBytes(
              ref(owner.storage, path),
              new Uint8Array(5 * 1024 * 1024 + 1),
              { contentType: "application/pdf" },
            ),
          );
          await uploadBytes(ref(owner.storage, path), bytes, {
            contentType: "application/pdf",
          });
          await denied(
            uploadBytes(ref(owner.storage, path), bytes, {
              contentType: "application/pdf",
            }),
          );
          assert.equal(
            (await getBytes(ref(owner.storage, path))).byteLength,
            bytes.length,
          );
          assert.equal(
            (await getBytes(ref(admin.storage, path))).byteLength,
            bytes.length,
          );
          await denied(getBytes(ref(other.storage, path)));
          await denied(getBytes(ref(visitor.storage, path)));
          await deleteObject(ref(admin.storage, path));
        },
      );
    } finally {
      for (const { app, db } of apps) {
        await terminate(db);
        await deleteApp(app);
      }
    }
  },
);
