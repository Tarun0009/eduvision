import { cx } from "@/lib/class-names";
import { useState } from "react";
import Link from "next/link";
import SiteImage from "@/components/media/SiteImage";
import { useSiteContent } from "@/components/providers/ContentProvider";
import SectionHeading from "@/components/ui/SectionHeading";
import { destinationImages } from "@/lib/destination-images";
import styles from "../home.styles";

export default function DestinationsSection() {
  const content = useSiteContent();
  const { home } = content;
  const [kind, setKind] = useState<"study" | "work">("study");
  if (!home.destinationsVisible) return null;
  return (
    <section
      className={cx(styles.section)}
      aria-labelledby="destinations-title"
    >
      <div className={cx("container")}>
        <SectionHeading
          id="destinations-title"
          eyebrow="Explore your options"
          title={home.destinationsTitle}
          description={home.destinationsDescription}
        />
        <div className={cx(styles.destinationToolbar)}>
          <div
            className={cx(styles.destinationSwitch)}
            role="group"
            aria-label="Destination pathway"
          >
            {(["study", "work"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={kind === option}
                aria-controls="destination-options"
                onClick={() => setKind(option)}
              >
                {content[option].label}
              </button>
            ))}
          </div>
          <p role="status">
            {kind === "study"
              ? "Compare courses, costs and the place you’ll call home."
              : "Explore career paths and prepare your next move."}
          </p>
        </div>
        <div className={cx(styles.destinationGrid)} id="destination-options">
          {content[kind].countries.map((country) => {
            const photograph = destinationImages[country.country];
            return (
              <Link
                className={cx(styles.destinationCard)}
                key={country.country}
                href={`/${kind}-abroad?country=${encodeURIComponent(country.country)}`}
              >
                {photograph && (
                  <div className={cx(styles.destinationImage)}>
                    <SiteImage
                      src={photograph.src}
                      alt={photograph.alt}
                      fill
                      sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 380px"
                    />
                  </div>
                )}
                <div className={cx(styles.destinationBody)}>
                  <h3>{country.country}</h3>
                  <p>{country.interests.slice(0, 3).join(" · ")}</p>
                  <span className={cx(styles.cardLink)}>
                    Explore{" "}
                    {kind === "study" ? "study options" : "career support"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        <div className={cx(styles.destinationHelp)}>
          <p>Still deciding where to start?</p>
          <Link href="#book">Talk through your options with us</Link>
        </div>
      </div>
    </section>
  );
}
