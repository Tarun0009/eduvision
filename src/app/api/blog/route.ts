import { listPublicPosts } from "@/features/blog/api/public-blog";
export async function GET(request: Request) {
  const cursor = new URL(request.url).searchParams.get("cursor") ?? "";
  if (cursor.length > 4000)
    return Response.json({ error: "Invalid cursor" }, { status: 400 });
  try {
    return Response.json(await listPublicPosts(cursor), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return Response.json(
      { error: "Articles are temporarily unavailable." },
      { status: 503 },
    );
  }
}
