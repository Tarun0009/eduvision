"use client";
import { cx } from "@/lib/class-names";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import AdminField from "@/features/admin/components/AdminField";
import { useUnsavedChanges } from "@/features/admin/hooks/useUnsavedChanges";
import { statuses, type AdminLead, type FollowUp } from "./types";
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
      <p
        className={cx(
          "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
          "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
          "[&.u-features-admin-admin-help]:m-0",
        )}
      >
        Reference: {lead.id} · Source: {lead.sourcePath || "Website"} · Email
        alert: {lead.notificationStatus || "Not recorded"}
      </p>
      <dl
        className={cx(
          "u-features-admin-admin-grid [&.u-features-admin-admin-grid]:grid",
          "[&.u-features-admin-admin-grid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
          "[&.u-features-admin-admin-grid]:gap-5 max-[550px]:[&.u-features-admin-admin-grid]:[grid-template-columns:1fr]",
          "my-[24px]",
        )}
      >
        {[
          ["Service", lead.goal],
          ["Country", lead.country],
          ["Course or interest", lead.interest],
        ]
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label}>
              <dt
                className={cx(
                  "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
                  "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
                  "[&.u-features-admin-admin-help]:m-0",
                )}
              >
                {label}
              </dt>
              <dd className="m-0">{value}</dd>
            </div>
          ))}
      </dl>
      <h3>Visitor’s message</h3>
      <p
        className={cx(
          "u-features-admin-admin-message [&.u-features-admin-admin-message]:whitespace-pre-wrap",
          "[&.u-features-admin-admin-message]:[background:var(--paper)]",
          "[&.u-features-admin-admin-message]:[border-radius:12px] [&.u-features-admin-admin-message]:p-5",
        )}
      >
        {lead.message || "No message supplied."}
      </p>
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
      <form onSubmit={submit}>
        <div
          className={cx(
            "u-features-admin-admin-grid [&.u-features-admin-admin-grid]:grid",
            "[&.u-features-admin-admin-grid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
            "[&.u-features-admin-admin-grid]:gap-5 max-[550px]:[&.u-features-admin-admin-grid]:[grid-template-columns:1fr]",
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
          <div
            className={cx(
              "u-features-admin-admin-wide [&.u-features-admin-admin-wide]:[grid-column:1_/_-1]",
            )}
          >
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
        <div
          className={cx(
            "u-features-admin-admin-actions [&.u-features-admin-admin-actions]:flex [&.u-features-admin-admin-actions]:gap-3",
            "[&.u-features-admin-admin-actions]:items-center [&.u-features-admin-admin-actions]:flex-wrap",
            "mt-[24px]",
          )}
        >
          <Button type="submit" disabled={busy || !dirty}>
            {busy ? "Saving…" : "Save follow-up"}
          </Button>
          <button
            type="button"
            className={cx(
              "u-features-admin-admin-danger [&.u-features-admin-admin-danger]:[background:transparent]",
              "[&.u-features-admin-admin-danger]:[color:#913d35] [&.u-features-admin-admin-danger]:[border:1px_solid_#dbbdb7]",
              "[&.u-features-admin-admin-danger]:[border-radius:8px] [&.u-features-admin-admin-danger]:[min-height:44px]",
              "[&.u-features-admin-admin-danger]:[padding:9px_14px] [&.u-features-admin-admin-danger]:[font-size:0.9375rem]",
            )}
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
