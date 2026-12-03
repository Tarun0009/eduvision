"use client";

import { cx } from "@/lib/class-names";
import { Button, ButtonLink } from "@/components/ui/Button";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className={cx("container", "py-[150px]")}>
      <h1>Unable to load this article</h1>
      <p>Please try again in a moment.</p>
      <Button onClick={reset}>Try again</Button>{" "}
      <ButtonLink href="/blog" variant="secondary">
        Back to blog
      </ButtonLink>
    </main>
  );
}
