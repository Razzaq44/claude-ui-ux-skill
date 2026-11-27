# Design styles

Twelve styles, grouped in four families. The user picks one per project (rule S-01 in SKILL.md). The chosen preset sets the visual language; the STD rules in SKILL.md (contrast, target size, focus, reflow) always win over any value here.

Every preset gives roles, not final hex values. Build the actual palette from the roles, then measure it (C-03, P-01). A style may raise contrast for headings, never lower body text below the SKILL.md rules.

How to read a preset:
- **Roots**: the design movement or system it descends from, so each choice has a lineage.
- **Fits**: subjects and audiences it suits.
- **Tokens**: type, color, radius, border, shadow, spacing density, motion.
- **Signature options**: allowed choices for the M-06 character decision.
- **Never in this style**: devices that would break the style's logic.
- **References**: real sites or official systems that show the style. They are for studying principles (spacing, type, structure), never for copying assets, code, illustrations, or brand marks. Sites redesign often, so check a reference is still live and still in this style before citing it.

## Catalog limits

- At most 4 families and at most 4 styles per family (16 in total).
  Why: the choice is asked through AskUserQuestion, which allows 4 options per question; decision time also grows with the number of options (Hick-Hyman [HIC52]). Choice overload findings are mixed in replications [IYE00, SCH10], so the limit is a usability safeguard, not a proven threshold. CONV.
- A new style is added only through the Style template at the end of this file, with every field filled, at least one verifiable reference, and a rendered panel in the gallery that passes contrast and 320px measurement.
- A new style may not duplicate an existing one. If its traits overlap more than half of an existing preset, it becomes a variant note inside that preset instead.

## Family 1: Clean and functional

### 1. Modern Minimal

- **Roots**: International Typographic Style (Swiss Style, 1950s-1970s): grid, sans-serif type, flush-left ragged-right text, asymmetric layout, photography over illustration [SWISS].
- **Fits**: portfolios, product pages, documentation, studios, any subject where content should lead.
- **Type**: one neo-grotesque or grotesque sans (Inter, Helvetica, Arial, system-ui). Hierarchy by size and weight only. Optional mono for data.
- **Color**: neutral ramp (white to near-black, slightly cool), one strong accent used only for the primary action and links. No secondary hues.
- **Radius**: 2px small, 4px controls, 6px containers.
- **Border**: 1px hairline in neutral, only where needed for inputs and grouping.
- **Shadow**: none. Hierarchy comes from space and type.
- **Density**: airy. Large margins, strict column grid (12 or 6 columns).
- **Motion**: none or minimal fades under 200ms.
- **Imagery**: real photography, cropped to the grid. No illustration.
- **Signature options**: an oversized page title on the grid; an asymmetric layout with one wide empty column; numbering only where content is a sequence.
- **Never**: gradients, decorative shapes, centered body text, more than one accent.
- **References**: Swiss National Library dossier on the International Style; experimentaljetset.nl (checked Nov 2026); siteinspire.com minimal filter.

### 2. Corporate Functional

- **Roots**: platform design systems built for product UIs: Material Design (elevation, 8dp grid) and Fluent / Carbon style enterprise systems [MAT].
- **Fits**: dashboards, admin panels, SaaS tools, internal apps, data-heavy screens.
- **Type**: one humanist or neo-grotesque sans (system-ui, Segoe UI, Roboto, Inter). Compact scale (12 / 14 / 16 / 20 / 24).
- **Color**: cool neutral ramp, one brand accent (often blue or teal), full semantic set (error, warning, success, info) used strictly for state.
- **Radius**: 4px controls, 8px cards and dialogs.
- **Border**: 1px neutral on inputs, tables, cards.
- **Shadow**: up to three elevation levels, each with a meaning: resting card, raised (menu, popover), modal. Overrides P-03 because elevation is part of the system's meaning [MAT].
- **Density**: compact to medium. Tables, filters, and toolbars are expected.
- **Motion**: functional transitions 100-200ms for menus, dialogs, expansion.
- **Imagery**: icons with labels, charts, empty-state illustrations only if they explain the next action.
- **Signature options**: a well-designed data table; a clear status-color system; a strong primary toolbar.
- **Never**: decorative display fonts, editorial layouts, playful shapes.
- **References**: carbondesignsystem.com (IBM Carbon); m3.material.io (Material 3); primer.style (GitHub Primer); atlassian.design.

### 10. Dark Precision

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

## Family 2: Typographic and formal

### 3. Editorial

