# Dark Precision

Family: Clean and functional. Part of the style catalog in `../styles.md`.

The STD rules in SKILL.md (contrast, target size, focus, reflow) always win over any value here. Values are roles, not final hex: build the palette from the roles, then measure it (C-03, P-01). A style may raise contrast for headings, never lower body text below the SKILL.md rules.

- **Roots**: developer-tool product design popularised by Linear, Vercel, and Raycast: dark-first canvas modelled on code editors, near-black neutrals with a faint cool tint, hairline borders, restrained accent [LIN].
- **Fits**: developer tools, SaaS for technical teams, AI and infrastructure products, command-driven apps.
- **Type**: one neo-grotesque sans (Inter, Geist) with tight tracking on headings; mono for keyboard shortcuts and code only.
- **Color**: near-black ground with two or three slightly lighter surface steps; light grey text tuned into the P-01 band (pure white text on near-black exceeds it); one cool accent (indigo or blue) for the primary action and focus. Semantic colors desaturated.
- **Radius**: 6px controls, 8px panels, 12px large surfaces.
- **Border**: 1px hairlines at low-opacity white for panel structure; input borders still reach 3:1 (C-03), so they are stronger than the decorative hairlines.
- **Shadow**: none on the dark canvas; depth comes from surface steps.
- **Density**: medium to compact.
- **Motion**: fast, precise transitions 120-200ms; no ambient animation.
- **Imagery**: real product screenshots on dark; keyboard shortcut chips.
- **Signature options**: keyboard shortcut chips (kbd) next to actions; one subtle radial highlight behind the hero only, written down with its purpose; a precise product screenshot.
- **Never**: neon glows on many elements, acid-green single-accent cliché, decorative grids, pure white body text on pure black.
- **Note**: this look is close to the generic AI dark default. It is only valid when the product is genuinely technical, and every surface step and highlight must pass M-01.
- **References**: linear.app, vercel.com, raycast.com (live, checked Nov 2026); UX Collective, "The rise of Linear style design".
