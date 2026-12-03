import { cx } from "@/lib/class-names";
import type { Metadata } from "next";
import { Suspense } from "react";
import AdminProvider from "@/features/admin/AdminProvider";
export const metadata: Metadata = {
  title: "Admin | EduVision",
  robots: { index: false, follow: false },
};
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <main
          className={cx(
            "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
            "py-[100px]",
          )}
        >
          <p role="status">Loading workspace…</p>
        </main>
      }
    >
      <AdminProvider>{children}</AdminProvider>
    </Suspense>
  );
}
