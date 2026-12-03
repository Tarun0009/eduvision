import { cx } from "@/lib/class-names";
import { useId } from "react";
import SiteImage from "@/components/media/SiteImage";
import { ButtonLink } from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import type { Destination, PathwayKind } from "@/lib/pathway-data";
import { destinationImages } from "@/lib/destination-images";
import styles from "../pathways.styles";

type DestinationExplorerProps = {
  kind: PathwayKind;
  countries: Destination[];
  selected: Destination;
  interest: string;
  onCountryChange: (country: string) => void;
  onInterestChange: (interest: string) => void;
};

export default function DestinationExplorer({
  kind,
  countries,
  selected,
  interest,
  onCountryChange,
  onInterestChange,
}: DestinationExplorerProps) {
  const id = useId();
  const photograph = destinationImages[selected.country];

  return (
    <div className={cx(styles.explorer)}>
      <aside className={cx(styles.countryRail)}>
        <div className={cx(styles.countryButtons)}>
          <h3>Choose a destination</h3>
          <div role="group" aria-label="Destinations">
            {countries.map((country) => (
              <button
                key={country.country}
                type="button"
                aria-pressed={selected.country === country.country}
                aria-controls={`${id}-panel`}
                onClick={() => onCountryChange(country.country)}
              >
                <span>{country.country}</span>
                <span aria-hidden="true">{country.code}</span>
              </button>
            ))}
          </div>
        </div>
        <div className={cx(styles.countrySelect)}>
          <FormField id={`${id}-country`} label="Choose a destination">
            <select
              id={`${id}-country`}
              value={selected.country}
              onChange={(event) => onCountryChange(event.target.value)}
            >
              {countries.map((country) => (
                <option key={country.country}>{country.country}</option>
              ))}
            </select>
          </FormField>
        </div>
      </aside>
      <article
        id={`${id}-panel`}
        className={cx(styles.detail)}
        data-country-panel
      >
        <p className={cx("visually-hidden")} role="status">
          Showing {kind === "study" ? "study options" : "career guidance"} for{" "}
          {selected.country}.
        </p>
        <div className={cx(styles.countryIntroduction)}>
          <div>
            <p className={cx(styles.eyebrow)}>
              {kind === "study" ? "Study abroad" : "Work abroad"}
            </p>
            <h3>{selected.country}</h3>
            <p className={cx(styles.tagline)}>{selected.tagline}</p>
          </div>
          {photograph && (
            <div className={cx(styles.countryImage)}>
              <SiteImage
                src={photograph.src}
                alt={photograph.alt}
                fill
                sizes="(max-width: 600px) 90vw, 260px"
              />
            </div>
          )}
        </div>
        <p className={cx(styles.description)}>{selected.description}</p>
        <div className={cx(styles.detailColumns)}>
          <div>
            <h4>What we can explore together</h4>
            <ul>
              {selected.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>
              {kind === "study"
                ? "Choose a subject that interests you"
                : "Choose your area of work"}
            </h4>
            <div
              className={cx(styles.interests)}
              role="group"
              aria-label={
                kind === "study" ? "Study interests" : "Career interests"
              }
            >
              {selected.interests.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={interest === item}
                  onClick={() => onInterestChange(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
        {selected.examples.length > 0 && (
          <div className={cx(styles.examples)}>
            <h4>
              {kind === "study"
                ? "Institutions to research"
                : "Roles to research"}
            </h4>
            <p>{selected.examples.join(" · ")}</p>
            <small>
              {kind === "study"
                ? "Examples to inform your research; no partnership or affiliation is implied."
                : "Illustrative roles, not live vacancies."}
            </small>
          </div>
        )}
        <div className={cx(styles.detailAction)}>
          <ButtonLink href="#book">Discuss my options</ButtonLink>
          <p>Your selection helps us understand your enquiry.</p>
        </div>
      </article>
    </div>
  );
}
