"use client";

import { cx } from "@/lib/class-names";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useAdmin } from "@/features/admin/AdminProvider";
import { useUnsavedChanges } from "@/features/admin/hooks/useUnsavedChanges";
import AdminHeading from "@/features/admin/components/AdminHeading";
import { loadManaged, saveManaged, unpublishJob } from "@/lib/cms/repository";
import { versionsOf, type ManagedPair } from "@/lib/cms/types";
import { emptyJob, type Job } from "../types";
import { validateJob } from "../validation";
import { sampleJobs } from "../sample-jobs";
import JobFields from "./JobFields";
import JobCard from "../components/JobCard";
import JobDetails from "../components/JobDetails";
import ApplicationForm from "../applications/ApplicationForm";
import styles from "@/features/admin/admin.styles";
export default function JobEditor({ slug }: { slug?: string }) {
  const { demo, setDirty, confirmLeave } = useAdmin(),
    router = useRouter();
  const [job, setJob] = useState(emptyJob),
    [pair, setPair] = useState<ManagedPair<Job>>({
      draft: null,
      published: null,
    }),
    [baseline, setBaseline] = useState(""),
    [ready, setReady] = useState(false),
    [preview, setPreview] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState("");
  useUnsavedChanges(ready && JSON.stringify(job) !== baseline);
  useEffect(() => {
    let active = true;
    setReady(false);
    (async () => {
      const loaded = slug
        ? await loadManaged<Job>("jobs", slug, demo)
        : { draft: null, published: null };
      const next =
        loaded.draft?.content ?? loaded.published?.content ?? emptyJob();
      if (slug && !loaded.draft && !loaded.published)
        throw new Error("This vacancy was not found.");
      if (slug && validateJob(next).length)
        throw new Error(
          "This vacancy needs a developer review before editing.",
        );
      if (active) {
        setPair(loaded);
        setJob(next);
        setBaseline(JSON.stringify(next));
        setReady(true);
      }
    })().catch((e) => {
      if (active) setError(e.message);
    });
    return () => {
      active = false;
    };
  }, [slug, demo]);
  async function save(publish: boolean) {
    const errors = validateJob(job, publish);
    if (errors.length) {
      setError(errors.join(" "));
      return;
    }
    if (
      publish &&
      !window.confirm(
        demo
          ? "Publish this vacancy in preview?"
          : "Publish this vacancy and accept applications?",
      )
    )
      return;
    setBusy(true);
    setError("");
    try {
      setPair(
        await saveManaged(
          "jobs",
          job.slug,
          job,
          versionsOf(pair),
          publish,
          demo,
        ),
      );
      setBaseline(JSON.stringify(job));
      setDirty(false);
      setNotice(
        publish
          ? "Vacancy published."
          : "Draft saved. The public vacancy is unchanged.",
      );
      if (!slug) router.replace("/admin/jobs/" + job.slug);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save.");
    } finally {
      setBusy(false);
    }
  }
  async function close(remove = false) {
    if (
      (remove && !confirmLeave()) ||
      !window.confirm(
        remove
          ? "Delete this unpublished draft?"
          : "Remove this vacancy from the website and close applications? Existing applications will be retained.",
      )
    )
      return;
    setBusy(true);
    try {
      await unpublishJob(job.slug, versionsOf(pair), demo, remove);
      if (remove) {
        setDirty(false);
        router.push("/admin/jobs");
      } else {
        setPair((p) => ({ ...p, published: null }));
        setNotice(
          "Vacancy closed. Its draft and existing applications are retained.",
        );
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to close vacancy.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <AdminHeading
        title={slug ? "Edit vacancy" : "New vacancy"}
        description="Manage overseas roles, destinations and homepage placement."
        actions={
          <ButtonLink
            variant="secondary"
            href="/admin/jobs"
            onClick={(e) => {
              if (!confirmLeave()) e.preventDefault();
            }}
          >
            All vacancies
          </ButtonLink>
        }
      />
      {error && (
        <p role="alert" className={cx(styles.error)}>
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className={cx(styles.success)}>
          {notice}
        </p>
      )}
      {ready ? (
        <fieldset disabled={busy} className={cx(styles.editorFieldset)}>
          <div className={cx(styles.toolbar)}>
            <span className={cx(styles.badge)}>
              {pair.published ? "Published" : "Draft"}
            </span>
            <Button variant="secondary" onClick={() => setPreview(!preview)}>
              {preview ? "Return to editor" : "Preview vacancy"}
            </Button>
            <Button variant="secondary" onClick={() => save(false)}>
              Save draft
            </Button>
            <Button onClick={() => save(true)}>
              {busy ? "Saving…" : "Publish vacancy"}
            </Button>
            {demo && !slug && (
              <Button
                variant="secondary"
                onClick={() => setJob({ ...sampleJobs[0] })}
              >
                Load example vacancy
              </Button>
            )}
          </div>
          {preview ? (
            <div className={cx(styles.card)}>
              <div className="max-w-[380px]">
                <JobCard job={job} preview />
              </div>
              <JobDetails job={job} preview />
              <ApplicationForm key={job.slug} job={job} preview />
            </div>
          ) : (
            <JobFields job={job} onChange={setJob} locked={Boolean(slug)} />
          )}{" "}
          {slug && (
            <div className={cx(styles.card)}>
              <h2>Publication</h2>
              <p className={cx(styles.help)}>
                Draft revision {pair.draft?.revision ?? 0}. Published revision{" "}
                {pair.published?.revision ?? 0}.
              </p>
              {pair.published ? (
                <Button variant="secondary" onClick={() => close()}>
                  Close applications
                </Button>
              ) : (
                <Button variant="secondary" onClick={() => close(true)}>
                  Delete draft
                </Button>
              )}
            </div>
          )}
        </fieldset>
      ) : (
        !error && <p role="status">Loading vacancy…</p>
      )}
    </>
  );
}
