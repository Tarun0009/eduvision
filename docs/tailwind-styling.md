# Tailwind styling

All public pages, job pages and admin features use Tailwind CSS v4 utilities. `next.config.ts` connects the installed `@tailwindcss/turbopack` loader. The only CSS entry, `src/app/globals.css`, imports Tailwind's theme and utilities and defines shared animation tokens. There are no component CSS Modules or separate page stylesheets.

## Where styles live

- Use ordinary Tailwind classes directly for small components. `features/jobs/components/JobCard.tsx` is the compact card example.
- Larger features share named utility presets in adjacent `*.styles.ts` files. These contain static Tailwind strings, including responsive, focus, hover and descendant variants. Keeping each feature's presets beside its components makes layout changes easier to locate.
- `src/styles/shared.ts` contains the base typography and shared navigation/form presets. `src/lib/class-names.ts` exposes `cx`, which accepts utility strings and resolves the existing shared preset names. Do not reuse a shared preset name as an unrelated custom utility.
- Scope markers in presets are class hooks for Tailwind's descendant variants; they do not have separate CSS declarations. Keep their matching selector hooks together when renaming a preset.
- `src/lib/image-assets.ts` maps image crops to complete static Tailwind classes so the source scanner can include them. Avoid constructing classes with runtime string interpolation.

The original browser reset behaviour is preserved by importing the Tailwind theme and utilities explicitly. Typography, element defaults and focus styles are applied with low-specificity utility variants from the root layout. Custom component classes can override them without global stylesheet rules.

All static inline layout styles have been removed. Runtime header measurements and scroll locking still use DOM state where the value depends on the viewport; their visual rules are Tailwind utilities.

## Editing and checking

Keep visible text in `src/content` and business data in the CMS. Edit layout classes separately. Preserve keyboard focus, touch targets, reduced-motion variants and mobile behaviour when changing hover styles.

Run `npm run build` and `npm test`. Review the homepage, service dropdowns, service pages, consultation form, blog, jobs and admin at desktop and narrow mobile widths. The build compiles all utility candidates from `src`.

The official [Tailwind arbitrary-value guidance](https://tailwindcss.com/docs/adding-custom-styles) and [state and responsive variants](https://tailwindcss.com/docs/hover-focus-and-other-states) explain the syntax used in the presets.
