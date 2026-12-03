"use client";
import { cx } from "@/lib/class-names";
import { useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import BrandLogo from "@/components/layout/BrandLogo";
import { firebaseConfigured } from "@/lib/firebase";
import type { useAdminAuth } from "./useAdminAuth";
import { adminPreviewEnabled } from "./config";
export default function AdminGate({
  access,
  onPreview,
}: {
  access: ReturnType<typeof useAdminAuth>;
  onPreview: () => void;
}) {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState("");
  const login = (event: FormEvent) => {
    event.preventDefault();
    void access.login(email, password);
  };
  return (
    <main
      className={cx(
        "u-features-admin-admin-gate [&.u-features-admin-admin-gate_input]:w-full",
        "[&.u-features-admin-admin-gate_input]:min-w-0 [&.u-features-admin-admin-gate_input]:[border:1px_solid_#bfcfc9]",
        "[&.u-features-admin-admin-gate_input]:[border-radius:8px]",
        "[&.u-features-admin-admin-gate_input]:[background:#fff]",
        "[&.u-features-admin-admin-gate_input]:[padding:11px_12px]",
        "[&.u-features-admin-admin-gate_input]:[min-height:46px] [&.u-features-admin-admin-gate_input]:[color:#153746]",
        "[&.u-features-admin-admin-gate_input]:[font-size:1rem] [&.u-features-admin-admin-gate]:[min-height:100vh]",
        "[&.u-features-admin-admin-gate]:[background:var(--paper)] [&.u-features-admin-admin-gate]:[padding:70px_20px]",
        "[&.u-features-admin-admin-gate_>_section]:[max-width:520px]",
        "[&.u-features-admin-admin-gate_>_section]:[margin:0_auto]",
        "[&.u-features-admin-admin-gate_>_section]:[background:#fff] [&.u-features-admin-admin-gate_>_section]:p-9",
        "[&.u-features-admin-admin-gate_>_section]:[border:1px_solid_#dce5e1]",
        "[&.u-features-admin-admin-gate_>_section]:[border-radius:20px]",
        "[&.u-features-admin-admin-gate_h1]:[font-size:2rem] [&.u-features-admin-admin-gate_h1]:mt-6",
        "[&.u-features-admin-admin-gate_form]:grid [&.u-features-admin-admin-gate_form]:[gap:18px]",
        "max-[550px]:[&.u-features-admin-admin-gate_>_section]:[padding:26px]",
      )}
    >
      <section>
        <BrandLogo />
        {!firebaseConfigured ? (
          adminPreviewEnabled ? (
            <>
              <h1>Your admin workspace</h1>
              <p>
                Connect Firebase to enable secure sign-in, enquiries and
                publishing.
              </p>
              <p
                className={cx(
                  "u-features-admin-admin-notice [&.u-features-admin-admin-notice]:[padding:14px_18px]",
                  "[&.u-features-admin-admin-notice]:[border-radius:10px] [&.u-features-admin-admin-notice]:[margin-bottom:22px]",
                  "[&.u-features-admin-admin-notice]:[font-size:0.9375rem] [&.u-features-admin-admin-notice]:[line-height:1.65]",
                  "[&.u-features-admin-admin-notice]:[background:var(--paper)] [&.u-features-admin-admin-notice]:[color:#335e53]",
                  "[&.u-features-admin-admin-notice]:[border:1px_solid_#d4e3da]",
                )}
              >
                Preview mode stores practice changes in this browser tab only.
                It cannot publish to the website or send messages.
              </p>
              <Button onClick={onPreview}>Preview admin panel</Button>
              <p
                className={cx(
                  "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
                  "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
                  "[&.u-features-admin-admin-help]:m-0",
                )}
              >
                Setup instructions are in docs/admin-setup.md.
              </p>
            </>
          ) : (
            <>
              <h1>Admin sign-in unavailable</h1>
              <p>Please contact the website administrator for access.</p>
              <ButtonLink href="/">Return to website</ButtonLink>
            </>
          )
        ) : access.loading ? (
          <p role="status">Checking administrator access…</p>
        ) : access.user && !access.user.isAnonymous ? (
          <>
            <h1>Access restricted</h1>
            <p
              role="alert"
              className={cx(
                "u-features-admin-admin-error [&.u-features-admin-admin-error]:[padding:14px_18px]",
                "[&.u-features-admin-admin-error]:[border-radius:10px] [&.u-features-admin-admin-error]:[margin-bottom:22px]",
                "[&.u-features-admin-admin-error]:[font-size:0.9375rem] [&.u-features-admin-admin-error]:[line-height:1.65]",
                "[&.u-features-admin-admin-error]:[background:#fff0ed] [&.u-features-admin-admin-error]:[color:#8b3027]",
                "[&.u-features-admin-admin-error]:[border:1px_solid_#e8c4bd]",
              )}
            >
              {access.error}
            </p>
            <Button onClick={() => void access.logout()}>Sign out</Button>
          </>
        ) : (
          <>
            <h1>Welcome back</h1>
            <p>
              Sign in to manage enquiries, articles and business information.
            </p>
            <form onSubmit={login}>
              <div
                className={cx(
                  "u-features-admin-admin-field [&.u-features-admin-admin-field]:grid",
                  "[&.u-features-admin-admin-field]:[align-content:start] [&.u-features-admin-admin-field]:gap-2",
                  "[&.u-features-admin-admin-field]:min-w-0 [&.u-features-admin-admin-field_label]:[font-size:0.875rem]",
                  "[&.u-features-admin-admin-field_label]:font-semibold",
                )}
              >
                <label htmlFor="admin-email">Email address</label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div
                className={cx(
                  "u-features-admin-admin-field [&.u-features-admin-admin-field]:grid",
                  "[&.u-features-admin-admin-field]:[align-content:start] [&.u-features-admin-admin-field]:gap-2",
                  "[&.u-features-admin-admin-field]:min-w-0 [&.u-features-admin-admin-field_label]:[font-size:0.875rem]",
                  "[&.u-features-admin-admin-field_label]:font-semibold",
                )}
              >
                <label htmlFor="admin-password">Password</label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {access.error && (
                <p
                  role="alert"
                  className={cx(
                    "u-features-admin-admin-error [&.u-features-admin-admin-error]:[padding:14px_18px]",
                    "[&.u-features-admin-admin-error]:[border-radius:10px] [&.u-features-admin-admin-error]:[margin-bottom:22px]",
                    "[&.u-features-admin-admin-error]:[font-size:0.9375rem] [&.u-features-admin-admin-error]:[line-height:1.65]",
                    "[&.u-features-admin-admin-error]:[background:#fff0ed] [&.u-features-admin-admin-error]:[color:#8b3027]",
                    "[&.u-features-admin-admin-error]:[border:1px_solid_#e8c4bd]",
                  )}
                >
                  {access.error}
                </p>
              )}
              {access.notice && (
                <p
                  role="status"
                  className={cx(
                    "u-features-admin-admin-success [&.u-features-admin-admin-success]:[padding:14px_18px]",
                    "[&.u-features-admin-admin-success]:[border-radius:10px] [&.u-features-admin-admin-success]:[margin-bottom:22px]",
                    "[&.u-features-admin-admin-success]:[font-size:0.9375rem] [&.u-features-admin-admin-success]:[line-height:1.65]",
                    "[&.u-features-admin-admin-success]:[background:#e9f4ee] [&.u-features-admin-admin-success]:[color:#235c3e]",
                    "[&.u-features-admin-admin-success]:[border:1px_solid_#bbd7c7]",
                  )}
                >
                  {access.notice}
                </p>
              )}
              <Button type="submit" disabled={access.busy}>
                {access.busy ? "Please wait…" : "Sign in"}
              </Button>
              <button
                className={cx(
                  "u-features-admin-admin-linkButton [&.u-features-admin-admin-linkButton]:[border:0]",
                  "[&.u-features-admin-admin-linkButton]:[background:none] [&.u-features-admin-admin-linkButton]:[color:#08676b]",
                  "[&.u-features-admin-admin-linkButton]:underline",
                  "[&.u-features-admin-admin-linkButton]:[text-underline-offset:4px]",
                  "[&.u-features-admin-admin-linkButton]:[min-height:44px] [&.u-features-admin-admin-linkButton]:[padding:8px_0]",
                )}
                type="button"
                disabled={access.busy}
                onClick={() => void access.reset(email)}
              >
                Forgot password?
              </button>
            </form>
          </>
        )}
      </section>
    </main>
  );
}
