import { cx } from "@/lib/class-names";
export default function PageNavigation({
  items,
}: {
  items: {
    href: string;
    label: string;
  }[];
}) {
  return (
    <div
      className={cx(
        "u-components-sections-public-sections-pageNavigation",
        "[&.u-components-sections-public-sections-pageNavigation]:[border-bottom:1px_solid_#dce5e9]",
        "[&.u-components-sections-public-sections-pageNavigation_nav]:flex",
        "[&.u-components-sections-public-sections-pageNavigation_nav]:flex-wrap",
        "[&.u-components-sections-public-sections-pageNavigation_nav]:[gap:4px_36px]",
        "[&.u-components-sections-public-sections-pageNavigation_a]:inline-flex",
        "[&.u-components-sections-public-sections-pageNavigation_a]:items-center",
        "[&.u-components-sections-public-sections-pageNavigation_a]:[min-height:60px]",
        "[&.u-components-sections-public-sections-pageNavigation_a]:py-3",
        "[&.u-components-sections-public-sections-pageNavigation_a]:[font-size:.9375rem]",
        "[&.u-components-sections-public-sections-pageNavigation_a]:font-semibold",
        "[&.u-components-sections-public-sections-pageNavigation_a:hover]:[color:#08676b]",
        "[&.u-components-sections-public-sections-pageNavigation_a:hover]:underline",
        "[&.u-components-sections-public-sections-pageNavigation_a:hover]:[text-underline-offset:6px]",
        "max-[600px]:[&.u-components-sections-public-sections-pageNavigation_nav]:[gap:0_24px]",
        "max-[600px]:[&.u-components-sections-public-sections-pageNavigation_a]:[min-height:50px]",
        "max-[600px]:[&.u-components-sections-public-sections-pageNavigation_a]:[font-size:.875rem]",
      )}
    >
      <nav
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        )}
        aria-label="On this page"
      >
        {items.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
