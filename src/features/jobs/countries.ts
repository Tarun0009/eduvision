import { destinationImages } from "@/lib/destination-images";
export const jobCountries = [
  { slug: "united-arab-emirates", name: "United Arab Emirates" },
  { slug: "germany", name: "Germany" },
  { slug: "united-kingdom", name: "United Kingdom" },
  { slug: "canada", name: "Canada" },
  { slug: "australia", name: "Australia" },
  { slug: "ireland", name: "Ireland" },
].map((country) => ({ ...country, image: destinationImages[country.name] }));
export const jobCountry = (slug: string) =>
  jobCountries.find((country) => country.slug === slug);
