"use client";

import { cx } from "@/lib/class-names";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import AdminField from "@/features/admin/components/AdminField";
import { useUnsavedChanges } from "@/features/admin/hooks/useUnsavedChanges";
import { statuses, type AdminLead, type FollowUp } from "./types";
import styles from "@/features/admin/admin.styles";
export default function EnquiryDetails({
  lead,
  busy,
  onSave,
  onClose,
  onDelete,
}: {
  lead: AdminLead;
  busy: boolean;
  onSave: (changes: FollowUp) => Promise<void>;
  onClose: () => void;
  onDelete: () => Promise<void>;
}) {
  const initial = {
    status: lead.status,
    assignedTo: lead.assignedTo,
    followUpDate: lead.followUpDate,
    notes: lead.notes,
  };
  const [draft, setDraft] = useState(initial),
    [saved, setSaved] = useState(initial),
    [error, setError] = useState(""),
    [notice, setNotice] = useState("");
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);
  useUnsavedChanges(dirty);
  const change = (key: keyof FollowUp, value: string) =>
    setDraft((d) => ({ ...d, [key]: value }));
  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await onSave(draft);
      setSaved(draft);
      setNotice("Follow-up saved.");
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Unable to save. Please try again.",
      );
    }
  }
  return (
    <section className={cx(styles.card)}>
      <div className={cx(styles.recordHeader)}>
        <h2>{lead.name}</h2>
        <Button
          variant="secondary"
          onClick={() => {
            if (!dirty || window.confirm("Discard unsaved follow-up changes?"))
              onClose();
          }}
        >
          Close
        </Button>
      </div>
      <p>
        <a href={"mailto:" + lead.email}>{lead.email}</a> ·{" "}
        <a href={"tel:" + lead.phone.replace(/[^+\d]/g, "")}>{lead.phone}</a>
      </p>
      <p className={cx(styles.help)}>
        Reference: {lead.id} · Source: {lead.sourcePath || "Website"} · Email
        alert: {lead.notificationStatus || "Not recorded"}
      </p>
      <dl className={cx(styles.grid, "my-[24px]")}>
        {[
          ["Service", lead.goal],
          ["Country", lead.country],
          ["Course or interest", lead.interest],
        ]
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label}>
              <dt className={cx(styles.help)}>{label}</dt>
              <dd className="m-0">{value}</dd>
            </div>
          ))}
      </dl>
      <h3>Visitor’s message</h3>
      <p className={cx(styles.message)}>
        {lead.message || "No message supplied."}
      </p>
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
      <form onSubmit={submit}>
        <div className={cx(styles.grid)}>
          <div className={cx(styles.field)}>
            <label htmlFor="enquiry-status">Status</label>
            <select
              id="enquiry-status"
              value={draft.status}
              onChange={(e) => change("status", e.target.value)}
            >
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <AdminField
            label="Assigned advisor"
            value={draft.assignedTo}
            onChange={(v) => change("assignedTo", v)}
            maxLength={100}
          />
          <AdminField
            label="Follow-up date (India)"
            type="date"
            value={draft.followUpDate}
            onChange={(v) => change("followUpDate", v)}
          />
          <div className={cx(styles.wide)}>
            <AdminField
              label="Internal notes"
              value={draft.notes}
              onChange={(v) => change("notes", v)}
              multiline
              maxLength={5000}
              help="Private to administrators. This does not send a message to the visitor."
            />
          </div>
        </div>
        <div className={cx(styles.actions, "mt-[24px]")}>
          <Button type="submit" disabled={busy || !dirty}>
            {busy ? "Saving…" : "Save follow-up"}
          </Button>
          <button
            type="button"
            className={cx(styles.danger)}
            disabled={busy}
            onClick={async () => {
              if (
                !window.confirm(
                  "Permanently delete this enquiry? This cannot be undone.",
                )
              )
                return;
              try {
                await onDelete();
              } catch {
                setError("Unable to delete. Please try again.");
              }
            }}
          >
            Delete enquiry
          </button>
        </div>
      </form>
    </section>
  );
}
