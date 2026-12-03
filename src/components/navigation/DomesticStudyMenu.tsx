"use client";

import { cx } from "@/lib/class-names";
import Link from "next/link";
import { useSiteContent } from "@/components/providers/ContentProvider";
import ServiceNavigationMenu, {
  type ServiceNavigationProps,
} from "@/components/navigation/ServiceNavigationMenu";

export default function DomesticStudyMenu(props: ServiceNavigationProps) {
  const { india } = useSiteContent();
  return (
    <ServiceNavigationMenu
      {...props}
      variant="domestic"
      icon="graduate"
      title="Find your path in India."
      description="Explore courses, compare your options, and plan your next step with personal guidance."
      overviewHref="/domestic-study"
      overviewLabel="Explore Domestic Study"
      contactLabel="Talk to an advisor"
    >
      <div className={cx("domestic-course-grid")}>
        {india.focusAreas.map((area, index) => (
          <div className={cx("domestic-course-group")} key={index}>
            <h3>
              <Link
                href={`/domestic-study?area=${encodeURIComponent(area.title)}#find-your-fit`}
                prefetch={false}
                onClick={props.onNavigate}
              >
                {area.title}
              </Link>
            </h3>
            <ul>
              {area.courses.map((course) => (
                <li key={course}>
                  <Link
                    href={`/domestic-study?area=${encodeURIComponent(area.title)}&course=${encodeURIComponent(course)}#find-your-fit`}
                    prefetch={false}
                    onClick={props.onNavigate}
                  >
                    {course}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </ServiceNavigationMenu>
  );
}
