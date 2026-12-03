"use client";

import { cx } from "@/lib/class-names";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { firebaseConfigured } from "@/lib/firebase";
import { useAdminAuth } from "./auth/useAdminAuth";
import { adminPreviewEnabled } from "./auth/config";
import AdminGate from "./auth/AdminGate";
import styles from "./admin.styles";
const Context = createContext<{
  demo: boolean;
  dirty: boolean;
  setDirty: (dirty: boolean) => void;
  confirmLeave: () => boolean;
}>({ demo: false, dirty: false, setDirty: () => {}, confirmLeave: () => true });
export const useAdmin = () => useContext(Context);
const navigation = [
  ["Overview", "/admin"],
  ["Enquiries", "/admin/enquiries"],
  ["Jobs abroad", "/admin/jobs"],
  ["Job applications", "/admin/applications"],
  ["Blog posts", "/admin/blog"],
  ["Website settings", "/admin/settings"],
];
export default function AdminProvider({ children }: { children: ReactNode }) {
  const access = useAdminAuth(),
    pathname = usePathname();
  const [demo, setDemo] = useState(false),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState("");
  const confirmLeave = () =>
    !dirty || window.confirm("Leave without saving your changes?");
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  if (
    !(firebaseConfigured
      ? access.allowed && !access.loading
      : adminPreviewEnabled && demo)
  )
    return <AdminGate access={access} onPreview={() => setDemo(true)} />;
  return (
    <Context.Provider value={{ demo, dirty, setDirty, confirmLeave }}>
      <div className={cx(styles.workspace)}>
        <aside className={cx(styles.sidebar)}>
          <div className={cx(styles.wordmark)}>
            EDUVISION<small>Website management</small>
          </div>
          <nav className={cx(styles.nav)} aria-label="Admin navigation">
            {navigation.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={
                  (
                    href === "/admin"
                      ? pathname === href
                      : pathname.startsWith(href)
                  )
                    ? "page"
                    : undefined
                }
                onClick={(e) => {
                  if (pathname !== href && !confirmLeave()) e.preventDefault();
                }}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className={cx(styles.sidebarBottom)}>
            <Link href="/" target="_blank" rel="noopener noreferrer">
              View website
            </Link>
            <span>Content and customer enquiries</span>
          </div>
        </aside>
        <div className={cx(styles.main)}>
          <header className={cx(styles.topbar)}>
            <p>{demo ? "Preview workspace" : access.user?.email}</p>
            <Button
              variant="secondary"
              onClick={async () => {
                if (!confirmLeave()) return;
                try {
                  if (demo) setDemo(false);
                  else await access.logout();
                  setDirty(false);
                } catch {
                  setError("Unable to sign out. Please try again.");
                }
              }}
            >
              {demo ? "Exit preview" : "Sign out"}
            </Button>
          </header>
          <main className={cx(styles.body)} id="admin-main">
            {demo && (
              <p className={cx(styles.notice)}>
                Preview mode. Practice changes stay in this tab; the public
                website is unchanged.
              </p>
            )}
            {error && (
              <p className={cx(styles.error)} role="alert">
                {error}
              </p>
            )}
            {children}
          </main>
        </div>
      </div>
    </Context.Provider>
  );
}
