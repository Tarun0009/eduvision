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
import styles from "../admin.styles";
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
        <p role="alert" className={cx(styles.error)}>
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className={cx(styles.success)}>
          {notice}
        </p>
      )}
      {!content ? (
        !error && <p role="status">Loading business information…</p>
      ) : (
        <fieldset
          className={cx(styles.editorFieldset)}
          disabled={busy || uploading}
        >
          <div
            className={cx(styles.toolbar)}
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
          <div className={cx(styles.stickyActions)}>
            <p className={cx(styles.help)}>
              Draft revision {pair.draft?.revision ?? 0}. Published revision{" "}
              {pair.published?.revision ?? 0}.
            </p>
            <div className={cx(styles.actions)}>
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
