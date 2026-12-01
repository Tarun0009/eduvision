import type { Metadata } from "next";
import PrivacyPage from "@/components/PrivacyPage";

export const metadata: Metadata = { title: "Privacy Notice | EduVision", description: "How EduVision uses the information you share when making a service enquiry." };
export default function Page() { return <PrivacyPage />; }
