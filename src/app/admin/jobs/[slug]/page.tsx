import JobEditor from "@/features/jobs/admin/JobEditor";
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return <JobEditor key={(await params).slug} slug={(await params).slug} />;
}
