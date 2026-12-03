/** Join conditional Tailwind classes without resolving external style presets. */
export function cx(...values: (string | false | null | undefined)[]) {
  return values.filter(Boolean).join(" ");
}
