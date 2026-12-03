import shared from "@/styles/shared";
/** Resolve shared Tailwind presets while accepting ordinary utility classes. */
export function cx(...values: (string | false | null | undefined)[]) {
  return values
    .filter(Boolean)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean)
    .map((value) =>
      Object.hasOwn(shared, value)
        ? shared[value as keyof typeof shared]
        : value,
    )
    .join(" ");
}
