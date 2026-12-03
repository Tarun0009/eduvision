import "server-only";
import { cache } from "react";
import { validateBlog } from "@/features/blog/validation";
import {
  validSlug,
  type PublicPost,
  type BlogPage,
} from "@/features/blog/types";
import {
  decodeFirestoreFields,
  firestoreCollectionEndpoint,
  type FirestoreDocument,
} from "@/lib/cms/firestore-rest";

const endpoint = () => firestoreCollectionEndpoint("blogPosts");

function publicPost(document: FirestoreDocument): PublicPost | null {
  const record = decodeFirestoreFields(document.fields ?? {});
  if (validateBlog(record.content, true).length) return null;
  const content = record.content as PublicPost["content"];
  if (document.name.split("/").pop() !== content.slug) return null;
  return {
    content,
    revision: Number(record.revision) || 1,
    updatedAt:
      typeof record.updatedAt === "string"
        ? record.updatedAt
        : (document.updateTime ?? content.publishedAt),
  };
}
export async function listPublicPosts(
  cursor = "",
  pageSize = 12,
): Promise<BlogPage> {
  const base = endpoint();
  if (!base) return { posts: [], cursor: null };
  const params = new URLSearchParams({
    pageSize: String(Math.min(pageSize, 100)),
    orderBy: "content.publishedAt desc, __name__ desc",
  });
  if (cursor) params.set("pageToken", cursor);
  const response = await fetch(base + "?" + params, {
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("The blog is temporarily unavailable.");
  const data = (await response.json()) as {
    documents?: FirestoreDocument[];
    nextPageToken?: string;
  };
  return {
    posts: (data.documents ?? [])
      .map(publicPost)
      .filter((p): p is PublicPost => p !== null),
    cursor: data.nextPageToken ?? null,
  };
}
export const getPublicPost = cache(
  async (slug: string): Promise<PublicPost | null> => {
    if (!validSlug(slug)) return null;
    const base = endpoint();
    if (!base) return null;
    const response = await fetch(base + "/" + encodeURIComponent(slug), {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (response.status === 404) return null;
    if (!response.ok)
      throw new Error("The article is temporarily unavailable.");
    return publicPost(await response.json());
  },
);
