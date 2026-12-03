import { cx } from "@/lib/class-names";
import type { ReactNode } from "react";
import SiteHeader from "./header/SiteHeader";
import SiteFooter from "./footer/SiteFooter";
import styles from "./PublicPage.styles";

export default function PublicPage({ children }: { children: ReactNode }) {
  return (
    <div className={cx(styles.page)}>
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </div>
  );
}
