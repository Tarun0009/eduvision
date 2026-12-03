import { cx } from "@/lib/class-names";
import ServiceCard from "./ServiceCard";
import { homepage } from "@/content/homepage";
export default function ServicesSection() {
  return (
    <section
      className={cx(
        "u-features-home-brief-home-services [&.u-features-home-brief-home-services]:[background:var(--paper)]",
        "[&.u-features-home-brief-home-services_h2]:mb-0",
      )}
      id="pathways"
      aria-labelledby="services-title"
    >
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
          "u-features-home-brief-home-section [&.u-features-home-brief-home-section]:py-24",
          "[&.u-features-home-brief-home-section]:[scroll-margin-top:112px]",
          "max-[800px]:[&.u-features-home-brief-home-section]:py-18",
          "max-[600px]:[&.u-features-home-brief-home-section]:py-14",
        )}
      >
        <p
          className={cx(
            "u-features-home-brief-home-eyebrow [&.u-features-home-brief-home-eyebrow]:[color:#08676b]",
            "[&.u-features-home-brief-home-eyebrow]:[font-size:.875rem] [&.u-features-home-brief-home-eyebrow]:font-semibold",
            "[&.u-features-home-brief-home-eyebrow]:[margin-bottom:18px]",
            "max-[600px]:[&.u-features-home-brief-home-eyebrow]:[font-size:.8125rem]",
            "max-[600px]:[&.u-features-home-brief-home-eyebrow]:mb-4",
          )}
        >
          Our Core Services
        </p>
        <h2 id="services-title">Explore Our Services</h2>
        <div
          className={cx(
            "u-features-home-brief-home-serviceGrid [&.u-features-home-brief-home-serviceGrid]:grid",
            "[&.u-features-home-brief-home-serviceGrid]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
            "[&.u-features-home-brief-home-serviceGrid]:gap-6 [&.u-features-home-brief-home-serviceGrid]:mt-10",
            "max-[800px]:[&.u-features-home-brief-home-serviceGrid]:[grid-template-columns:minmax(0,_1fr)]",
            "max-[800px]:[&.u-features-home-brief-home-serviceGrid]:gap-6",
            "max-[800px]:[&.u-features-home-brief-home-serviceGrid]:mt-8",
          )}
        >
          {homepage.services.map((service) => (
            <ServiceCard key={service.href} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
