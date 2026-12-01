import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = { title: "Study in India | EduVision", description: "Compare courses and colleges in India with guidance on shortlisting, application preparation, and your next step." };
export default function Page() { return <ServicePage kind="india" />; }
