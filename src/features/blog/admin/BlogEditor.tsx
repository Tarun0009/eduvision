"use client";
import { cx } from "@/lib/class-names";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useAdmin } from "@/features/admin/AdminProvider";
import { useUnsavedChanges } from "@/features/admin/hooks/useUnsavedChanges";
import AdminHeading from "@/features/admin/components/AdminHeading";
import AdminField from "@/features/admin/components/AdminField";
import ImageField from "@/features/admin/components/ImageField";
import { loadManaged, saveManaged, unpublishBlog } from "@/lib/cms/repository";
import { versionsOf, type ManagedPair } from "@/lib/cms/types";
import {
  BLOG_CATEGORIES,
  emptyPost,
  slugify,
  type BlogContent,
} from "../types";
import { validateBlog } from "../validation";
import ArticleView from "../components/ArticleView";
import BlockEditor from "./BlockEditor";
export default function BlogEditor({ slug }: { slug?: string }) {
  const { demo, setDirty, confirmLeave } = useAdmin(),
    router = useRouter();
  const [post, setPost] = useState(emptyPost),
    [baseline, setBaseline] = useState(""),
    [pair, setPair] = useState<ManagedPair<BlogContent>>({
      draft: null,
      published: null,
    }),
    [ready, setReady] = useState(false),
    [busy, setBusy] = useState(false),
    [uploading, setUploading] = useState(false),
    [preview, setPreview] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState(""),
    [customSlug, setCustomSlug] = useState(false);
  const dirty = ready && JSON.stringify(post) !== baseline;
  useUnsavedChanges(dirty || uploading);
  useEffect(() => {
    let active = true;
    setReady(false);
    setError("");
    (async () => {
      const loaded = slug
        ? await loadManaged<BlogContent>("blog", slug, demo)
        : { draft: null, published: null };
      const content =
        loaded.draft?.content ?? loaded.published?.content ?? emptyPost();
      if (slug && !loaded.draft && !loaded.published)
        throw new Error("This article could not be found.");
      if (slug && validateBlog(content).length)
        throw new Error(
          "The stored article is invalid. Ask your developer to review it before editing.",
        );
      if (active) {
        setPair(loaded);
        setPost(content);
        setBaseline(JSON.stringify(content));
        setReady(true);
      }
    })().catch((e) => {
      if (active) setError(e.message);
    });
    return () => {
      active = false;
    };
  }, [slug, demo]);
  const change = <K extends keyof BlogContent>(
    key: K,
    value: BlogContent[K],
  ) => {
    setPost((p) => ({ ...p, [key]: value }));
    setNotice("");
  };
  async function save(publish: boolean) {
    const next = {
      ...post,
      publishedAt: publish
        ? pair.published?.content.publishedAt || new Date().toISOString()
        : post.publishedAt,
    };
    const errors = validateBlog(next, publish);
    if (errors.length) {
      setError(errors.join(" "));
      return;
    }
    if (
      publish &&
      !window.confirm(
        `Publish “${next.title}”${demo ? " in preview" : " on the website"}?`,
      )
    )
      return;
    setBusy(true);
    setError("");
    try {
      const result = await saveManaged(
        "blog",
        next.slug,
        next,
        versionsOf(pair),
        publish,
        demo,
      );
      setPair(result);
      setPost(next);
      setBaseline(JSON.stringify(next));
      setDirty(false);
      setNotice(
        publish
          ? "Article published."
          : "Draft saved. The public article is unchanged.",
      );
      if (!slug) router.replace("/admin/blog/" + next.slug);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save the article.");
    } finally {
      setBusy(false);
    }
  }
  async function remove(all: boolean) {
    if (
      (all && !confirmLeave()) ||
      !window.confirm(
        all
          ? "Permanently delete this draft?"
          : "Remove this article from the public blog? Its draft will be kept.",
      )
    )
      return;
    setBusy(true);
    try {
      await unpublishBlog(post.slug, versionsOf(pair), demo, all);
      if (all) {
        setDirty(false);
        router.push("/admin/blog");
      } else {
        setPair((p) => ({ ...p, published: null }));
        setNotice("Article unpublished. The draft is still available.");
      }
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Unable to update the article.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <AdminHeading
        title={slug ? "Edit article" : "New article"}
        description="Save privately, preview your work, then publish when it is ready."
        actions={
          <ButtonLink
            href="/admin/blog"
            variant="secondary"
            onClick={(e) => {
              if (!confirmLeave()) e.preventDefault();
            }}
          >
            All articles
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
      {!ready ? (
        !error && <p role="status">Loading editor…</p>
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
              "u-features-admin-admin-stickyActions [&.u-features-admin-admin-stickyActions]:sticky",
              "[&.u-features-admin-admin-stickyActions]:[bottom:0] [&.u-features-admin-admin-stickyActions]:[z-index:4]",
              "[&.u-features-admin-admin-stickyActions]:[padding:16px_0]",
              "[&.u-features-admin-admin-stickyActions]:[background:var(--paper)]",
              "[&.u-features-admin-admin-stickyActions]:[border-top:1px_solid_var(--admin-line)]",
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
              {dirty ? " · Unsaved changes" : ""}
            </span>
            <div
              className={cx(
                "u-features-admin-admin-actions [&.u-features-admin-admin-actions]:flex [&.u-features-admin-admin-actions]:gap-3",
                "[&.u-features-admin-admin-actions]:items-center [&.u-features-admin-admin-actions]:flex-wrap",
              )}
            >
              <Button variant="secondary" onClick={() => setPreview(!preview)}>
                {preview ? "Return to editor" : "Preview article"}
              </Button>
              <Button
                variant="secondary"
                disabled={busy || uploading}
                onClick={() => save(false)}
              >
                Save draft
              </Button>
              <Button disabled={busy || uploading} onClick={() => save(true)}>
                {busy
                  ? "Saving…"
                  : pair.published
                    ? "Publish changes"
                    : "Publish article"}
              </Button>
            </div>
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
              <ArticleView post={post} preview />
            </div>
          ) : (
            <div
              className={cx(
                "u-features-admin-admin-editorGrid [&.u-features-admin-admin-editorGrid]:grid",
                "[&.u-features-admin-admin-editorGrid]:[grid-template-columns:minmax(0,_1.7fr)_minmax(270px,_0.85fr)]",
                "[&.u-features-admin-admin-editorGrid]:gap-6 [&.u-features-admin-admin-editorGrid]:items-start",
                "max-[1100px]:[&.u-features-admin-admin-editorGrid]:[grid-template-columns:1fr]",
              )}
            >
              <div>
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
                  <h2>Article details</h2>
                  <AdminField
                    label="Title"
                    value={post.title}
                    required
                    maxLength={160}
                    onChange={(title) =>
                      setPost((p) => ({
                        ...p,
                        title,
                        ...(!slug && !customSlug
                          ? { slug: slugify(title) }
                          : {}),
                      }))
                    }
                  />
                  <AdminField
                    label="Article URL"
                    value={post.slug}
                    maxLength={100}
                    disabled={Boolean(slug)}
                    help={
                      slug
                        ? "The URL stays fixed to protect existing links."
                        : "Use lowercase words separated by hyphens. The URL is fixed after the first save."
                    }
                    onChange={(value) => {
                      setCustomSlug(true);
                      change("slug", value);
                    }}
                  />
                  <AdminField
                    label="Summary"
                    value={post.excerpt}
                    onChange={(value) => change("excerpt", value)}
                    multiline
                    maxLength={500}
                  />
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
                      <label htmlFor="blog-category">Category</label>
                      <select
                        id="blog-category"
                        value={post.category}
                        onChange={(e) => change("category", e.target.value)}
                      >
                        {BLOG_CATEGORIES.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <AdminField
                      label="Author"
                      value={post.author}
                      maxLength={100}
                      onChange={(value) => change("author", value)}
                    />
                  </div>
                </section>
                <BlockEditor
                  blocks={post.blocks}
                  onChange={(value) => change("blocks", value)}
                />
              </div>
              <aside>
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
                  <h2>Cover image</h2>
                  <ImageField
                    value={post.coverImage}
                    onChange={(value) => change("coverImage", value)}
                    onBusy={setUploading}
                  />
                  <AdminField
                    label="Image description"
                    value={post.coverAlt}
                    onChange={(value) => change("coverAlt", value)}
                  />
                </section>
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
                  <h2>Search appearance</h2>
                  <AdminField
                    label="SEO title"
                    value={post.seoTitle}
                    onChange={(value) => change("seoTitle", value)}
                    maxLength={70}
                    help="Optional. Uses the article title when empty."
                  />
                  <AdminField
                    label="SEO description"
                    value={post.seoDescription}
                    onChange={(value) => change("seoDescription", value)}
                    maxLength={170}
                    multiline
                    help="Optional. Uses the summary when empty."
                  />
                </section>
                {slug && (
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
                    <h2>Publication</h2>
                    <p
                      className={cx(
                        "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
                        "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
                        "[&.u-features-admin-admin-help]:m-0",
                      )}
                    >
                      Draft revision {pair.draft?.revision ?? 0}.{" "}
                      {pair.published
                        ? `Published revision ${pair.published.revision}.`
                        : "This article is not publicly available."}
                    </p>
                    {pair.published ? (
                      <>
                        <Button
                          variant="secondary"
                          disabled={busy}
                          onClick={() => remove(false)}
                        >
                          Unpublish article
                        </Button>
                        {!demo && (
                          <p>
                            <a
                              href={"/blog/" + post.slug}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View published article
                            </a>
                          </p>
                        )}
                      </>
                    ) : (
                      <Button
                        variant="secondary"
                        disabled={busy}
                        onClick={() => remove(true)}
                      >
                        Delete draft
                      </Button>
                    )}
                  </section>
                )}
              </aside>
            </div>
          )}
        </fieldset>
      )}
    </>
  );
}
