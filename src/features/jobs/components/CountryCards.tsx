import { cx } from "@/lib/class-names";
import Link from "next/link";
import { jobCountries } from "../countries";
import styles from "../jobs.styles";
export default function CountryCards() {
  return (
    <div className={cx(styles.countries)}>
      {jobCountries.map((country) => (
        <Link
          className={cx(styles.country)}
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
