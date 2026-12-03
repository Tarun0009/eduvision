import { cx } from "@/lib/class-names";
import { Suspense } from "react";
import CustomPage from "@/features/website/CustomPage";
export default function Page() {
  return (
    <Suspense
      fallback={
        <p
          className={cx(
            "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)] ui-section",
            "py-20 max-[800px]:py-14",
          )}
          role="status"
        >
          Loading page…
        </p>
      }
    >
      <CustomPage />
    </Suspense>
  );
}
