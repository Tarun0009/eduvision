/** Tailwind utility presets shared by this feature. */
const styles = {
  page: [
    "u-components-layout-publicpage-page",
    "[&.u-components-layout-publicpage-page]:[overflow-wrap:anywhere]",
    "[&.u-components-layout-publicpage-page_.ui-contact-section::before]:hidden",
    "[&.u-components-layout-publicpage-page_.ui-eyebrow]:[font-size:.875rem]",
  ].join(" "),
} as const;
export default styles;
