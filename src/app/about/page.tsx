import type { Metadata } from "next";
import AboutPage from "@/components/AboutPage";

export const metadata: Metadata = { title: "About EduVision | Education & Career Guidance", description: "Learn about EduVision’s approach to education, international career guidance, and business support. Meet the team and get in touch." };
export default function Page() { return <AboutPage />; }
