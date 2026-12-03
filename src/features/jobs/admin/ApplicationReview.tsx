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
import styles from "@/features/admin/admin.styles";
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
    <section className={cx(styles.card)} aria-labelledby="application-heading">
      <div className={cx(styles.recordHeader)}>
        <div>
          <h2 id="application-heading">{original.name}</h2>
          <p className={cx(styles.help)}>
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
      <div className={cx(styles.grid)}>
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
            <span className={cx(styles.help)}>{label}</span>
            <p className="[overflow-wrap:anywhere]">{value}</p>
          </div>
        ))}
      </div>
      <h3>Relevant skills</h3>
      <p className={cx(styles.message)}>{original.skills}</p>
      {original.message && (
        <>
          <h3>Applicant’s message</h3>
          <p className={cx(styles.message)}>{original.message}</p>
        </>
      )}
      <p className={cx(styles.help)}>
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
        <p className={cx(styles.help)}>Sample files are never uploaded.</p>
      )}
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
          <div className={cx(styles.grid, "mt-[24px]")}>
            <div className={cx(styles.field)}>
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
          <div className={cx(styles.actions, "mt-[24px]")}>
            <Button onClick={save}>{busy ? "Saving…" : "Save review"}</Button>
            <button className={cx(styles.danger)} onClick={remove}>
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
