export const BLOG_CATEGORIES = [
  "Study Abroad",
  "International Admissions",
  "MBBS",
  "Domestic Admissions",
  "Work Abroad",
  "Career Guidance",
  "Digital Marketing",
  "Google Ads",
  "Social Media",
] as const;
export type BlogBlock = {
  id: string;
  type: "paragraph" | "heading" | "list" | "quote";
  text: string;
};
export type BlogContent = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string;
  blocks: BlogBlock[];
};
export type PublicPost = {
  content: BlogContent;
  updatedAt: string;
  revision: number;
};
export type BlogPage = {
  posts: PublicPost[];
  cursor: string | null;
  unavailable?: boolean;
};
export function emptyPost(): BlogContent {
  return {
    slug: "",
    title: "",
    excerpt: "",
    category: "Study Abroad",
    author: "Eduvision Editorial Team",
    coverImage: "",
    coverAlt: "",
    seoTitle: "",
    seoDescription: "",
    publishedAt: "",
    blocks: [{ id: "introduction", type: "paragraph", text: "" }],
  };
}
export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100)
    .replace(/-+$/, "");
}
export function validSlug(value: string) {
  return (
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) &&
    value.length >= 3 &&
    value.length <= 100 &&
    !["new", "preview", "admin", "api"].includes(value)
  );
}
export function readingMinutes(post: BlogContent) {
  return Math.max(
    1,
    Math.ceil(
      post.blocks
        .map((b) => b.text)
        .join(" ")
        .trim()
        .split(/\s+/).length / 200,
    ),
  );
}
