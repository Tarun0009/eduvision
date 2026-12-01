"use client";

import { useSearchParams } from "next/navigation";
import PathwayPage from "@/components/PathwayPage";
import type { PathwayKind } from "@/lib/pathway-data";

export default function PathwayPageFromQuery({ kind }: { kind: PathwayKind }) {
  const searchParams = useSearchParams();
  const country = searchParams.get("country") ?? undefined;
  const interest = searchParams.get("interest") ?? undefined;

  return (
    <PathwayPage
      key={`${kind}-${country ?? ""}-${interest ?? ""}`}
      kind={kind}
      initialCountry={country}
      initialInterest={interest}
    />
  );
}
