import { cx } from "@/lib/class-names";
export default function Loading() {
  return (
    <main
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "py-[160px]",
      )}
    >
      <p role="status">Loading articles…</p>
    </main>
  );
}
