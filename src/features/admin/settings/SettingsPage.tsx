"use client";
import { cx } from "@/lib/class-names";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  defaultContent,
  validateContent,
  withContentDefaults,
  type SiteContent,
} from "@/lib/site-content";
import { loadManaged, saveManaged } from "@/lib/cms/repository";
import { versionsOf, type ManagedPair } from "@/lib/cms/types";
import { useAdmin } from "../AdminProvider";
import { useUnsavedChanges } from "../hooks/useUnsavedChanges";
import AdminHeading from "../components/AdminHeading";
import ContactSettings from "./ContactSettings";
import { TeamSettings, TestimonialSettings } from "./ProfileSettings";
export default function SettingsPage() {
  const { demo, setDirty } = useAdmin(),
    [content, setContent] = useState<SiteContent | null>(null),
    [baseline, setBaseline] = useState(""),
    [pair, setPair] = useState<ManagedPair<SiteContent>>({
      draft: null,
      published: null,
    }),
    [tab, setTab] = useState("Contact & social"),
    [busy, setBusy] = useState(false),
    [uploading, setUploading] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState("");
  useUnsavedChanges(
    uploading || (Boolean(content) && JSON.stringify(content) !== baseline),
  );
  useEffect(() => {
    let active = true;
    loadManaged<SiteContent>("settings", "business", demo)
      .then((loaded) => {
        const raw =
          loaded.draft?.content ??
          loaded.published?.content ??
          structuredClone(defaultContent);
        const errors = validateContent(raw);
        if (errors.length)
          throw new Error(
            "Stored settings need a developer review before editing: " +
              errors.join(" "),
          );
        const next = withContentDefaults(raw);
        if (active) {
          setPair(loaded);
          setContent(next);
          setBaseline(JSON.stringify(next));
        }
      })
      .catch((e) => {
        if (active) setError(e.message);
      });
    return () => {
      active = false;
    };
  }, [demo]);
  async function save(publish: boolean) {
    if (!content) return;
    const errors = validateContent(content);
    if (errors.length) {
      setError(errors.join(" "));
      return;
    }
    if (
      publish &&
      !window.confirm(
        demo
          ? "Publish these settings in preview?"
          : "Publish these business details on the website?",
      )
    )
      return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const result = await saveManaged(
        "settings",
        "business",
        content,
        versionsOf(pair),
        publish,
        demo,
      );
      setPair(result);
      setBaseline(JSON.stringify(content));
      setDirty(false);
      setNotice(
        publish
          ? "Business information published."
          : "Draft saved. Published business information is unchanged.",
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save settings.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <AdminHeading
        title="Website settings"
        description="Manage contact details, team profiles and approved testimonials."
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
      {!content ? (
        !error && <p role="status">Loading business information…</p>
      ) : (
        <fieldset
          className={cx(
            "u-features-admin-admin-editorFieldset [&.u-features-admin-admin-editorFieldset]:[border:0]",
            "[&.u-features-admin-admin-editorFieldset]:p-0 [&.u-features-admin-admin-editorFieldset]:m-0",
            "[&.u-features-admin-admin-editorFieldset]:min-w-0",
          )}
          disabled={busy || uploading}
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
            role="group"
            aria-label="Settings sections"
          >
            {["Contact & social", "Team", "Testimonials"].map((label) => (
              <Button
                key={label}
                variant={tab === label ? "primary" : "secondary"}
                aria-pressed={tab === label}
                onClick={() => setTab(label)}
              >
                {label}
              </Button>
            ))}
          </div>
          {tab === "Contact & social" ? (
            <ContactSettings
              content={content}
              onChange={setContent}
              onBusy={setUploading}
            />
          ) : tab === "Team" ? (
            <TeamSettings
              content={content}
              onChange={setContent}
              onBusy={setUploading}
            />
          ) : (
            <TestimonialSettings
              content={content}
              onChange={setContent}
              onBusy={setUploading}
            />
          )}
          <div
            className={cx(
              "u-features-admin-admin-stickyActions [&.u-features-admin-admin-stickyActions]:sticky",
              "[&.u-features-admin-admin-stickyActions]:[bottom:0] [&.u-features-admin-admin-stickyActions]:[z-index:4]",
              "[&.u-features-admin-admin-stickyActions]:[padding:16px_0]",
              "[&.u-features-admin-admin-stickyActions]:[background:var(--paper)]",
              "[&.u-features-admin-admin-stickyActions]:[border-top:1px_solid_var(--admin-line)]",
            )}
          >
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
            <div
              className={cx(
                "u-features-admin-admin-actions [&.u-features-admin-admin-actions]:flex [&.u-features-admin-admin-actions]:gap-3",
                "[&.u-features-admin-admin-actions]:items-center [&.u-features-admin-admin-actions]:flex-wrap",
              )}
            >
              <Button
                variant="secondary"
                disabled={busy || uploading}
                onClick={() => save(false)}
              >
                Save draft
              </Button>
              <Button disabled={busy || uploading} onClick={() => save(true)}>
                {busy ? "Saving…" : "Publish settings"}
              </Button>
            </div>
          </div>
        </fieldset>
      )}
    </>
  );
}
