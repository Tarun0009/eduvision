import { cx } from "@/lib/class-names";
import Link from "next/link";
import { safeHref } from "@/lib/site-content";
type FooterNavigationProps = {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
};
export default function FooterNavigation({
  title,
  links,
}: FooterNavigationProps) {
  return (
    <nav
      className={cx(
        "u-components-layout-sitefooter-navigation [&.u-components-layout-sitefooter-navigation_ul]:p-0",
        "[&.u-components-layout-sitefooter-navigation_ul]:m-0 [&.u-components-layout-sitefooter-navigation_ul]:list-none",
        "[&.u-components-layout-sitefooter-navigation_a]:inline-flex",
        "[&.u-components-layout-sitefooter-navigation_a]:items-center",
        "[&.u-components-layout-sitefooter-navigation_a]:[min-height:32px]",
        "[&.u-components-layout-sitefooter-navigation_a]:py-1",
        "[&.u-components-layout-sitefooter-navigation_a]:[color:var(--footer-text)]",
        "[&.u-components-layout-sitefooter-navigation_a]:[font-size:.875rem]",
        "[&.u-components-layout-sitefooter-navigation_a]:[line-height:1.5]",
        "[&.u-components-layout-sitefooter-navigation_a]:[transition:color_180ms]",
        "[@media(hover:_hover)]:[&.u-components-layout-sitefooter-navigation_a:hover]:[color:var(--footer-accent)]",
        "[@media(hover:_hover)]:[&.u-components-layout-sitefooter-navigation_a:hover]:underline",
        "max-[600px]:[&.u-components-layout-sitefooter-navigation:last-child]:[grid-column:1_/_-1]",
        "max-[600px]:[&.u-components-layout-sitefooter-navigation:last-child_ul]:grid",
        "max-[600px]:[&.u-components-layout-sitefooter-navigation:last-child_ul]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
        "max-[600px]:[&.u-components-layout-sitefooter-navigation:last-child_ul]:gap-x-5",
        "[@media(max-width:_900px),_(pointer:_coarse)]:[&.u-components-layout-sitefooter-navigation_a]:[min-height:40px]",
        "motion-reduce:[&.u-components-layout-sitefooter-navigation_a]:[transition:none]",
      )}
      aria-label={title}
    >
      <h2
        className={cx(
          "u-components-layout-sitefooter-columnTitle [&.u-components-layout-sitefooter-columnTitle]:[margin:0_0_8px]",
          "[&.u-components-layout-sitefooter-columnTitle]:[font-size:.9375rem]",
          "[&.u-components-layout-sitefooter-columnTitle]:[line-height:1.5]",
          "[&.u-components-layout-sitefooter-columnTitle]:[font-weight:650]",
          "[&.u-components-layout-sitefooter-columnTitle]:[letter-spacing:0]",
          "[&.u-components-layout-sitefooter-columnTitle]:[text-wrap:initial]",
          "max-[900px]:[&.u-components-layout-sitefooter-columnTitle]:mt-0",
        )}
      >
        {title}
      </h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={safeHref(link.href)}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
