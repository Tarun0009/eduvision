"use client";

import { cx } from "@/lib/class-names";
import { useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import BrandLogo from "@/components/layout/BrandLogo";
import { firebaseConfigured } from "@/lib/firebase";
import type { useAdminAuth } from "./useAdminAuth";
import { adminPreviewEnabled } from "./config";
import styles from "../admin.styles";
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
    <main className={cx(styles.gate)}>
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
              <p className={cx(styles.notice)}>
                Preview mode stores practice changes in this browser tab only.
                It cannot publish to the website or send messages.
              </p>
              <Button onClick={onPreview}>Preview admin panel</Button>
              <p className={cx(styles.help)}>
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
            <p role="alert" className={cx(styles.error)}>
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
              <div className={cx(styles.field)}>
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
              <div className={cx(styles.field)}>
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
                <p role="alert" className={cx(styles.error)}>
                  {access.error}
                </p>
              )}
              {access.notice && (
                <p role="status" className={cx(styles.success)}>
                  {access.notice}
                </p>
              )}
              <Button type="submit" disabled={access.busy}>
                {access.busy ? "Please wait…" : "Sign in"}
              </Button>
              <button
                className={cx(styles.linkButton)}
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
