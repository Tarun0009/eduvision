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
      <div
        className={cx(
          "u-features-admin-admin-workspace [&.u-features-admin-admin-workspace]:[--admin-line:#dce5e1]",
          "[&.u-features-admin-admin-workspace]:[min-height:100vh]",
          "[&.u-features-admin-admin-workspace]:[background:var(--paper)]",
          "[&.u-features-admin-admin-workspace]:[color:#153746] [&.u-features-admin-admin-workspace]:grid",
          "[&.u-features-admin-admin-workspace]:[grid-template-columns:232px_minmax(0,_1fr)]",
          "[&.u-features-admin-admin-workspace]:[font-size:1rem] [&.u-features-admin-admin-workspace_input]:w-full",
          "[&.u-features-admin-admin-workspace_input]:min-w-0",
          "[&.u-features-admin-admin-workspace_input]:[border:1px_solid_#bfcfc9]",
          "[&.u-features-admin-admin-workspace_input]:[border-radius:8px]",
          "[&.u-features-admin-admin-workspace_input]:[background:#fff]",
          "[&.u-features-admin-admin-workspace_input]:[padding:11px_12px]",
          "[&.u-features-admin-admin-workspace_input]:[min-height:46px]",
          "[&.u-features-admin-admin-workspace_input]:[color:#153746]",
          "[&.u-features-admin-admin-workspace_input]:[font-size:1rem]",
          "[&.u-features-admin-admin-workspace_textarea]:w-full [&.u-features-admin-admin-workspace_textarea]:min-w-0",
          "[&.u-features-admin-admin-workspace_textarea]:[border:1px_solid_#bfcfc9]",
          "[&.u-features-admin-admin-workspace_textarea]:[border-radius:8px]",
          "[&.u-features-admin-admin-workspace_textarea]:[background:#fff]",
          "[&.u-features-admin-admin-workspace_textarea]:[padding:11px_12px]",
          "[&.u-features-admin-admin-workspace_textarea]:[min-height:90px]",
          "[&.u-features-admin-admin-workspace_textarea]:[color:#153746]",
          "[&.u-features-admin-admin-workspace_textarea]:[font-size:1rem]",
          "[&.u-features-admin-admin-workspace_select]:w-full [&.u-features-admin-admin-workspace_select]:min-w-0",
          "[&.u-features-admin-admin-workspace_select]:[border:1px_solid_#bfcfc9]",
          "[&.u-features-admin-admin-workspace_select]:[border-radius:8px]",
          "[&.u-features-admin-admin-workspace_select]:[background:#fff]",
          "[&.u-features-admin-admin-workspace_select]:[padding:11px_12px]",
          "[&.u-features-admin-admin-workspace_select]:[min-height:46px]",
          "[&.u-features-admin-admin-workspace_select]:[color:#153746]",
          "[&.u-features-admin-admin-workspace_select]:[font-size:1rem]",
          "[&.u-features-admin-admin-workspace_textarea]:resize-y",
          "[&.u-features-admin-admin-workspace_input[type='checkbox']]:[width:18px]",
          "[&.u-features-admin-admin-workspace_input[type='checkbox']]:[height:18px]",
          "[&.u-features-admin-admin-workspace_input[type='checkbox']]:[min-height:0]",
          "[&.u-features-admin-admin-workspace_input:focus-visible]:[outline:2px_solid_#08676b]",
          "[&.u-features-admin-admin-workspace_input:focus-visible]:[outline-offset:2px]",
          "[&.u-features-admin-admin-workspace_textarea:focus-visible]:[outline:2px_solid_#08676b]",
          "[&.u-features-admin-admin-workspace_textarea:focus-visible]:[outline-offset:2px]",
          "[&.u-features-admin-admin-workspace_select:focus-visible]:[outline:2px_solid_#08676b]",
          "[&.u-features-admin-admin-workspace_select:focus-visible]:[outline-offset:2px]",
          "max-[800px]:[&.u-features-admin-admin-workspace]:block",
        )}
      >
        <aside
          className={cx(
            "u-features-admin-admin-sidebar [&.u-features-admin-admin-sidebar]:sticky",
            "[&.u-features-admin-admin-sidebar]:[top:0] [&.u-features-admin-admin-sidebar]:[height:100vh]",
            "[&.u-features-admin-admin-sidebar]:[background:#102e42] [&.u-features-admin-admin-sidebar]:[color:#e3eeed]",
            "[&.u-features-admin-admin-sidebar]:[padding:28px_20px] [&.u-features-admin-admin-sidebar]:flex",
            "[&.u-features-admin-admin-sidebar]:flex-col [&.u-features-admin-admin-sidebar]:gap-7",
            "max-[800px]:[&.u-features-admin-admin-sidebar]:static",
            "max-[800px]:[&.u-features-admin-admin-sidebar]:[height:auto]",
            "max-[800px]:[&.u-features-admin-admin-sidebar]:[padding:18px_20px]",
            "max-[800px]:[&.u-features-admin-admin-sidebar]:[gap:18px]",
          )}
        >
          <div
            className={cx(
              "u-features-admin-admin-wordmark [&.u-features-admin-admin-wordmark]:[font-size:1.25rem]",
              "[&.u-features-admin-admin-wordmark]:font-bold [&.u-features-admin-admin-wordmark]:[letter-spacing:-0.025em]",
              "[&.u-features-admin-admin-wordmark_small]:block [&.u-features-admin-admin-wordmark_small]:font-normal",
              "[&.u-features-admin-admin-wordmark_small]:[color:#aac5c8]",
              "[&.u-features-admin-admin-wordmark_small]:[font-size:0.875rem] [&.u-features-admin-admin-wordmark_small]:mt-1",
            )}
          >
            EDUVISION<small>Website management</small>
          </div>
          <nav
            className={cx(
              "u-features-admin-admin-nav [&.u-features-admin-admin-nav]:grid [&.u-features-admin-admin-nav]:[gap:6px]",
              "[&.u-features-admin-admin-nav_a]:[padding:12px_16px] [&.u-features-admin-admin-nav_a]:[border-radius:9px]",
              "[&.u-features-admin-admin-nav_a]:[font-size:0.9375rem]",
              "[&.u-features-admin-admin-nav_a[aria-current]]:[background:#fff]",
              "[&.u-features-admin-admin-nav_a[aria-current]]:[color:#143744]",
              "[&.u-features-admin-admin-nav_a[aria-current]]:font-semibold",
              "[&.u-features-admin-admin-nav_a:hover:not([aria-current])]:[background:#ffffff12]",
              "max-[800px]:[&.u-features-admin-admin-nav]:flex max-[800px]:[&.u-features-admin-admin-nav]:overflow-x-auto",
              "max-[800px]:[&.u-features-admin-admin-nav]:gap-1 max-[800px]:[&.u-features-admin-admin-nav_a]:whitespace-nowrap",
              "max-[800px]:[&.u-features-admin-admin-nav_a]:[padding:10px_12px]",
              "max-[550px]:[&.u-features-admin-admin-nav]:grid",
              "max-[550px]:[&.u-features-admin-admin-nav]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
              "max-[550px]:[&.u-features-admin-admin-nav]:overflow-visible",
              "max-[550px]:[&.u-features-admin-admin-nav]:[gap:6px]",
              "max-[550px]:[&.u-features-admin-admin-nav_a]:[white-space:normal]",
              "max-[550px]:[&.u-features-admin-admin-nav_a]:[font-size:0.875rem]",
            )}
            aria-label="Admin navigation"
          >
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
          <div
            className={cx(
              "u-features-admin-admin-sidebarBottom [&.u-features-admin-admin-sidebarBottom]:mt-auto",
              "[&.u-features-admin-admin-sidebarBottom]:grid [&.u-features-admin-admin-sidebarBottom]:[gap:14px]",
              "[&.u-features-admin-admin-sidebarBottom]:[font-size:0.875rem]",
              "max-[800px]:[&.u-features-admin-admin-sidebarBottom]:hidden",
            )}
          >
            <Link href="/" target="_blank" rel="noopener noreferrer">
              View website
            </Link>
            <span>Content and customer enquiries</span>
          </div>
        </aside>
        <div
          className={cx(
            "u-features-admin-admin-main [&.u-features-admin-admin-main]:min-w-0",
          )}
        >
          <header
            className={cx(
              "u-features-admin-admin-topbar [&.u-features-admin-admin-topbar]:flex",
              "[&.u-features-admin-admin-topbar]:items-center [&.u-features-admin-admin-topbar]:justify-between",
              "[&.u-features-admin-admin-topbar]:gap-5 [&.u-features-admin-admin-topbar]:[min-height:80px]",
              "[&.u-features-admin-admin-topbar]:[padding:18px_40px] [&.u-features-admin-admin-topbar]:[background:#fff]",
              "[&.u-features-admin-admin-topbar]:[border-bottom:1px_solid_var(--admin-line)]",
              "[&.u-features-admin-admin-topbar_p]:m-0 [&.u-features-admin-admin-topbar_p]:[font-size:0.875rem]",
              "max-[1100px]:[&.u-features-admin-admin-topbar]:px-6",
              "max-[800px]:[&.u-features-admin-admin-topbar]:[min-height:64px]",
              "max-[550px]:[&.u-features-admin-admin-topbar]:gap-3 max-[550px]:[&.u-features-admin-admin-topbar]:px-5",
              "max-[550px]:[&.u-features-admin-admin-topbar_p]:[overflow-wrap:anywhere]",
            )}
          >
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
          <main
            className="mx-auto w-[min(1240px,100%)] px-10 pt-9 pb-16 max-[1100px]:px-6 max-[800px]:px-5 max-[800px]:pt-7 max-[800px]:pb-11"
            id="admin-main"
          >
            {demo && (
              <p
                className={cx(
                  "u-features-admin-admin-notice [&.u-features-admin-admin-notice]:[padding:14px_18px]",
                  "[&.u-features-admin-admin-notice]:[border-radius:10px] [&.u-features-admin-admin-notice]:[margin-bottom:22px]",
                  "[&.u-features-admin-admin-notice]:[font-size:0.9375rem] [&.u-features-admin-admin-notice]:[line-height:1.65]",
                  "[&.u-features-admin-admin-notice]:[background:var(--paper)] [&.u-features-admin-admin-notice]:[color:#335e53]",
                  "[&.u-features-admin-admin-notice]:[border:1px_solid_#d4e3da]",
                )}
              >
                Preview mode. Practice changes stay in this tab; the public
                website is unchanged.
              </p>
            )}
            {error && (
              <p
                className={cx(
                  "u-features-admin-admin-error [&.u-features-admin-admin-error]:[padding:14px_18px]",
                  "[&.u-features-admin-admin-error]:[border-radius:10px] [&.u-features-admin-admin-error]:[margin-bottom:22px]",
                  "[&.u-features-admin-admin-error]:[font-size:0.9375rem] [&.u-features-admin-admin-error]:[line-height:1.65]",
                  "[&.u-features-admin-admin-error]:[background:#fff0ed] [&.u-features-admin-admin-error]:[color:#8b3027]",
                  "[&.u-features-admin-admin-error]:[border:1px_solid_#e8c4bd]",
                )}
                role="alert"
              >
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
