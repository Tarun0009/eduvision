import { cx } from "@/lib/class-names";
export default function Loading() {
  return (
    <main className={cx("container", "py-[150px]")}>
      <p role="status">Loading opportunities…</p>
    </main>
  );
}
