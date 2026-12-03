"use client";

import { cx } from "@/lib/class-names";
import { Button, ButtonLink } from "@/components/ui/Button";
export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className={cx("container", "py-[150px]")}>
      <h1>We couldn’t load this opportunity</h1>
      <p>Please try again in a moment.</p>
      <Button onClick={reset}>Try again</Button>{" "}
      <ButtonLink href="/jobs" variant="secondary">
        Browse jobs
      </ButtonLink>
    </main>
  );
}
