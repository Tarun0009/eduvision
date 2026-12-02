import { Suspense } from "react";
import CustomPage from "@/features/information/CustomPage";

export default function Page() { return <Suspense fallback={<p className="container section" role="status">Loading page…</p>}><CustomPage /></Suspense>; }
