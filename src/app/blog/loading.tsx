import { cx } from "@/lib/class-names";
export default function Loading() {
  return (
    <main className={cx("container", "py-[160px]")}>
      <p role="status">Loading articles…</p>
    </main>
  );
}
