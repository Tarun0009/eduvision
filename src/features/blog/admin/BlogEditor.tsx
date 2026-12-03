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
import styles from "@/features/admin/admin.styles";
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
        <p role="alert" className={cx(styles.error)}>
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className={cx(styles.success)}>
          {notice}
        </p>
      )}
      {!ready ? (
        !error && <p role="status">Loading editor…</p>
      ) : (
        <fieldset
          className={cx(styles.editorFieldset)}
          disabled={busy || uploading}
        >
          <div className={cx(styles.stickyActions)}>
            <span className={cx(styles.badge)}>
              {pair.published ? "Published" : "Draft"}
              {dirty ? " · Unsaved changes" : ""}
            </span>
            <div className={cx(styles.actions)}>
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
            <div className={cx(styles.card)}>
              <ArticleView post={post} preview />
            </div>
          ) : (
            <div className={cx(styles.editorGrid)}>
              <div>
                <section className={cx(styles.card)}>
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
                  <div className={cx(styles.grid)}>
                    <div className={cx(styles.field)}>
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
                <section className={cx(styles.card)}>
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
                <section className={cx(styles.card)}>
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
                  <section className={cx(styles.card)}>
                    <h2>Publication</h2>
                    <p className={cx(styles.help)}>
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
