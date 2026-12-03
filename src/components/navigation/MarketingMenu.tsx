"use client";

import { cx } from "@/lib/class-names";
import Link from "next/link";
import { useSiteContent } from "@/components/providers/ContentProvider";
import SiteIcon, { type IconName } from "@/components/icons/SiteIcon";
import ServiceNavigationMenu, {
  type ServiceNavigationProps,
} from "@/components/navigation/ServiceNavigationMenu";

const icons: IconName[] = [
  "search",
  "people",
  "target",
  "message",
  "screen",
  "chart",
];

export default function MarketingMenu(props: ServiceNavigationProps) {
  const { marketing } = useSiteContent();
  return (
    <ServiceNavigationMenu
      {...props}
      variant="marketing"
      icon="chart"
      title="Make your next move count."
      description="From being discovered to winning enquiries, find the right support for your business."
      overviewHref="/digital-marketing"
      overviewLabel="Explore all services"
      contactLabel="Talk about your goals"
    >
      <ul className={cx("marketing-service-menu")}>
        {marketing.support.map((service, index) => (
          <li key={index}>
            <Link
              href={`/digital-marketing?service=${encodeURIComponent(service.title)}#marketing-service-${index + 1}`}
              prefetch={false}
              onClick={props.onNavigate}
            >
              <span className={cx("marketing-menu-icon")}>
                <SiteIcon name={icons[index % icons.length]} />
              </span>
              <span>
                <strong>{service.title}</strong>
                <span>{service.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </ServiceNavigationMenu>
  );
}
