"use client";
import { cx } from "@/lib/class-names";
import { Button, ButtonLink } from "@/components/ui/Button";
export default function Error({ reset }: { reset: () => void }) {
  return (
    <main
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "py-[150px]",
      )}
    >
      <h1>We couldn’t load this opportunity</h1>
      <p>Please try again in a moment.</p>
      <Button onClick={reset}>Try again</Button>{" "}
      <ButtonLink href="/jobs" variant="secondary">
        Browse jobs
      </ButtonLink>
    </main>
  );
}
