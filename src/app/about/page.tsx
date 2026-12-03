import type { Metadata } from "next";
import AboutPage from "@/features/legacy/about/AboutPage";

export const metadata: Metadata = {
  title: "About EduVision | Education, Careers & Digital Marketing",
  description: "Get to know EduVision’s approach to study guidance, international careers and digital marketing. Explore our services and contact our Delhi office.",
  alternates: { canonical: "/about" },
};
export default function Page() { return <AboutPage />; }
