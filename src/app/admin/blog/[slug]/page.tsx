import BlogEditor from "@/features/blog/admin/BlogEditor";
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BlogEditor key={slug} slug={slug} />;
}
