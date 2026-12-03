import { cx } from "@/lib/class-names";
import { useId } from "react";
import SiteImage from "@/components/media/SiteImage";
import { ButtonLink } from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import type { Destination, PathwayKind } from "@/lib/pathway-data";
import { destinationImages } from "@/lib/destination-images";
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
    <div
      className={cx(
        "u-features-pathways-pathways-explorer [&.u-features-pathways-pathways-explorer]:grid",
        "[&.u-features-pathways-pathways-explorer]:[grid-template-columns:240px_minmax(0,_1fr)]",
        "[&.u-features-pathways-pathways-explorer]:gap-11",
        "max-[1050px]:[&.u-features-pathways-pathways-explorer]:[grid-template-columns:200px_minmax(0,_1fr)]",
        "max-[1050px]:[&.u-features-pathways-pathways-explorer]:gap-7",
        "max-[800px]:[&.u-features-pathways-pathways-explorer]:[grid-template-columns:1fr]",
        "max-[800px]:[&.u-features-pathways-pathways-explorer]:gap-7",
      )}
    >
      <aside
        className={cx(
          "u-features-pathways-pathways-countryRail [&.u-features-pathways-pathways-countryRail]:min-w-0",
        )}
      >
        <div
          className={cx(
            "u-features-pathways-pathways-countryButtons",
            "[&.u-features-pathways-pathways-countryButtons_h3]:[font-size:.9375rem]",
            "[&.u-features-pathways-pathways-countryButtons_h3]:[margin-bottom:18px]",
            "[&.u-features-pathways-pathways-countryButtons_>_div]:flex",
            "[&.u-features-pathways-pathways-countryButtons_>_div]:flex-col",
            "[&.u-features-pathways-pathways-countryButtons_>_div]:gap-1",
            "[&.u-features-pathways-pathways-countryButtons_button]:flex",
            "[&.u-features-pathways-pathways-countryButtons_button]:justify-between",
            "[&.u-features-pathways-pathways-countryButtons_button]:items-center",
            "[&.u-features-pathways-pathways-countryButtons_button]:gap-3",
            "[&.u-features-pathways-pathways-countryButtons_button]:w-full",
            "[&.u-features-pathways-pathways-countryButtons_button]:[min-height:58px]",
            "[&.u-features-pathways-pathways-countryButtons_button]:text-left",
            "[&.u-features-pathways-pathways-countryButtons_button]:[padding:14px_16px]",
            "[&.u-features-pathways-pathways-countryButtons_button]:[border:1px_solid_transparent]",
            "[&.u-features-pathways-pathways-countryButtons_button]:[background:transparent]",
            "[&.u-features-pathways-pathways-countryButtons_button]:[border-radius:6px]",
            "[&.u-features-pathways-pathways-countryButtons_button]:font-medium",
            "[&.u-features-pathways-pathways-countryButtons_button]:[transition:background-color_180ms,_color_180ms]",
            "[&.u-features-pathways-pathways-countryButtons_button_>_span:last-child]:[font-size:.875rem]",
            "[&.u-features-pathways-pathways-countryButtons_button_>_span:last-child]:[opacity:.7]",
            "[&.u-features-pathways-pathways-countryButtons_button[aria-pressed='true']]:[background:#123158]",
            "[&.u-features-pathways-pathways-countryButtons_button[aria-pressed='true']]:[color:white]",
            "[&.u-features-pathways-pathways-countryButtons_button[aria-pressed='false']:hover]:[background:var(--paper)]",
            "[&.u-features-pathways-pathways-countryButtons_button[aria-pressed='false']:hover]:[color:#08676b]",
            "max-[800px]:[&.u-features-pathways-pathways-countryButtons]:hidden",
            "motion-reduce:[&.u-features-pathways-pathways-countryButtons_button]:[transition:none]",
          )}
        >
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
        <div
          className={cx(
            "u-features-pathways-pathways-countrySelect [&.u-features-pathways-pathways-countrySelect]:hidden",
            "max-[800px]:[&.u-features-pathways-pathways-countrySelect]:block",
            "max-[800px]:[&.u-features-pathways-pathways-countrySelect]:[max-width:400px]",
          )}
        >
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
        className={cx(
          "u-features-pathways-pathways-detail [&.u-features-pathways-pathways-detail]:min-w-0",
          "[&.u-features-pathways-pathways-detail]:[border-left:1px_solid_#d6e1e4]",
          "[&.u-features-pathways-pathways-detail]:pl-11 [&.u-features-pathways-pathways-detail_h4]:[margin:0_0_16px]",
          "[&.u-features-pathways-pathways-detail_h4]:[font-size:1rem]",
          "[&.u-features-pathways-pathways-detail_h4]:font-semibold",
          "[&.u-features-pathways-pathways-detail_h4]:[line-height:1.5]",
          "max-[1050px]:[&.u-features-pathways-pathways-detail]:pl-7",
          "max-[800px]:[&.u-features-pathways-pathways-detail]:[border-left:0]",
          "max-[800px]:[&.u-features-pathways-pathways-detail]:pl-0",
        )}
        data-country-panel
      >
        <p
          className={cx(
            "ui-visually-hidden absolute [width:1px] [height:1px] p-0 [margin:-1px] overflow-hidden [clip-path:inset(50%)]",
            "whitespace-nowrap [border:0]",
          )}
          role="status"
        >
          Showing {kind === "study" ? "study options" : "career guidance"} for{" "}
          {selected.country}.
        </p>
        <div
          className={cx(
            "u-features-pathways-pathways-countryIntroduction [&.u-features-pathways-pathways-countryIntroduction]:grid",
            "[&.u-features-pathways-pathways-countryIntroduction]:[grid-template-columns:1fr_240px]",
            "[&.u-features-pathways-pathways-countryIntroduction]:items-center",
            "[&.u-features-pathways-pathways-countryIntroduction]:gap-7",
            "[&.u-features-pathways-pathways-countryIntroduction]:mb-7",
            "[&.u-features-pathways-pathways-countryIntroduction_>_div]:min-w-0",
            "[&.u-features-pathways-pathways-countryIntroduction_h3]:[font-size:clamp(1.75rem,_2.8vw,_2.5rem)]",
            "[&.u-features-pathways-pathways-countryIntroduction_h3]:[line-height:1.15]",
            "max-[1050px]:[&.u-features-pathways-pathways-countryIntroduction]:[grid-template-columns:1fr]",
            "max-[1050px]:[&.u-features-pathways-pathways-countryIntroduction]:gap-5",
            "max-[800px]:[&.u-features-pathways-pathways-countryIntroduction]:[grid-template-columns:1fr_240px]",
            "max-[600px]:[&.u-features-pathways-pathways-countryIntroduction]:[grid-template-columns:1fr]",
          )}
        >
          <div>
            <p
              className={cx(
                "u-features-pathways-pathways-eyebrow [&.u-features-pathways-pathways-eyebrow]:[font-size:.875rem]",
                "[&.u-features-pathways-pathways-eyebrow]:font-semibold [&.u-features-pathways-pathways-eyebrow]:[color:#08676b]",
                "[&.u-features-pathways-pathways-eyebrow]:[margin-bottom:14px]",
              )}
            >
              {kind === "study" ? "Study abroad" : "Work abroad"}
            </p>
            <h3>{selected.country}</h3>
            <p
              className={cx(
                "u-features-pathways-pathways-tagline [&.u-features-pathways-pathways-tagline]:m-0",
                "[&.u-features-pathways-pathways-tagline]:[font-size:1rem]",
                "[&.u-features-pathways-pathways-tagline]:[line-height:1.65]",
              )}
            >
              {selected.tagline}
            </p>
          </div>
          {photograph && (
            <div
              className={cx(
                "u-features-pathways-pathways-countryImage [&.u-features-pathways-pathways-countryImage]:relative",
                "[&.u-features-pathways-pathways-countryImage]:[height:165px]",
                "[&.u-features-pathways-pathways-countryImage]:[border-radius:7px]",
                "[&.u-features-pathways-pathways-countryImage]:overflow-hidden",
                "[&.u-features-pathways-pathways-countryImage_img]:object-cover",
                "max-[1050px]:[&.u-features-pathways-pathways-countryImage]:[height:220px]",
                "max-[800px]:[&.u-features-pathways-pathways-countryImage]:[height:165px]",
                "max-[600px]:[&.u-features-pathways-pathways-countryImage]:[height:210px]",
              )}
            >
              <SiteImage
                src={photograph.src}
                alt={photograph.alt}
                fill
                sizes="(max-width: 600px) 90vw, 260px"
              />
            </div>
          )}
        </div>
        <p
          className={cx(
            "u-features-pathways-pathways-description [&.u-features-pathways-pathways-description]:[font-size:1rem]",
            "[&.u-features-pathways-pathways-description]:[line-height:1.8]",
            "[&.u-features-pathways-pathways-description]:mb-7",
          )}
        >
          {selected.description}
        </p>
        <div
          className={cx(
            "u-features-pathways-pathways-detailColumns [&.u-features-pathways-pathways-detailColumns]:grid",
            "[&.u-features-pathways-pathways-detailColumns]:[grid-template-columns:1fr_1.2fr]",
            "[&.u-features-pathways-pathways-detailColumns]:gap-8",
            "[&.u-features-pathways-pathways-detailColumns_ul]:[padding-left:18px]",
            "[&.u-features-pathways-pathways-detailColumns_ul]:m-0",
            "[&.u-features-pathways-pathways-detailColumns_ul]:[color:#50647d]",
            "[&.u-features-pathways-pathways-detailColumns_li]:mb-3 [&.u-features-pathways-pathways-detailColumns_li]:pl-1",
            "[&.u-features-pathways-pathways-detailColumns_li::marker]:[color:#08676b]",
            "max-[1050px]:[&.u-features-pathways-pathways-detailColumns]:[grid-template-columns:1fr]",
            "max-[1050px]:[&.u-features-pathways-pathways-detailColumns]:gap-6",
            "max-[800px]:[&.u-features-pathways-pathways-detailColumns]:[grid-template-columns:1fr_1fr]",
            "max-[600px]:[&.u-features-pathways-pathways-detailColumns]:[grid-template-columns:1fr]",
          )}
        >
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
              className={cx(
                "u-features-pathways-pathways-interests [&.u-features-pathways-pathways-interests]:flex",
                "[&.u-features-pathways-pathways-interests]:flex-wrap [&.u-features-pathways-pathways-interests]:gap-2",
                "[&.u-features-pathways-pathways-interests_button]:[min-height:44px]",
                "[&.u-features-pathways-pathways-interests_button]:[background:white]",
                "[&.u-features-pathways-pathways-interests_button]:[border:1px_solid_#ccdadd]",
                "[&.u-features-pathways-pathways-interests_button]:[padding:9px_13px]",
                "[&.u-features-pathways-pathways-interests_button]:[border-radius:5px]",
                "[&.u-features-pathways-pathways-interests_button]:[font-size:.875rem]",
                "[&.u-features-pathways-pathways-interests_button]:text-left",
                "[&.u-features-pathways-pathways-interests_button]:[line-height:1.5]",
                "[&.u-features-pathways-pathways-interests_button]:[transition:background-color_180ms,_border-color_180ms]",
                "[&.u-features-pathways-pathways-interests_button[aria-pressed='true']]:[background:#e7f3f1]",
                "[&.u-features-pathways-pathways-interests_button[aria-pressed='true']]:[border-color:#08676b]",
                "[&.u-features-pathways-pathways-interests_button[aria-pressed='true']]:[color:#07575b]",
                "[&.u-features-pathways-pathways-interests_button:hover]:[border-color:#08676b]",
                "motion-reduce:[&.u-features-pathways-pathways-interests_button]:[transition:none]",
              )}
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
          <div
            className={cx(
              "u-features-pathways-pathways-examples [&.u-features-pathways-pathways-examples]:[margin-top:30px]",
              "[&.u-features-pathways-pathways-examples]:py-6",
              "[&.u-features-pathways-pathways-examples]:[border-top:1px_solid_#dbe4e7]",
              "[&.u-features-pathways-pathways-examples]:[border-bottom:1px_solid_#dbe4e7]",
              "[&.u-features-pathways-pathways-examples_h4]:[margin-bottom:10px]",
              "[&.u-features-pathways-pathways-examples_p]:[margin-bottom:6px]",
              "[&.u-features-pathways-pathways-examples_small]:[color:#50647d]",
              "[&.u-features-pathways-pathways-examples_small]:[line-height:1.7]",
              "[&.u-features-pathways-pathways-examples_small]:block",
            )}
          >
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
        <div
          className={cx(
            "u-features-pathways-pathways-detailAction [&.u-features-pathways-pathways-detailAction]:flex",
            "[&.u-features-pathways-pathways-detailAction]:items-center",
            "[&.u-features-pathways-pathways-detailAction]:[gap:16px_24px]",
            "[&.u-features-pathways-pathways-detailAction]:flex-wrap [&.u-features-pathways-pathways-detailAction]:mt-7",
            "[&.u-features-pathways-pathways-detailAction_p]:m-0",
            "[&.u-features-pathways-pathways-detailAction_p]:[font-size:.875rem]",
            "[&.u-features-pathways-pathways-detailAction_p]:[flex:1]",
            "[&.u-features-pathways-pathways-detailAction_p]:[min-width:180px]",
            "max-[600px]:[&.u-features-pathways-pathways-detailAction]:items-start",
            "max-[600px]:[&.u-features-pathways-pathways-detailAction]:flex-col",
            "max-[600px]:[&.u-features-pathways-pathways-detailAction_p]:min-w-0",
          )}
        >
          <ButtonLink href="#book">Discuss my options</ButtonLink>
          <p>Your selection helps us understand your enquiry.</p>
        </div>
      </article>
    </div>
  );
}
