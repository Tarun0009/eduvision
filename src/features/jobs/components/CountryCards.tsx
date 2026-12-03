import { cx } from "@/lib/class-names";
import Link from "next/link";
import { jobCountries } from "../countries";
export default function CountryCards() {
  return (
    <div
      className={cx(
        "u-features-jobs-jobs-countries [&.u-features-jobs-jobs-countries]:grid",
        "[&.u-features-jobs-jobs-countries]:[grid-template-columns:repeat(6,_minmax(0,_1fr))]",
        "[&.u-features-jobs-jobs-countries]:gap-4 [&.u-features-jobs-jobs-countries]:[margin-bottom:34px]",
        "max-[1050px]:[&.u-features-jobs-jobs-countries]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
        "max-[700px]:[&.u-features-jobs-jobs-countries]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
        "max-[700px]:[&.u-features-jobs-jobs-countries]:gap-3",
      )}
    >
      {jobCountries.map((country) => (
        <Link
          className={cx(
            "u-features-jobs-jobs-country [&.u-features-jobs-jobs-country]:[border:1px_solid_#d7e3e4]",
            "[&.u-features-jobs-jobs-country]:[border-radius:16px] [&.u-features-jobs-jobs-country]:overflow-hidden",
            "[&.u-features-jobs-jobs-country]:[background:#fff]",
            "[&.u-features-jobs-jobs-country]:[transition:transform_0.2s,_border-color_0.2s,_box-shadow_0.2s]",
            "[&.u-features-jobs-jobs-country_img]:w-full [&.u-features-jobs-jobs-country_img]:[height:118px]",
            "[&.u-features-jobs-jobs-country_img]:object-cover [&.u-features-jobs-jobs-country_img]:block",
            "[&.u-features-jobs-jobs-country_span]:block [&.u-features-jobs-jobs-country_span]:p-4",
            "[&.u-features-jobs-jobs-country_span]:[font-size:0.9375rem] [&.u-features-jobs-jobs-country_span]:font-semibold",
            "[&.u-features-jobs-jobs-country_span]:[line-height:1.45]",
            "[&.u-features-jobs-jobs-country_span]:[min-height:75px]",
            "[&.u-features-jobs-jobs-country:focus-visible]:[outline:2px_solid_#08676b]",
            "[&.u-features-jobs-jobs-country:focus-visible]:[outline-offset:4px]",
            "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-jobs-jobs-country:hover]:[transform:translateY(-4px)]",
            "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-jobs-jobs-country:hover]:[border-color:#8db6ae]",
            "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-jobs-jobs-country:hover]:[box-shadow:0_14px_30px_#1236420d]",
            "max-[700px]:[&.u-features-jobs-jobs-country_img]:[height:110px]",
            "max-[700px]:[&.u-features-jobs-jobs-country_span]:p-3",
            "max-[700px]:[&.u-features-jobs-jobs-country_span]:[min-height:64px]",
            "motion-reduce:[&.u-features-jobs-jobs-country]:[transition:none]",
            "motion-reduce:[&.u-features-jobs-jobs-country:hover]:[transform:none]!",
          )}
          key={country.slug}
          href={"/jobs/country/" + country.slug}
        >
          <img
            src={country.image.src}
            alt={country.image.alt}
            width={280}
            height={180}
            loading="lazy"
          />
          <span>{country.name}</span>
        </Link>
      ))}
    </div>
  );
}
