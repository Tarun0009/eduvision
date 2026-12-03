"use client";

import { cx } from "@/lib/class-names";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { useSiteContent } from "@/components/providers/ContentProvider";
const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;
export default function SitePreloader() {
  const pathname = usePathname();
  const { brand } = useSiteContent();
  const hydrated = useSyncExternalStore(
    subscribe,
    clientSnapshot,
    serverSnapshot,
  );
  const [phase, setPhase] = useState<"loading" | "leaving" | "done">("loading");
  useEffect(() => {
    const started = performance.now();
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let readyTimer: ReturnType<typeof setTimeout>;
    let removeTimer: ReturnType<typeof setTimeout>;
    let closing = false;
    const finish = () => {
      if (closing) return;
      closing = true;
      readyTimer = setTimeout(
        () => {
          setPhase(reducedMotion ? "done" : "leaving");
          if (!reducedMotion)
            removeTimer = setTimeout(() => setPhase("done"), 600);
        },
        reducedMotion ? 0 : Math.max(0, 900 - (performance.now() - started)),
      );
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    // A slow resource must never hold up the website.
    const deadline = setTimeout(finish, 1800);
    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(readyTimer);
      clearTimeout(removeTimer);
      clearTimeout(deadline);
    };
  }, []);
  // Without JavaScript, the page stays usable without a covering overlay.
  if (!hydrated || phase === "done" || pathname.startsWith("/admin"))
    return null;
  return (
    <div
      data-phase={phase}
      className={cx(
        "group fixed inset-0 z-[9999] grid translate-y-0 place-items-center overflow-hidden bg-[#0c2342] text-[#f5f8ff]",
        "transition-transform duration-600 ease-[cubic-bezier(.76,0,.24,1)] data-[phase=leaving]:-translate-y-full",
        "motion-reduce:hidden",
      )}
      aria-hidden="true"
    >
      <div
        className={cx(
          "-mt-5 flex w-[min(440px,calc(100vw_-_64px))] flex-col transition-[opacity,transform] duration-600",
          "group-data-[phase=leaving]:-translate-y-6 group-data-[phase=leaving]:opacity-0",
        )}
      >
        <div className="overflow-hidden pt-2 pb-[18px]">
          <span
            className={cx(
              "flex translate-y-0 items-center justify-between gap-5 text-[clamp(2.25rem,6.5vw,4rem)] leading-[1.1] font-[650]",
              "tracking-[-.055em] uppercase opacity-100 transition-[transform,opacity] duration-750",
              "ease-[cubic-bezier(.16,1,.3,1)] starting:translate-y-[110%] starting:opacity-0",
            )}
          >
            {brand.name}
          </span>
        </div>
        <div className="h-px overflow-hidden bg-[#ffffff26]">
          <span
            className={cx(
              "block h-full w-full origin-left scale-x-100 bg-[#65c7ca] transition-transform duration-[1150ms]",
              "ease-[cubic-bezier(.22,1,.36,1)] starting:scale-x-0",
            )}
          />
        </div>
        <p className="m-0 mt-[22px] text-sm tracking-[.12em] text-[#b7c9df] opacity-100 transition-opacity delay-200 duration-650 starting:opacity-0">
          Education. Careers. Growth.
        </p>
      </div>
      <span
        className={cx(
          "absolute right-8 bottom-[max(36px,env(safe-area-inset-bottom))] left-8 text-center text-sm tracking-[.04em]",
          "text-[#93abc7] opacity-100 transition-opacity delay-300 duration-650 starting:opacity-0",
        )}
      >
        A wider world awaits.
      </span>
    </div>
  );
}