- **Roots**: print magazine and newspaper typography; classical book typography rules (measure, leading, hierarchy) [BRI04].
- **Fits**: blogs, magazines, long-form articles, newsletters, research and knowledge sites.
- **Type**: a serif for body or headings (Source Serif, Georgia, Merriweather, Charter) paired with one sans for UI labels. Measure 60-72 characters.
- **Color**: warm off-white paper and ink-dark text, one muted accent (deep red, ink blue, or forest green).
- **Radius**: 0-2px. Corners are square, like print.
- **Border**: thin horizontal rules (1px) that separate sections, carrying the meaning of a page break.
- **Shadow**: none.
- **Density**: medium, generous leading (1.6 for body).
- **Motion**: none.
- **Imagery**: photography with captions, pull quotes, drop caps used sparingly.
- **Signature options**: a large serif headline; a drop cap on the first paragraph; a pull quote set in the display face.
- **Never**: cards with shadows, pill buttons, icon grids.
- **References**: kinfolk.com (magazine typography, checked Nov 2026); siteinspire.com typographic filter (checked); nytimes.com article pages (blocks automated checks, not visually re-checked).

### 4. Elegant

- **Roots**: high-fashion and luxury print (Didone typefaces, Art Deco geometry and gold-on-dark restraint).
- **Fits**: premium brands, hospitality, wedding and events, galleries, jewelry, fine dining.
- **Type**: high-contrast serif display (Playfair Display, Bodoni Moda, Didot) for headings only, with a quiet sans or serif for body at generous size.
- **Color**: ivory or deep charcoal ground, one metallic-like accent (muted gold, brass, champagne). Check the accent against C-03 carefully; gold on ivory often fails.
- **Radius**: 0px.
- **Border**: thin 1px lines, often framing or separating; symmetric spacing.
- **Shadow**: none.
- **Density**: very airy. Large whitespace is part of the luxury signal.
- **Motion**: slow, single fades 300-400ms, only on load or reveal.
- **Imagery**: large, high-quality photography; centered compositions allowed for short titles.
- **Signature options**: a thin-line frame around the hero; letter-spaced small-caps for short labels (two words or less, T-04); a single Art Deco ornament used once.
- **Never**: bright saturated colors, rounded friendly shapes, dense layouts, emoji.
- **References**: hermes.com (dark photo-led luxury with serif type, checked Nov 2026); aesop.com (restrained serif and photography, checked).

## Family 3: Warm and natural

### 5. Organic

- **Roots**: biophilic design (connecting people with nature through natural forms, materials, and colors) and the documented preference for curved contours [KEL08, BAR06].
- **Fits**: wellness, food, sustainability, education for children and families, craft and handmade products.
- **Type**: a humanist sans (Nunito Sans, Source Sans, system-ui) or a soft serif (Fraunces, Lora) for headings.
- **Color**: earthy palette: sand or cream ground, olive, moss, terracotta or clay as accent. Low saturation.
- **Radius**: 8px controls, 16px cards, 24px large surfaces. Never sharp corners.
- **Border**: rarely used; soft fills separate areas instead.
- **Shadow**: one soft level for floating elements only (P-03).
- **Density**: airy and relaxed.
- **Motion**: gentle ease-out transitions 200-300ms.
- **Imagery**: natural photography, textures from real materials used sparingly.
- **Signature options**: an organic curved section edge; a hand-drawn underline on one heading; a natural texture behind the hero only.
- **Never**: hard black borders, neon colors, rigid dense grids.
- **References**: land-book.com filtered by earthy or natural colors (gallery, checked Nov 2026). No single canonical site; pick and verify one before citing.

### 6. Retro

- **Roots**: 1970s-1980s print and packaging graphics (warm palettes, rounded display type, bold stripes) and early personal computing interfaces.
- **Fits**: cafes, music, creative studios, hobby communities, nostalgic or playful brands.
- **Type**: a rounded or soft display face (Cooper-style serifs, Recoleta, rounded grotesques) for headings only, with a plain readable sans for body.
- **Color**: warm muted palette: cream ground, mustard, burnt orange, olive, brown. Two accents allowed if each has one fixed role.
- **Radius**: 8-12px, consistent.
- **Border**: 2px solid in dark brown or near-black on controls and cards.
- **Shadow**: hard offset shadow without blur (for example 3px 3px) on pressable elements only, signalling "this can be pressed".
- **Density**: medium.
- **Motion**: short, slightly bouncy press feedback under 200ms.
- **Imagery**: grain or halftone texture used once; flat illustrations in the palette.
- **Signature options**: a stripe band in the palette colors; a rounded display headline; a sticker-like badge used once for a real status.
- **Never**: cool blue-grey corporate palette, glass blur, thin hairline borders.
- **References**: land-book.com and dribbble.com searches for "70s" and "retro" web layouts. No single canonical site; verify each before citing.

