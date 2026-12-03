"use client";
import { cx } from "@/lib/class-names";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import AdminField from "@/features/admin/components/AdminField";
import { useAdmin } from "@/features/admin/AdminProvider";
import { useUnsavedChanges } from "@/features/admin/hooks/useUnsavedChanges";
import {
  applicationReference,
  jobStatuses,
  statusLabels,
  type JobApplication,
} from "../types";
import {
  deleteApplication,
  downloadResume,
  emptyReview,
  loadReview,
  saveReview,
} from "./application-repository";
export default function ApplicationReview({
  application,
  onClose,
}: {
  application: JobApplication;
  onClose: () => void;
}) {
  const { demo, confirmLeave, setDirty } = useAdmin(),
    [original, setOriginal] = useState(application),
    [review, setReview] = useState(emptyReview),
    [status, setStatus] = useState(application.status),
    [baseline, setBaseline] = useState(""),
    [ready, setReady] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState("");
  useEffect(() => {
    let active = true;
    setReady(false);
    setOriginal(application);
    setStatus(application.status);
    loadReview(application.id, demo)
      .then((value) => {
        if (active) {
          setReview(value);
          setBaseline(JSON.stringify([value, application.status]));
          setReady(true);
        }
      })
      .catch((e) => {
        if (active) setError(e.message);
      });
    return () => {
      active = false;
    };
  }, [application.id, demo, application.status, application.statusMessage]);
  useUnsavedChanges(ready && baseline !== JSON.stringify([review, status]));
  async function save() {
    setBusy(true);
    setError("");
    try {
      await saveReview(original, review, status, original.statusMessage, demo);
      const next = { ...review, revision: review.revision + 1 };
      setReview(next);
      setOriginal({ ...original, status });
      setBaseline(JSON.stringify([next, status]));
      setDirty(false);
      setNotice("Review saved.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save review.");
    } finally {
      setBusy(false);
    }
  }
  async function remove() {
    if (
      !window.confirm(
        "Permanently delete this application, private notes and résumé? This cannot be undone.",
      )
    )
      return;
    setBusy(true);
    setError("");
    try {
      await deleteApplication(original, demo);
      setDirty(false);
      onClose();
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Unable to delete application. Please retry.",
      );
      setBusy(false);
    }
  }
  return (
    <section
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
      aria-labelledby="application-heading"
    >
      <div
        className={cx(
          "u-features-admin-admin-recordHeader [&.u-features-admin-admin-recordHeader]:flex",
          "[&.u-features-admin-admin-recordHeader]:justify-between [&.u-features-admin-admin-recordHeader]:[gap:18px]",
          "[&.u-features-admin-admin-recordHeader]:items-center",
          "[&.u-features-admin-admin-recordHeader]:[margin-bottom:18px] [&.u-features-admin-admin-recordHeader_h3]:m-0",
          "max-[550px]:[&.u-features-admin-admin-recordHeader]:flex-wrap",
        )}
      >
        <div>
          <h2 id="application-heading">{original.name}</h2>
          <p
            className={cx(
              "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
              "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
              "[&.u-features-admin-admin-help]:m-0",
            )}
          >
            {applicationReference(original.id)} · {original.jobTitle}
          </p>
        </div>
        <Button
          variant="secondary"
          disabled={busy}
          onClick={() => {
            if (confirmLeave()) onClose();
          }}
        >
          Close review
        </Button>
      </div>
      <div
        className={cx(
          "u-features-admin-admin-grid [&.u-features-admin-admin-grid]:grid",
          "[&.u-features-admin-admin-grid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
          "[&.u-features-admin-admin-grid]:gap-5 max-[550px]:[&.u-features-admin-admin-grid]:[grid-template-columns:1fr]",
        )}
      >
        {[
          ["Email", original.email],
          ["Phone", original.phone],
          ["Location", original.city],
          ["Qualification", original.qualification],
          ["Current role", original.currentRole],
          ["Experience", original.experience + " years"],
          ["Availability", original.availability],
          ["Employer", original.employer],
        ].map(([label, value]) => (
          <div key={label}>
            <span
              className={cx(
                "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
                "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
                "[&.u-features-admin-admin-help]:m-0",
              )}
            >
              {label}
            </span>
            <p className="[overflow-wrap:anywhere]">{value}</p>
          </div>
        ))}
      </div>
      <h3>Relevant skills</h3>
      <p
        className={cx(
          "u-features-admin-admin-message [&.u-features-admin-admin-message]:whitespace-pre-wrap",
          "[&.u-features-admin-admin-message]:[background:var(--paper)]",
          "[&.u-features-admin-admin-message]:[border-radius:12px] [&.u-features-admin-admin-message]:p-5",
        )}
      >
        {original.skills}
      </p>
      {original.message && (
        <>
          <h3>Applicant’s message</h3>
          <p
            className={cx(
              "u-features-admin-admin-message [&.u-features-admin-admin-message]:whitespace-pre-wrap",
              "[&.u-features-admin-admin-message]:[background:var(--paper)]",
              "[&.u-features-admin-admin-message]:[border-radius:12px] [&.u-features-admin-admin-message]:p-5",
            )}
          >
            {original.message}
          </p>
        </>
      )}
      <p
        className={cx(
          "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
          "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
          "[&.u-features-admin-admin-help]:m-0",
        )}
      >
        Résumé: {original.resumeName || "Not uploaded"}. Permission to review:{" "}
        {original.consent ? "Given" : "Not recorded"}.
      </p>
      <Button
        variant="secondary"
        disabled={demo || busy || !original.resumePath}
        onClick={async () => {
          setBusy(true);
          setError("");
          try {
            await downloadResume(original);
          } catch {
            setError(
              "Unable to download the résumé. Check access and Storage CORS configuration.",
            );
          } finally {
            setBusy(false);
          }
        }}
      >
        Download private résumé
      </Button>
      {demo && (
        <p
          className={cx(
            "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
            "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
            "[&.u-features-admin-admin-help]:m-0",
          )}
        >
          Sample files are never uploaded.
        </p>
      )}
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
              "u-features-admin-admin-grid [&.u-features-admin-admin-grid]:grid",
              "[&.u-features-admin-admin-grid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
              "[&.u-features-admin-admin-grid]:gap-5 max-[550px]:[&.u-features-admin-admin-grid]:[grid-template-columns:1fr]",
              "mt-[24px]",
            )}
          >
            <div
              className={cx(
                "u-features-admin-admin-field [&.u-features-admin-admin-field]:grid",
                "[&.u-features-admin-admin-field]:[align-content:start] [&.u-features-admin-admin-field]:gap-2",
                "[&.u-features-admin-admin-field]:min-w-0 [&.u-features-admin-admin-field_label]:[font-size:0.875rem]",
                "[&.u-features-admin-admin-field_label]:font-semibold",
              )}
            >
              <label htmlFor="application-status">Application status</label>
              <select
                id="application-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as typeof status)}
              >
                {jobStatuses.map((s) => (
                  <option key={s} value={s}>
                    {statusLabels[s]}
                  </option>
                ))}
              </select>
            </div>
            <AdminField
              label="Assigned advisor (private)"
              maxLength={100}
              value={review.assignedTo}
              onChange={(assignedTo) => setReview({ ...review, assignedTo })}
            />
            <AdminField
              label="Internal notes (private)"
              multiline
              maxLength={5000}
              value={review.notes}
              onChange={(notes) => setReview({ ...review, notes })}
              help="Only administrators can access these notes."
            />
          </div>
          <div
            className={cx(
              "u-features-admin-admin-actions [&.u-features-admin-admin-actions]:flex [&.u-features-admin-admin-actions]:gap-3",
              "[&.u-features-admin-admin-actions]:items-center [&.u-features-admin-admin-actions]:flex-wrap",
              "mt-[24px]",
            )}
          >
            <Button onClick={save}>{busy ? "Saving…" : "Save review"}</Button>
            <button
              className={cx(
                "u-features-admin-admin-danger [&.u-features-admin-admin-danger]:[background:transparent]",
                "[&.u-features-admin-admin-danger]:[color:#913d35] [&.u-features-admin-admin-danger]:[border:1px_solid_#dbbdb7]",
                "[&.u-features-admin-admin-danger]:[border-radius:8px] [&.u-features-admin-admin-danger]:[min-height:44px]",
                "[&.u-features-admin-admin-danger]:[padding:9px_14px] [&.u-features-admin-admin-danger]:[font-size:0.9375rem]",
              )}
              onClick={remove}
            >
              Delete application
            </button>
          </div>
        </fieldset>
      ) : (
        !error && <p role="status">Loading review…</p>
      )}
    </section>
  );
}
