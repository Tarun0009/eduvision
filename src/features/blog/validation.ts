import { BLOG_CATEGORIES, validSlug, type BlogContent } from "./types";
export function validMediaUrl(value: string) {
  if (!value) return true;
  if (
    /^\/(images|brand)\/[a-zA-Z0-9/_.-]+$/.test(value) &&
    !value.includes("..")
  )
    return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}
export function validateBlog(value: unknown, publish = false): string[] {
  const errors: string[] = [];
  if (!value || typeof value !== "object" || Array.isArray(value))
    return ["Invalid article record."];
  const p = value as Record<string, unknown>;
  const fields: Record<string, number> = {
    slug: 100,
    title: 160,
    excerpt: 500,
    category: 80,
    author: 100,
    coverImage: 2000,
    coverAlt: 200,
    seoTitle: 70,
    seoDescription: 170,
    publishedAt: 40,
  };
  if (
    Object.keys(p).some(
      (key) => !Object.hasOwn(fields, key) && key !== "blocks",
    )
  )
    errors.push("The article contains unsupported fields.");
  for (const [key, max] of Object.entries(fields))
    if (typeof p[key] !== "string" || (p[key] as string).length > max)
      errors.push("Check " + key + " (maximum " + max + " characters).");
  if (errors.length) return errors;
  const post = value as BlogContent;
  if (!validSlug(post.slug))
    errors.push(
      "Use a unique URL with 3–100 lowercase letters, numbers and single hyphens.",
    );
  if (post.title.trim().length < 3) errors.push("Add an article title.");
  if (
    !BLOG_CATEGORIES.includes(post.category as (typeof BLOG_CATEGORIES)[number])
  )
    errors.push("Choose an article category.");
  if (!validMediaUrl(post.coverImage))
    errors.push("Use an HTTPS image URL or a local image path.");
  if (post.coverImage && !post.coverAlt.trim())
    errors.push("Describe the cover image for accessibility.");
  if (
    post.publishedAt &&
    (!Number.isFinite(Date.parse(post.publishedAt)) ||
      !/^\d{4}-\d{2}-\d{2}T/.test(post.publishedAt))
  )
    errors.push("Invalid publication date.");
  if (!Array.isArray(post.blocks) || post.blocks.length > 60)
    return [...errors, "Use no more than 60 article blocks."];
  const ids = new Set<string>();
  for (const block of post.blocks) {
    if (
      !block ||
      typeof block !== "object" ||
      Object.keys(block).some((key) => !["id", "type", "text"].includes(key)) ||
      typeof block.id !== "string" ||
      !/^[a-zA-Z0-9-]{1,80}$/.test(block.id) ||
      ids.has(block.id) ||
      !["paragraph", "heading", "list", "quote"].includes(block.type) ||
      typeof block.text !== "string" ||
      block.text.length > 6000
    ) {
      errors.push("An article block is invalid or exceeds 6,000 characters.");
      break;
    }
    ids.add(block.id);
  }
  if (JSON.stringify(post).length > 250000)
    errors.push(
      "This article is too large. Keep the body under 250,000 characters.",
    );
  if (errors.length) return errors;
  if (publish) {
    if (!post.excerpt.trim())
      errors.push("Add a short summary before publishing.");
    if (!post.author.trim()) errors.push("Add an author name.");
    if (!post.publishedAt) errors.push("A publication date is required.");
    if (!post.blocks.length || post.blocks.some((b) => !b.text?.trim()))
      errors.push("Complete or remove empty article blocks.");
    if (!post.blocks.some((b) => b.type === "paragraph" && b.text?.trim()))
      errors.push("Add at least one paragraph before publishing.");
  }
  return errors;
}