### 11. Japanese Calm

- **Roots**: the Japanese aesthetic concepts of ma (meaningful empty space) and wabi-sabi (quiet, imperfect, natural), as seen in MUJI product and spatial design. This is a product and spatial tradition; much of the everyday Japanese commercial web is dense, so the style should not be presented as "how Japanese sites look" [MA].
- **Fits**: craft and lifestyle brands, tea, ceramics, architecture studios, mindfulness, slow-living journals.
- **Type**: a calm sans (Zen Kaku Gothic New, Noto Sans) for body and a light Mincho-style serif (Shippori Mincho, Noto Serif) for headings.
- **Color**: warm grey paper ground (not the cream #F4F1EA cliché), sumi-ink text, one muted natural accent (indigo ai-iro, moss, or persimmon). Very low saturation.
- **Radius**: 0-2px.
- **Border**: 1px hairlines used sparingly as quiet dividers; inputs keep a 3:1 border.
- **Shadow**: none.
- **Density**: very airy; generous margins are the main design element (ma).
- **Motion**: slow single fades 300-400ms, or none.
- **Imagery**: natural light photography of materials and objects, lots of empty space around them.
- **Signature options**: a vertical writing-mode label; an off-center composition with a wide empty column; a single small seal-like mark.
- **Never**: crowded grids, saturated colors, heavy shadows, decorative Japanese clichés (cherry blossoms, kanji used as ornament without meaning).
- **References**: MUJI essay "The art of simple design" (uk.muji.eu, checked Nov 2026); Utsubo guide on Japanese web design (for the dense-web counterpoint). muji.com itself is only a regional portal page, so it is not a style reference.

## Family 4: Bold and expressive

### 7. Neo-Brutalist

- **Roots**: brutalist web design and anti-design, borrowing the rawness of 1950s brutalist architecture; its neo variant adds high contrast, bright colors, thick outlines, and hard shadows [NNG-BRUT].
- **Fits**: creative portfolios, indie products, developer tools with personality, events, youth brands.
- **Type**: a bold grotesque or mono (Space Grotesk, Archivo, Inter Black, system mono), large sizes.
- **Color**: white or off-white ground, near-black text and outlines, one or two flat bright accents (yellow, pink, lime, blue) as block fills.
- **Radius**: 0-4px.
- **Border**: 2-3px solid near-black on every component; the outline is the component's boundary.
- **Shadow**: hard offset shadow, no blur, same color as the border, on interactive elements. Pressing removes the offset (a physical press metaphor).
- **Density**: medium, blocky.
- **Motion**: instant or very short (under 120ms) translate on press.
- **Imagery**: flat color blocks, raw screenshots, stickers.
- **Signature options**: oversized headline in a block of accent color; a marquee-free bold label row; hard-shadow cards.
- **Never**: soft shadows, gradients, glass, subtle greys. Bright accents are fills, not text colors, because they usually fail C-03 as text.
- **References**: brutalistwebsites.com (gallery); NN/g article on neobrutalism; Gumroad's 2021 redesign (its live site may have moved away from the style).

### 8. Playful

- **Roots**: Memphis Group (1980s) shapes and color energy, softened by modern friendly product design and claymorphism's large radii.
- **Fits**: children and education, games, consumer apps, community and hobby sites, onboarding flows.
- **Type**: a rounded or friendly sans (Nunito, Quicksand for headings, system-ui for body). Larger base size (17-18px).
- **Color**: light ground, two to three saturated but harmonious accents with fixed roles (primary action, highlight, decoration). Decoration color never used for text.
- **Radius**: 12px controls, 20px cards, fully rounded only for small tags.
- **Border**: optional 2px in a darker shade of the fill.
- **Shadow**: one soft colored shadow level for floating elements.
- **Density**: airy.
- **Motion**: playful but short (under 300ms) feedback on success; respect reduced motion.
- **Imagery**: simple illustrations or geometric shapes tied to the content.
- **Signature options**: one geometric shape motif repeated in the hero; a celebratory success state; colored section backgrounds.
- **Never**: thin hairlines, dense tables, cold corporate greys, more than three accents.
- **References**: duolingo.com (checked Nov 2026); land-book.com filtered by playful or illustration.

### 9. Expressive Glass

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

### 12. Bauhaus Geometric

- **Roots**: the Bauhaus school (Weimar 1919, Dessau, Berlin 1933): form follows function, primary colors red, yellow, and blue with black and white, basic geometric shapes, asymmetric layout, sans-serif type, no ornament [BAU].
- **Fits**: architecture and design studios, museums and cultural events, education, posters and campaign pages, brands that want bold order.
- **Type**: a geometric sans (Jost, Futura, Josefin Sans) for everything; strong weight contrast.
- **Color**: off-white ground, black text and structure lines, red, yellow, and blue as flat fills with fixed roles (for example blue primary action, yellow highlight, red alert or emphasis). Yellow is a fill only, never text.
- **Radius**: 0 on rectangles; circles are full circles. Nothing in between.
- **Border**: 2px solid black on controls and blocks.
- **Shadow**: none.
- **Density**: medium; strong asymmetric grid.
- **Motion**: none or simple geometric slides under 200ms.
- **Imagery**: geometric compositions of circle, square, and triangle; black and white photography.
- **Signature options**: a circle-square-triangle composition in the header; a large color block carrying the page title; a diagonal or asymmetric section.
- **Never**: gradients, shadows, rounded blobs, non-primary accent colors, script or decorative fonts.
- **References**: bauhaus-dessau.de (Bauhaus Dessau Foundation); Design Shack, "What is Bauhaus graphic design"; daisyUI trends entry for Bauhaus.

## Styles deliberately excluded

- **Neumorphism (soft UI)**: its low-contrast extruded controls usually fail WCAG 1.4.11 non-text contrast, and button boundaries become unclear [NEU].
- **Unrestricted glassmorphism**: translucency lowers text contrast. It is allowed only as style 9 with its guardrails, or as one accent surface inside another style, with contrast measured [NNG-GLASS].
- **Dark neon "tech" look** (near-black with one acid accent, glows): the most common generic AI default, carries no subject-specific meaning (M-01).
- **Full skeuomorphism**: heavy realistic textures add load without information for most web products (M-01).

## References for this file

- [BAU] Bauhaus Dessau Foundation; Design Shack, "What is Bauhaus graphic design".
- [HIC52] Hick, W. E. (1952). On the rate of gain of information. Quarterly Journal of Experimental Psychology, 4(1).
- [IYE00] Iyengar, S. S., & Lepper, M. R. (2000). When choice is demotivating. Journal of Personality and Social Psychology, 79(6).
- [LIN] UX Collective (Bootcamp), "The rise of Linear style design"; Anthony Hobday, "A critique of the Linear website" (2023).
- [MA] MUJI, "The art of simple design"; Utsubo, "Japanese web design: style, aesthetics and examples".
- [SCH10] Scheibehenne, B., Greifeneder, R., & Todd, P. M. (2010). Can there ever be too many options? A meta-analytic review of choice overload. Journal of Consumer Research, 37(3).
- [BAR06] Bar, M., & Neta, M. (2006). Humans prefer curved visual objects. Psychological Science, 17(8).
- [BRI04] Bringhurst, R. (2004). The Elements of Typographic Style.
- [KEL08] Kellert, S. R., Heerwagen, J., & Mador, M. (2008). Biophilic Design. Wiley.
- [MAT] Google. Material Design: elevation and layout.
- [NEU] Built In, LogRocket, BOIA articles on neumorphism accessibility (low non-text contrast).
- [NNG-BRUT] Nielsen Norman Group. Neobrutalism; Brutalism and antidesign.
- [NNG-GLASS] Nielsen Norman Group. Glassmorphism.
- [SWISS] Swiss National Library, "The International Style 1950-1970"; Wikipedia, International Typographic Style.

## Style template (to add a new style)

Copy every field. A style missing any field, reference, or measurement is not added.

```
### N. Style name
- **Roots**: movement, school, or design system, with a source.
- **Fits**: subjects and audiences.
- **Type**: families with fallbacks and their roles.
- **Color**: roles (ground, surfaces, text levels, accent, semantic), not hex.
- **Radius**: values per element kind.
- **Border**: widths and where they carry meaning.
- **Shadow**: levels and what each means, or none.
- **Density**: airy, medium, or compact.
- **Motion**: durations and triggers.
- **Imagery**: what kind and why.
- **Signature options**: two or three M-06 choices.
- **Guardrails**: extra rules needed to keep STD rules passing (required when the style uses translucency, busy imagery, or low-contrast fills).
- **Never**: devices that break the style.
- **References**: at least one verifiable site or official system.
```
