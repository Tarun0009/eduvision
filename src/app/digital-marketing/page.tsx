import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";

export const metadata: Metadata = { title: "Digital Marketing Services | EduVision", description: "Discuss marketing strategy, content, and campaign support for your business, with a clear scope and practical next steps." };
export default function Page() { return <ServicePage kind="marketing" />; }
