# Red Hawk Robotics 2713 branding

Quick summary of the visual and typography standard for FRC 2713 web apps (`hawk-shop`, `hawk-eye`, and all Hawk apps).

**Canonical source of truth:** `FRC2713/hawk-brand` (`../hawk-brand`, live at https://frc2713.github.io/hawk-brand/). All Hawk apps must follow `../hawk-brand/agents/hawk-apps.md`, `BRAND.md`, `brand/updates.md`, `brand/tokens.json` / `brand/tokens.css`, and `assets/manifest.json`. If anything in this summary differs from `hawk-brand`, `hawk-brand` wins.

This team reference supersedes the older Inter and `#BD0029` palette still present in `hawk-app-template` and `garage-proposal`. When incidental examples disagree with the table below, the table governs.

## Palette

| Token       | Value     | Use                                           |
| ----------- | --------- | --------------------------------------------- |
| True Red    | `#BA0C2F` | Primary controls, active navigation, emphasis |
| Tone Red    | `#C91F43` | Supplied red texture only, never text         |
| Charcoal    | `#333333` | Body text and dark panels                     |
| Black       | `#000000` | Ink and dark surfaces                         |
| Cool Grey 7 | `#A3A19E` | Borders and decorative surfaces               |
| Light Grey  | `#F2F2F2` | Panels, tables, callouts                      |
| White       | `#FFFFFF` | Backgrounds; text on red or charcoal          |
| Light Teal  | `#5FC7BA` | Context rails, icons, chart accents           |

Map these through shared semantic CSS variables in `src/styles/brand.css` into Tailwind tokens (and Starlight variables when docs exist). Never use grey or teal as small text on white. Use white text on red. On dark charcoal, teal works for links. Always pair status colors with words or icons.

## Dark mode

Dark mode follows the operating system setting. Surfaces step up from near-black to Charcoal so panels separate cleanly:

- Page: `#141414`
- Cards: `#1E1E1E`
- Muted rows and hover states: `#2A2A2A`
- Borders: Charcoal (`#333333`)
- Body text: Light Grey (`#F2F2F2`); secondary text: Cool Grey 7 (`#A3A19E`)

Use `--link` for link text and `--emphasis` for small red status text (such as "Happening now"). In light mode both resolve to True Red. In dark mode `--link` resolves to Light Teal and `--emphasis` resolves to a True Red tint, because True Red text is too dark on dark surfaces. True Red stays the fill for buttons, badges, rails, and active underlines in both themes. Team numbers and other inline links inside body text keep the body color in both themes.

## Typography

Self-host the Fontsource distributions and never load fonts from a remote CDN (apps must render cleanly on a shop LAN without internet access):

- **Barlow:** heading family. Use bold italic capitals for major headings and semibold for subsections and table headers.
- **Barlow Condensed:** bold italic for large display titles only.
- **Open Sans:** regular and semibold for body copy.
- **Roboto Mono:** numeric figures only, via `.brand-figures` (code samples keep the docs system's code font).

Keep body copy at a comfortable screen size; print point sizes from the brand guide are not browser pixels.

## Marks

Use the unmodified 2713 numeral mark (`public/brand/2713-red.svg` and `public/brand/2713-white.svg`) from the team Google Drive (`0.0_Logos`).

- Never typeset, redraw, stretch, rotate, recolor, or apply effects to a team mark.
- Keep at least 24px cap height with half the artwork height clear on every side.
- Standard header lockup: 24px-high mark with 12px clear space on a transparent background. Nearby product names (like "Hawk Shop" or "Hawk Eye") are product text, not part of the official mark.
- Use a plain color field for favicons instead of shrinking the numeral mark below minimum size.

## Layout and implementation rules

- Express the team's motorsport direction through bold italic headings, crisp rules, and aligned figures. Panel cuts, if used, follow the documented right-leaning 10-degree angle.
- Callouts use a Light Grey panel, a 4px rail, and 12/14px padding. Red rails mark rules or corrections; teal rails mark context. Set callout titles in Barlow semibold and body in Open Sans.
- Only use supplied textures from `0.2_Textures` (Tone Red on True Red), never synthesized stock patterns. Flat panels are fine, and marks always sit on a flat field.
- Keep source-owned shadcn primitives, sentence-case UI copy, Lucide icons, WCAG AA contrast, mobile layout checks, and keyboard focus checks in both themes.
- Repo-specific additions (such as `hawk-eye`'s TBA lamp mark and FRC red/blue alliance colors) stay in that repo's own `docs/BRANDING.md`.
