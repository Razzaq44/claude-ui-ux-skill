# Expressive Glass

Family: Bold and expressive. Part of the style catalog in `../styles.md`.

The STD rules in SKILL.md (contrast, target size, focus, reflow) always win over any value here. Values are roles, not final hex: build the palette from the roles, then measure it (C-03, P-01). A style may raise contrast for headings, never lower body text below the SKILL.md rules.

- **Roots**: glassmorphism (frosted translucent surfaces, popularised by Apple's macOS Big Sur and Windows Fluent Acrylic) combined with the bento grid layout (modular tiles of different sizes, popularised by Apple product pages and Dribbble showcase work) over a full-bleed illustration [NNG-GLASS].
- **Fits**: creative portfolios, music and media apps, fandom and community sites, game launchers, personal dashboards with strong visual identity.
- **Type**: one geometric or rounded sans (Plus Jakarta Sans, Inter, Nunito). Hierarchy by weight and size; small labels never below 14px.
- **Color**: an illustration or image as the page ground (owned or licensed, never copied fan art). Panels are light frosted glass with dark text, or dark frosted glass with light text, chosen once. One bright accent for the primary action.
- **Radius**: 12px controls, 20px tiles, 28px for the outer frame.
- **Border**: 1px semi-transparent light edge on panels to separate them from the image.
- **Shadow**: one soft level under the glass frame only.
- **Density**: medium; content grouped in bento tiles.
- **Motion**: tiles may rearrange or expand with 250-400ms transitions triggered by the user; nothing moves on its own; disabled under `prefers-reduced-motion`.
- **Imagery**: the background illustration is the identity of the page; tiles may hold images too.
- **Signature options**: the background illustration itself; a bento layout that rearranges on interaction; one tile in the accent color.
- **Guardrails (mandatory for this style)**:
  - Text never sits directly on the image. All text sits on a panel opaque enough that contrast passes C-03 against the darkest and the lightest area of the image behind it. Measure both worst cases, not the average.
  - Panel opacity at least 0.8 for light glass (or 0.75 for dark glass) plus a strong blur (at least 16px); blur alone does not create contrast.
  - Under `prefers-reduced-transparency: reduce`, and as the fallback where `backdrop-filter` is unsupported, panels become fully solid.
  - The background image gets an overlay scrim when needed so focus rings stay visible (A-01).
- **Never**: small light text on the bare image, more than one glass layer stacked on another, glow effects, autoplaying layout motion.
- **References**: Apple Human Interface Guidelines, Materials (visionOS and macOS); Microsoft Fluent, Acrylic material; NN/g article on glassmorphism.
