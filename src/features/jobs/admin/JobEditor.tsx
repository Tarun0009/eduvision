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
        <p
          role="alert"
          className={cx(
            "u-features-admin-admin-error [&.u-features-admin-admin-error]:[padding:14px_18px]",
            "[&.u-features-admin-admin-error]:[border-radius:10px] [&.u-features-admin-admin-error]:[margin-bottom:22px]",
            "[&.u-features-admin-admin-error]:[font-size:0.9375rem] [&.u-features-admin-admin-error]:[line-height:1.65]",
            "[&.u-features-admin-admin-error]:[background:#fff0ed] [&.u-features-admin-admin-error]:[color:#8b3027]",
            "[&.u-features-admin-admin-error]:[border:1px_solid_#e8c4bd]",
          )}
        >
          {error}
        </p>
      )}
      {notice && (
        <p
          role="status"
          className={cx(
            "u-features-admin-admin-success [&.u-features-admin-admin-success]:[padding:14px_18px]",
            "[&.u-features-admin-admin-success]:[border-radius:10px] [&.u-features-admin-admin-success]:[margin-bottom:22px]",
            "[&.u-features-admin-admin-success]:[font-size:0.9375rem] [&.u-features-admin-admin-success]:[line-height:1.65]",
            "[&.u-features-admin-admin-success]:[background:#e9f4ee] [&.u-features-admin-admin-success]:[color:#235c3e]",
            "[&.u-features-admin-admin-success]:[border:1px_solid_#bbd7c7]",
          )}
        >
          {notice}
        </p>
      )}
      {ready ? (
        <fieldset
          disabled={busy}
          className={cx(
            "u-features-admin-admin-editorFieldset [&.u-features-admin-admin-editorFieldset]:[border:0]",
            "[&.u-features-admin-admin-editorFieldset]:p-0 [&.u-features-admin-admin-editorFieldset]:m-0",
            "[&.u-features-admin-admin-editorFieldset]:min-w-0",
          )}
        >
          <div
            className={cx(
              "u-features-admin-admin-toolbar [&.u-features-admin-admin-toolbar]:flex",
              "[&.u-features-admin-admin-toolbar]:items-end [&.u-features-admin-admin-toolbar]:flex-wrap",
              "[&.u-features-admin-admin-toolbar]:gap-4 [&.u-features-admin-admin-toolbar]:[margin-bottom:22px]",
              "[&.u-features-admin-admin-toolbar_>_.u-features-admin-admin-field]:[flex:1]",
              "[&.u-features-admin-admin-toolbar_>_.u-features-admin-admin-field]:[min-width:160px]",
              "[&.u-features-admin-admin-toolbar_.u-features-admin-admin-search]:[flex:2]",
            )}
          >
            <span
              className={cx(
                "u-features-admin-admin-badge [&.u-features-admin-admin-badge]:inline-block",
                "[&.u-features-admin-admin-badge]:[padding:4px_10px] [&.u-features-admin-admin-badge]:[border-radius:20px]",
                "[&.u-features-admin-admin-badge]:[background:var(--paper)] [&.u-features-admin-admin-badge]:[color:#305d4a]",
                "[&.u-features-admin-admin-badge]:[font-size:0.8125rem] [&.u-features-admin-admin-badge]:font-semibold",
              )}
            >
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
            <div
              className={cx(
                "u-features-admin-admin-card [&.u-features-admin-admin-card]:[background:#fff]",
                "[&.u-features-admin-admin-card]:[border:1px_solid_var(--admin-line)]",
                "[&.u-features-admin-admin-card]:[border-radius:16px] [&.u-features-admin-admin-card]:[padding:26px]",
                "[&.u-features-admin-admin-card]:min-w-0 [&.u-features-admin-admin-card]:mb-6",
                "[&.u-features-admin-admin-card_h2]:[font-size:1.375rem] [&.u-features-admin-admin-card_h2]:mb-5",
                "[&.u-features-admin-admin-card_h3]:[font-size:1.125rem]",
                "[&.u-features-admin-admin-card_>_.u-features-admin-admin-field]:mb-5",
                "[&.u-features-admin-admin-card_>_.u-features-admin-admin-grid]:mb-5",
                "[&.u-features-admin-admin-card_>_p]:[margin-bottom:22px] max-[550px]:[&.u-features-admin-admin-card]:p-5",
              )}
            >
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
            <div
              className={cx(
                "u-features-admin-admin-card [&.u-features-admin-admin-card]:[background:#fff]",
                "[&.u-features-admin-admin-card]:[border:1px_solid_var(--admin-line)]",
                "[&.u-features-admin-admin-card]:[border-radius:16px] [&.u-features-admin-admin-card]:[padding:26px]",
                "[&.u-features-admin-admin-card]:min-w-0 [&.u-features-admin-admin-card]:mb-6",
                "[&.u-features-admin-admin-card_h2]:[font-size:1.375rem] [&.u-features-admin-admin-card_h2]:mb-5",
                "[&.u-features-admin-admin-card_h3]:[font-size:1.125rem]",
                "[&.u-features-admin-admin-card_>_.u-features-admin-admin-field]:mb-5",
                "[&.u-features-admin-admin-card_>_.u-features-admin-admin-grid]:mb-5",
                "[&.u-features-admin-admin-card_>_p]:[margin-bottom:22px] max-[550px]:[&.u-features-admin-admin-card]:p-5",
              )}
            >
              <h2>Publication</h2>
              <p
                className={cx(
                  "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
                  "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
                  "[&.u-features-admin-admin-help]:m-0",
                )}
              >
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
