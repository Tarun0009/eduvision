import { useState } from "react";
import type { Destination, PathwayKind } from "@/lib/pathway-data";

export function usePathwaySelection(kind: PathwayKind, countries: Destination[], initialCountry?: string, initialInterest?: string) {
  const key = JSON.stringify([kind, initialCountry, initialInterest]);
  const [choice, setChoice] = useState({ key, country: initialCountry, interest: initialInterest });
  const current = choice.key === key ? choice : { key, country: initialCountry, interest: initialInterest };
  const selected = countries.find(item => item.country === current.country) ?? countries[0];
  const interest = selected?.interests.includes(current.interest ?? "") ? current.interest! : selected?.interests[0] ?? "";

  function chooseCountry(country: string) {
    const destination = countries.find(item => item.country === country);
    if (destination) setChoice({ key, country, interest: destination.interests[0] ?? "" });
  }

  function chooseInterest(value: string) {
    if (selected?.interests.includes(value)) setChoice({ key, country: selected.country, interest: value });
  }

  return { selected, interest, chooseCountry, chooseInterest };
}
