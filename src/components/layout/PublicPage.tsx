import { cx } from "@/lib/class-names";
import type { ReactNode } from "react";
import SiteHeader from "./header/SiteHeader";
import SiteFooter from "./footer/SiteFooter";
export default function PublicPage({
  children,
  compactFooter = false,
}: {
  children: ReactNode;
  compactFooter?: boolean;
}) {
  return (
    <div
      className={cx(
        "u-components-layout-publicpage-page [&.u-components-layout-publicpage-page]:[overflow-wrap:anywhere]",
        "[&.u-components-layout-publicpage-page_.ui-contact-section::before]:hidden",
        "[&.u-components-layout-publicpage-page_.ui-eyebrow]:[font-size:.875rem]",
      )}
    >
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter compact={compactFooter} />
    </div>
  );
}
