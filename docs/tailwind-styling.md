# Tailwind styling

All public pages, job pages and admin features use Tailwind CSS v4 utilities directly in their components. `next.config.ts` connects the installed `@tailwindcss/turbopack` loader, and `src/app/layout.tsx` imports the Tailwind package entry. There are no project-authored CSS files, CSS Modules or separate style preset files.

## Where styles live

- Keep complete Tailwind classes in the component's `className`. Longer class lists are grouped into readable strings with `cx`.
- Reuse components such as `Button`, `ButtonLink` and `FormField` instead of introducing separate style dictionaries. Button variants remain in the button component.
- Root typography, colour variables and element defaults live in `src/app/layout.tsx` as Tailwind utilities. `src/lib/class-names.ts` only joins conditional strings; it does not resolve named presets.
- Scope markers are hooks for inline Tailwind descendant variants, without external CSS declarations. Update their matching selectors together when renaming them.
- `src/lib/image-assets.ts` maps image crops to complete static Tailwind classes so the source scanner can include them. Avoid constructing classes with runtime string interpolation.

Tailwind's package entry includes its base reset. Typography, element defaults and focus styles are applied with low-specificity utility variants from the root layout, preserving the website's existing spacing. Component classes can override them without global stylesheet rules. Preloader and dropdown motion use Tailwind transitions and starting-state variants, with no custom keyframes.

All static inline layout styles have been removed. Runtime header measurements and scroll locking still use DOM state where the value depends on the viewport; their visual rules are Tailwind utilities.

## Editing and checking

Keep visible text in `src/content` and business data in the CMS. Edit layout classes separately. Preserve keyboard focus, touch targets, reduced-motion variants and mobile behaviour when changing hover styles.

Run `npm run build` and `npm test`. Review the homepage, service dropdowns, service pages, consultation form, blog, jobs and admin at desktop and narrow mobile widths. The build compiles all utility candidates from `src`.

The official [Tailwind arbitrary-value guidance](https://tailwindcss.com/docs/adding-custom-styles) and [state and responsive variants](https://tailwindcss.com/docs/hover-focus-and-other-states) explain the syntax used in the components.
