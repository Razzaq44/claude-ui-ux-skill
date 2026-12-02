---
name: ui-ux-rules
description: Mandatory, evidence-backed UI/UX rules for any interface work. Use whenever building, editing, or reviewing a web page, web app, dashboard, form, component, or any screen. Asks the user to pick one design style per project (stored in DESIGN.md) and enforces it consistently. Every rule carries its reason and source. Covers meaning of visual elements, hierarchy, typography, color, accessibility, interaction states, forms, navigation, copy, and a measured delivery gate.
---
# ui-ux-rules

Every rule below is MANDATORY. Break one only when the user explicitly asks, and state the deviation in one line. Where the project already has a design system, follow it and still apply every rule it does not contradict.

This file is the working checklist. The reason and source for every rule ID is in `references/rules.md`; read the relevant section there when a rule is unclear, when you need to justify a decision (Z-01), or before deviating. Style presets: `references/styles.md` is a short index; read only the file of the chosen style in `references/styles/`. Color method, evidence and starting palettes: `references/color.md`. Reading, scanning, input and learning evidence: `references/reading-and-interaction.md`. Citations: `references/sources.md`. Right-to-left screens: `references/rtl.md`. Generated images: `references/generated-visuals.md`. Measuring script: `scripts/audit.js`.

Evidence tags: STD standard (WCAG 2.2), EMP study, THEORY established theory, PRA practitioner research, CONV convention (yields to project style).

## Workflow

Quick mode (Q-01) shrinks steps 2 to 5 for a small change to an existing screen; read it first.

1. **Style** (S-01..S-06). Read `DESIGN.md` at the project root. If it names a style or "existing", use it. Otherwise read the short index `references/styles.md`, show the user the gallery (`assets/gallery.html` in this skill folder; open it in a browser, or tell the user to) and ask with AskUserQuestion: first the family (Clean and functional, Typographic and formal, Warm and natural, Bold and expressive), then the style. After the choice, read only that style's file in `references/styles/`. If the user gives a reference (URL, screenshot, video), report observed traits and the closest style, and let them confirm (S-05).
2. **Plan**. Write the screen's job and its one decision (U-01). List the content it needs and research every fact in it before writing (W-04). Write three subject-specific details (M-07). Read `references/signatures-log.md`, then pick one signature decision with its reason (M-06, M-09).
3. **DESIGN.md** (S-02). When the palette is chosen or changed, read `references/color.md` first and record the brief, the starting hue, the shift and the evidence tags (C-16, C-22). Record style, roots, tokens (fonts, colors with measured contrast per theme, radius, border, shadow, spacing, motion), the signature, and the M-07 details. Every value in code comes from here (S-03).
4. **Build** with the rules below, reading the P-xx preferences first: each one overrides the rule it touches (for example P-07 over B-08).
5. **Gate**. Run `scripts/audit.js` in the rendered page (set `window.__auditThemes = ['light', 'dark']` first to measure both themes in one call) and answer the delivery gate. Report the numbers. Then run the blur test (C-08: `document.body.style.filter = 'blur(6px)'`, take a screenshot, expect large shapes with one clearly strongest) and read the "Tells of slop" list against the screen. A screen that passes contrast and size but fails the accent count or the blur test is not done.

## Rules (one line each; reasons in references/rules.md)

**Quick mode**
- Q-01 A small change (one component or a few lines of an existing screen, in a project that already has `DESIGN.md`, no new screen and no new kind of component) skips the plan, the style file, and the full gate. Rules S-03 and all STD rules still apply. Run `scripts/audit.js` on the changed page in the affected theme(s) and report only the numbers the change could move: contrast for color changes, control size for size changes, overflow for layout changes, `rowMisaligned` for form rows, and the `inventory` for any new value. A new screen, a new component kind, a new value, or no `DESIGN.md` means the full workflow. Changing the palette, the accent, the page background or the fonts, or adding or removing a theme, is never quick mode, however few lines it touches. When unsure, use the full workflow.

**Rule zero**
- Z-01 Write a one-line reason and evidence tag for every design decision not covered here.
- Z-02 Tag weak or mixed evidence CONV; never present a convention as a law.
- Z-03 When a request conflicts with a rule, name the rule and what it will cost in one sentence before building, and let the user choose; the choice stands and the deviation is written in DESIGN.md (S-07).

**Meaning**
- M-01 Every border, fill, shadow, radius, divider, color, icon, badge, or animation must say something to the user, or it is removed. Preferences (P-xx) are the stated exception.
- M-02 Containers only where proximity alone cannot group the content.
- M-03 Emphasis (accent, bold, badge) only where something genuinely differs.
- M-04 Icons carry a text label unless the icon is conventional (search, close, menu, back, a sun or moon for the theme, and others used the same way across the web); a conventional icon needs an accessible name, a tooltip and a 44px target, and where space is short (narrow screen, toolbar, dense row) it replaces its label instead of letting the label wrap. An icon that is not conventional keeps its label.
- M-05 Images show the real subject; no unrelated stock illustration.
- M-06 Exactly one deliberate character decision, written down with its reason; everything else quiet.
- M-07 Three concrete details from the subject's own vocabulary, used as content or structure. If they fit any product, revise.
- M-08 Copy and sample data come from the real subject, found by research, not guessed; no generic marketing lines or lorem ipsum; a label like "sample" only where the owner's own facts (name, address, policy) cannot be known.
- M-09 Do not reuse a signature logged for the same style in another project; log yours after the user accepts.
- M-10 Show the product, not the adjectives: no Fast / Secure / Easy icon cards; show the real UI and one concrete result.
- M-11 An item without its image never leaves a hole or a loud box. In a grid of cards the image block stays at the same aspect ratio as the others, in a quiet neutral fill (a skeleton look, no animation) with a small image icon and a short text such as "No photo yet", so every card has the same height and the rows stay level. In a plain list of rows the image column stays, as the same quiet skeleton block with no text and no animation, so the rows stay level and the titles do not jump sideways (owner preference, 2026-11-30). The detail page keeps one honest note. M-05 and M-08 still forbid stock art as a substitute.
- M-12 A listing of products shows each product's own image on its card, so users see what they would get without opening each one, and the detail page shows several views of it (for a car: front, side, rear, interior) in a gallery with thumbnails. A product that really has no image follows M-11.
- M-13 A signature motif is drawn with the platform (a dashed border, a shape in CSS) and repeated at the structural joints (connectors between steps, the edge of a section) with one meaning, in at most five places, so it reads as a system and costs no assets; a motif used once is decoration (M-01). Check what the shape says by itself: a dashed line inside a card or under a panel title reads as a ticket or coupon perforation, so it is used only where the subject really is a path or a sequence.
- M-14 Write the character in two or three concrete words from the product's own world ("calm, exact, a little warm"); clean, modern, sleek, minimal and premium are not allowed, because they describe every template.
- M-15 One icon set, one size and one stroke width across a product, each icon in its text role's color (never its own hue), and one icon box width in every row so the labels start on one line; an icon that adds nothing is dropped, and a category that needs color gets a small status dot.
- M-16 A generated image shows one subject from the product's world in one style for the page, with no text, fake button or logo baked in and its background matched to the page; show the prompt, model and size and ask before running a tool that costs money, save the result into the project's assets, and with no tool leave a plain empty slot of the exact size and give the prompt in the report. Details in `references/generated-visuals.md`.

**Style and consistency**
- S-01 Use `DESIGN.md` if present; otherwise ask the user to choose a style before coding.
- S-02 Write `DESIGN.md` with the style and all tokens.
- S-03 Never mix styles; add any new value to `DESIGN.md` first, with its reason.
- S-04 A style never overrides a STD rule; adjust the value within the style's logic.
- S-05 Map a user's reference to the closest style, confirm with the user, record it; take principles only, never assets.
- S-06 A reference that fits no style becomes a proposal via the Style template; build with the closest style until approved.
- S-07 A style file wins over a visual default (D-01, C-09, T-07, T-09, G-02, D-02, C-12); state the difference in DESIGN.md; a STD rule never loses.

**Preferences** (owner defaults; a chosen style's radius, border, and shadow replace P-02 and P-03). A preference wins over any other rule on the same topic, because it is the owner's own choice (B-08 gives way to P-07, N-14 to P-05); the difference is written in `DESIGN.md` (S-07). Read this list before building a form, a list, a pager, a banner or a hover state.
- P-01 Body text contrast 7:1 to 14:1, ideally 10:1 to 13:1.
- P-02 Radius 4px small items, 8px buttons and containers, 12px max; never pill-everything, never 0-everywhere.
- P-03 At most one subtle shadow level, only for floating elements.
- P-04 (temporary) Hover on navigation links, chips, plain-text buttons and cards is a change of background tint, border or shadow, not an underline. A plain-text button (Clear filters, Reset changes, Use the default) is a button, not a link, so it is never underlined, at rest or on hover. The one exception is the back link ("< Cars"), which is underlined on hover and has no tint. Links inside running text stay underlined at rest (WCAG 1.4.1: a link in a sentence must differ from the text by more than color, and this preference never overrides a standard); the current item of a navigation is marked by weight and a background tint, not an underline (N-02). Back link exception set by the owner on 2026-11-30.
- P-05 (temporary) The pager has clickable page numbers, and the page-size choice (12, 24, 48, 96; default 12, so a card grid of 1, 2, 3 or 4 columns has no half-empty row except on the last page) sits above the list in its header row so a visitor can choose from the start; where the filters are a toggle (a phone or a tablet) it sits in the same row as the Filters button, at the right, so it keeps one place (owner, 2026-12-02). Previous is not shown on the first page and Next is not shown on the last; their empty slots keep the numbers from shifting under the pointer (on a phone the empty slot is not kept, so the last number sits at the right edge when Next is hidden; owner, 2026-12-02). With many pages the numbers are windowed (the first, the last, the current page and its neighbours, with gaps, seven slots in all) and never run from 1 to N; a thousand pages still show seven numbers. The pager sits at the right under the list. On a phone the numbers stay, in a shorter window: the first three pages, a gap, the last page and Next (1 2 3 … 12 ›); in the middle the current page sits between two gaps (1 … 7 … 12), and near the end the last three pages follow one gap (1 … 10 11 12); five pages or fewer show every number. Previous shows when the page is not the first, in the same 44px slot, and "Page 2 of 4" is kept for assistive technology only. Changed by the owner on 2026-12-02: the number boxes look the same on every screen.
- P-06 (temporary) A promotion or campaign banner is the page's highlight and sits at the top of the page, above the search and the list; the page's one fact (U-03) follows it. A notice the user must act on stays content-styled and next to what it concerns (V-09).
- P-07 (temporary) Form and panel actions (Apply filters, Clear filters, Save, Cancel) sit at the right end of their row, the plain secondary first and the primary last (rightmost), in every form and panel of the product, on every screen width; a lone button sits at the right end too, and so does the action of a listing card. Reaffirmed by the owner on 2026-11-30; this wins over the left alignment that B-08 describes for forms.
- P-08 (temporary) A product listing with filters is laid out like this: the type chips, the count and the page size share one row above everything (the chips scroll sideways when short of room, the count and page size stay at the right); below it a vertical filter panel on the left starts level with the first card and does not stick; the cards sit in a grid of 2 columns. Filters that are set show as removable chips in a row above the panel and the cards, so the panel stays level with the first card. On a phone the panel is a collapsed toggle without a card around it that opens a bottom sheet whose primary button names the live count ("Show 13 cars", I-20); the page size sits in the toggle's row, at the right. Selects in the inline panel apply as soon as they change; in the sheet nothing changes until its primary button; numeric fields apply with Enter or the panel's primary button (B-03).
- P-09 A dropdown (select) draws its own arrow, and the arrow sits as far from the right edge as the text sits from the left edge (the field's left padding, 16px), so it never touches the border; the browser's default arrow is switched off (`appearance: none`) and the field keeps room for the arrow on the right. It applies to every select in every project, in forms, filters and the page-size choice. Set by the owner on 2026-11-30 and written down so it is not asked again.
- P-10 Wherever a row, chip, item or menu entry gets a color behind it (hover, selected, current, a tint), the text keeps at least 16px of padding from every colored edge, so the color never touches the text; in a list inside a panel the colored row reaches 16px past the text column (negative margin) so the text stays aligned with the heading above it, and a status label inside the row never shrinks or wraps. The 16px is a measured distance, not a token name (a project's scale may call it space-3 or space-4); when a color state is added, every existing component with a hover, selected or current color is checked for it, not only the new one. Set by the owner on 2026-11-30.
- P-11 Every card and form panel (a car card, the sign-in card, a panel, a tile) has no outline: no colored border at rest or on hover, and none thick; it is lifted from the tinted page by one thin neutral shadow (about 0 1px 3px at 10% in light, stronger in dark) and a lighter surface. A card's only hover change is on its content (the photo zooms), not a border, a lift or a title underline. A border stays where it carries meaning (a field, a table, an error). This is the owner's rule for all cards and wins over P-03 and D-03 for them. Set by the owner on 2026-11-30.
- P-12 Text on a banner or hero that reaches the screen edge keeps at least 24px from every edge of the banner, on a phone too, so it never sits close to the edge of the color behind it (the search card below may keep its own margin). Set by the owner on 2026-11-30.
- P-13 A card or price line does not show when a promotion ends ("Until 2 Dec"); the end of a promotion is told where it matters, at the checkout and in the booking, not on every card. Set by the owner on 2026-11-30.
- P-14 A form field has a hint only when it prevents a mistake the user would otherwise make, and the hint fits on one line in its column; a hint that repeats the label, explains the obvious or lists a format the server checks anyway is cut, and the server's message names the problem when it happens. What a figure means is shown once, as a live result below the fields ("Customers see Rp 3.500.000 a day, or Rp 3.900.000 with a driver"), with a clear gap above it, not as a hint on each field. Set by the owner on 2026-11-30.

**Before designing**
- U-01 State the screen's job and the one decision on it; build hierarchy around it.
- U-02 Reuse existing components, tokens, and patterns first.
- U-03 Lead with the one fact people open the screen for (price, next charge, status, deadline): first, largest, alone.
- U-04 A card or row states the latest fact that matters, not a vanity number or chart.
- U-05 Ask first the choice that changes the price or the availability (for example self-drive or with a driver) in the search form, and show prices that already include it.
- U-06 In a row of metric tiles one tile is the primary (largest number, first) and the others are secondary; same size, same weight and a different icon color on each tile give no hierarchy.
- U-07 Audit the content of a screen block by block against its one job (U-01): a block that repeats a fact shown elsewhere on the page (a headline that repeats the form labels, a price summary beside the prices, a second highlight beside the promotion banner) or explains something that is explained where it matters (a how-it-works block after a list, I-19) is removed, and the removal is written in `DESIGN.md` with its reason.

**Hierarchy and layout**
- V-01 One primary action per screen or section.
- V-02 Importance by size, weight, position, then color; never color alone.
- V-03 Spacing from 4 / 8 / 16 / 24 / 32 / 48 / 64 px only.
- V-04 Gaps inside a group visibly smaller than between groups.
- V-05 Left-align body text, labels, lists; center only short headings or one isolated action.
- V-06 Leave whitespace; do not fill space because it is empty.
- V-07 Same kind of element looks and behaves the same everywhere.
- V-08 Spacing on a 4px base; a padding, margin or gap that is not a multiple of 4 is an error.
- V-09 An important notice (a card or hold about to expire, a failure, a changed price) is styled as content, in the page's own layout and type and next to what it concerns, not as an ad (a bright full-width block, promotional imagery, a banner at the top).
- V-10 Status text about a list (a count, or a range such as "13–24 of 37 cars") sits in the list's header row, aligned to the end, next to the filters or chips, not on a line of its own.
- V-11 White space is for grouping and rest, not for filling a box: when about 60% of a panel, filter bar, card, form or row is empty (two short fields stranded in a wide container, a lone button on a row of its own, a column of fields narrower than the box), the layout has failed even if every gap is on the grid (V-03, V-08). Put the fields of a short form or filter in one row that flexes to fill the width, with their labels, hints and the actions in the same row, narrow the container to its content, or add what the room is for. Check every panel at desktop width: controls and text should cover well over half of its inner area, and a grid never leaves empty cells.
- V-12 The first screen is one composed hero: the page's highlight (a promotion banner) runs the full width flush under the header, with no margin or radius, shown at its full size (capped at about 480px tall), and the primary form (the search) is a card that overlaps its bottom edge by 10 to 20% of the banner's height, with the banner's own controls kept clear above the overlap; with no highlight the form sits on a brand band. Nothing else sits between the header and the form. A rotating banner shows only its dots; it stops on hover and focus, for good after a dot is clicked, and not at all for reduced motion.
- V-13 An app or dashboard keeps real app proportions: a sidebar of about 240 to 280px, fluid content capped near 1440 to 1600px, a header of 56 to 64px, the page as long as its content; it is never shrunk into a narrow centered column (a window drawn on a backdrop stays visibly a window, with desktop proportions inside).

**Typography**
- T-01 At most 2 font families and one fixed type scale.
- T-02 Body at least 16px, line-height about 1.5 (headings 1.2 to 1.3, display down to 1.1); survive WCAG 1.4.12 spacing overrides.
- T-03 Reading lines about 45 to 75 characters, never above 80.
- T-04 No all-caps for body text or labels longer than two words.
- T-05 One ratio for the type scale (for example 1.25: 16, 20, 25, 31, 39), at most five sizes on a screen; base 16px or the style's base, body, helper and table text never below 16px, a badge may use one smaller step.
- T-06 Leading shrinks as size grows: body about 1.5, headings about 1.2, display about 1.1.
- T-07 Two weights only (400 and 600 unless the style file sets another pair).
- T-08 Cap the line on the text (`max-width` in `ch`, about 60 to 75), not on the page; 16px side margin on a phone.
- T-09 One UI sans from the product's own world (not the bare system stack unless DESIGN.md says why) plus at most one more family (a mono for identifiers, or the style's serif); self-hosted, `font-display: swap`, checked with the font blocked.
- T-10 Body text left-aligned, never justified.
- T-11 Make text scannable: descriptive headings, short paragraphs, and the key words at the start of lines, list items and links.
- T-12 Body text is upright, in a common sans or a well made serif; no special "dyslexia" font; text can be enlarged and spaced without breaking the layout.
- T-13 Letter spacing is 0 for text under 16px (slightly positive for small muted text); negative tracking only on display text, about -0.02em from 40px and -0.03em from 56px; Arabic and other joined scripts are always 0.
- T-14 Numbers share one format across a screen (the same grouping, decimals and currency form: not $48,210 beside $124,860.40, nor 07 beside 7) and use tabular figures where they line up.

**Color**
- C-01 One neutral ramp, one hue for the Primary and one for the Accent (C-08), fixed semantic colors; every color a token.
- C-02 Red error/destructive, green success, amber warning; never decorative; always with text or icon.
- C-03 Text 4.5:1 (large 3:1), body 7:1; borders, icons, focus rings 3:1. Measure, never estimate.
- C-04 Dark text on light by default; avoid pure black on pure white and the reverse.
- C-05 The Primary color is the action color: it fills the one primary action of each section (the submit button, the main call to action). The Accent is for small marks and states (check marks, a switch that is on, the selected item, the active navigation entry) and never fills a button; text in the brand hue (links, prices) stays in the Primary hue. Tags, chips and secondary controls stay neutral.
- C-06 Ship a dark theme from the same tokens via `prefers-color-scheme`; recheck C-03 in it.
- C-07 No decorative gradients, glows, glass, or uniform shadows unless M-01 names their meaning.
- C-08 Color works in five roles: Text and Background (two neutrals), Primary (the main action and the main sections; it may fill large areas), Secondary (quieter buttons, info cards, panels, tinted surfaces) and Accent (small marks and states: check marks, switches that are on, the selected and the active item; never a button fill; links and prices stay in the Primary hue). There is no percentage quota. Each hue is a tonal scale of 9 to 12 steps (lightest for surfaces, middle for solid fills, darkest for text), so one hue shows at many lightness levels; a brand with two colors makes the rest as shades of them. Use 3 to 5 colors with their shades and never more than 6 hue families across the product. The audit's `palette` lists each painted color with its area and token, and `hueFamilies` (at most 6); the blur test shows large shapes with one clearly strongest.
- C-09 At most three elements painted with the action color (the Primary role; the token buttons use: `--cta`, else `--primary`), and one of them is the primary action. Seven elements in the action color mean nothing stands out. Count with the audit's `accent` block, not `chromatic`. A section filled with the Primary color (a band, the sidebar) is counted by area in `palette`, not here, and Accent marks are small by definition (C-05) and are not counted here either. A project may name its tokens as it likes (this owner's projects call the Primary button token `--cta` and the Accent token `--brand`); `DESIGN.md` states which token carries which role. A style file with several fixed-role accents (Bauhaus, Neo-Brutalist, Playful, Retro) sets the count per role, at most three each.
- C-10 Tint the neutrals with a few percent of the accent hue.
- C-11 Accent and type personality come from the product's subject, with the reason in DESIGN.md; no library-default color (for example Tailwind blue-600 `#2563EB`, Material purple, Bootstrap blue) and no palette copied from another brand; derive it (start from a color the subject itself uses, then move the hue or saturation away from the default) and record the start.
- C-12 A gradient (only if it means something) interpolates in oklch, has a middle stop if it grays, gets grain, and its text is checked at the weakest point; a style that forbids gradients wins.
- C-13 Placeholders are text: 4.5:1.
- C-14 Solid grays per theme for text and control borders, not black or white at partial opacity.
- C-15 Text on an image sits on a dark scrim, checked on the brightest spot (by hand).
- C-16 Choose the main hue from a written brief (subject, audience, market, mood), tag the evidence for it, and ask a few users of the target market what it means to them; a color's meaning is a hypothesis, not a rule.
- C-17 Lightness follows the scale step: the lightest steps for surfaces, the middle steps for solid fills, the darkest for text; chroma is low at both ends and highest in the middle. A large solid area (a Primary section) is allowed, and the text on it is measured (C-03).
- C-18 Build every ramp by tone in a perceptual space (oklch or HCT) clamped to the gamut, and deliver a palette as roles with the measured contrast of each pair, never as a row of swatches; the dark theme uses the same hues.
- C-19 A harmony scheme is a generator and never the reason for a palette. From the base hue (C-11) make three or four candidates from these schemes: monochromatic, analogous, complementary, split-complementary, double-split-complementary, triadic, square, rectangle, compound, achromatic (use one, or mix colors from several). Apply each candidate to the real screen, let the user choose, and write the scheme and why in `DESIGN.md`. Every candidate is measured (C-03, C-18, C-20).
- C-20 Never separate states by hue alone: states differ in lightness too and carry an icon or a word; check red against green with a color-vision-deficiency simulation.
- C-21 Use the conventional meanings for state (C-02) and treat brand meanings (blue for trust, red for excitement) as conventions to check against the market, not as laws.
- C-22 Start a palette from `references/color.md` (a hue family per product type with measured contrast) or from the subject's own color, shift the hue, generate candidates by C-19, and write the start, the shift and the chosen scheme in `DESIGN.md`; a starting palette is never shipped as it is.
- C-23 Category colors for charts and legends: at most eight hues, different in lightness as well as hue, labelled directly, each hue matching the color people already attach to the word, and stable across the product (the Okabe and Ito set is a safe default).
- C-24 A texture, pattern or image behind content is a style decision. It is chosen from the chosen style's row in `references/backgrounds.md`, written in `DESIGN.md` with its reason, used on one region only (the hero, an empty state or a page edge), never directly behind body text, a form or a table, and checked at its lightest and darkest point under any text in both themes. A flat page with a clear hierarchy is not a defect.
- C-25 Each screen has one expressive zone where the Primary color, a photo graded to the brand hue, a pattern (C-24) or display type is used at full strength: the search band of a storefront, the sign-in panel, an empty state, a report header. It marks where the screen's one decision starts (U-01), is written in `DESIGN.md` with its purpose, holds the M-06 signature, keeps its text measured (C-03, C-15), and fields and tables sit on a neutral surface inside or below it, never directly on a pattern.
- C-26 The palette fits the subject: check it against the real photos, product colors (car paint, signage) and the brand identity on the page; a hue that clashes with every photo is changed or the photos are graded to it. Contrast is read in three bands: below 4.5 fails, 4.5 to 7 passes AA, 7 or more passes AAA (body text aims for 7, P-01); the Accent is a graphical component and is measured at 3:1 against the Background and the Secondary.

**Accessibility**
- A-01 Everything works by keyboard; focus order follows reading order; focus always visible, never hidden.
- A-02 Every control at least 44x44 px (floor 24x24 with spacing), including links in list rows, cards, tables, and navigation. Only a link inside a sentence of running text is exempt. A link placed after the text of its row is still a control.
- A-03 Every input has a visible label; a placeholder is never the label.
- A-04 Meaningful images get `alt`, decorative ones `alt=""`; icon-only controls get an accessible name.
- A-05 Semantic HTML before ARIA; status messages in a live region.
- A-06 Respect `prefers-reduced-motion`; nothing flashes over 3 times a second; auto-motion over 5 s can be paused. Under reduced motion replace movement with a fade or an instant change: reduce, not remove.
- A-07 Reflow at 320 px with no horizontal scroll; never block zoom.

**Shape and depth**
- D-01 Soft shadows (when the style has them) are a named scale of two levels (a third only if the style asks): two layers each, tinted neutral at about 8%, never pure black at 25%, light from above (x = 0, y > 0); a style's own shadow rule replaces this.
- D-02 Nested radius: outer = inner + padding; only where the inner shape is near the corner; the style's radius scale wins; record when waived.
- D-03 Dense data screens get structure from 1px low-contrast borders and surface steps, not shadows; shadows only for floating layers.
- D-04 Corners are squircles: set `corner-shape: squircle` on every element that has a `border-radius` (cards, buttons, inputs, chips, dialogs, images in a card) inside `@supports (corner-shape: squircle)`, and keep the plain `border-radius` from the style's scale as the baseline for browsers without it. One radius token and one shape token for the whole product (V-07); a circle or a pill (avatar, switch track) stays round; nested radius follows D-02 and is measured on the same shape. The audit's `corners` counts the elements with a radius that are not squircles.
- D-05 In a dark theme a card or panel is a lighter step than the page (measure about 1.45:1 against it, between 1.3:1 and 1.5:1, with text still at 7:1 and field borders at 3:1) and keeps a one pixel light edge on its top (`inset 0 1px 0` white at about 7%); a dark shadow alone does not lift a card off a near-black page, so never rely on it.

**Interaction and states**
- I-01 Distinct hover, focus, active, and disabled states.
- I-02 Respond within 0.1 s; show work over 1 s, progress over 10 s; disable the trigger while it runs.
- I-03 Every data view has empty (why + next action), loading, and error (what failed + fix) states.
- I-04 Destructive actions need confirmation or undo; the confirm button names the action.
- I-05 Never clear typed input after an error; never ask for the same information twice.
- I-06 Motion only for state change or spatial relation, user-triggered, about 100 ms for feedback, 200 to 300 ms for a panel or dialog, never over 500 ms, no loops.
- I-07 Skeleton that matches the real layout for data views; a spinner only inside a button or for an unknown shape; no looping shimmer under reduced motion.
- I-08 Optimistic updates only for safe, undoable actions; never for payments or deletes.
- I-09 An optimistic change shows as pending and rolls back with a one-tap retry on failure.
- I-10 Warn before it fails (expiring card, quota, hold), at the place and with the action that fixes it.
- I-11 Show the consequence in numbers before the confirm button.
- I-12 A review screen (who, how much, fee, when) before anything irreversible; then a status timeline with the current step marked.
- I-13 Hover and press respond in about 80 ms, transitions end within 150 ms, no overshoot in utility screens.
- I-14 A modal, drawer or popover dims the page behind it (a scrim) so the content in focus is the figure; the dialog keeps full contrast and the page behind falls to about 3:1 or below.
- I-15 A multi-step flow shows all its steps joined by a line, finished steps marked done and the current one marked.
- I-16 A checkout or booking flow is a focused flow: global navigation shrinks to the logo and a way out, and nothing promotional sits between the user and the pay button.
- I-17 On a small screen the total and the one primary button stay in view (a bar fixed to the bottom of the screen) and the breakdown is one tap away.
- I-18 Nothing interrupts before the user has acted: no modal, guided tour, banner or permission prompt on arrival; ask for notifications only after a relevant action.
- I-19 Teach in context, not up front: no tutorial or tour before the first action; empty states and inline hints carry the guidance, and any tour can be skipped and never blocks the page.
- I-20 A button that commits a result names the figure it commits: "Pay Rp 1.200.000", "Show 9 cars"; on a filter panel the number updates live as choices change and reaches zero before a dead end is submitted.
- I-21 Put the fastest path above the fields: a wallet or saved payment, recent searches and nearby places come first, so one tap replaces typing; the empty state of a search is a list, not a blank box.
- I-22 A multi-step input on a small screen shows one task at a time, and each finished step folds into one line (label and chosen value) that reopens on tap, so the current step is the only open one.
- I-23 A promotion code field is optional and plain: a labelled field with an apply button under the rental choices, never a prompt or pop-up before the user has chosen; the outcome is said in words next to the field (applied, not used because a bigger discount already applies, or the exact reason it was refused), the discount is its own line with a minus sign before the total, and the number the server returns replaces any estimate once it arrives. A sale shows its real end as a date and time, not a ticking timer (W-05).
- I-24 A page that holds a pending action (pay before the hold ends) opens with the identity of the thing (its photo, name, dates and status in one card), and puts the action card with the time left and the amount right after it on a phone and beside it, sticky, on a desktop; the details and the history come after, and the card's own secondary action (cancel) sits in it, before the primary action, at the right end (P-07).
- I-25 Motion transitions name their properties (color, background, border, opacity, transform), never `transition: all`; never animate width, height, top, left, margins or large blurs; no scale-on-hover on cards; one easing curve and a few durations per product, and at most one entrance on load (a short fade and rise with a small stagger, not every card from another side).

**Forms**
- F-01 One column, label above input, related fields grouped under a heading.
- F-02 Mark required and optional fields in text.
- F-03 Validate on blur and on submit with a specific message next to the field; not while typing.
- F-04 Correct input `type` and `autocomplete`.
- F-05 Submit button names the outcome.
- F-06 Fields side by side in a row share one top edge and one height. Helper text goes below the whole row or in a slot every field in the row has, never inside one field where it pushes that field's input out of line. Measured: `rowMisaligned` in the audit must be empty.
- F-07 Inputs 44px tall with 16px text (smaller text makes iOS zoom).
- F-08 Input border 3:1 at rest; error turns the border red after blur, message linked by `aria-describedby`.
- F-09 Fill in what the system already knows (a lookup from a postcode, saved details, defaults, autofill) and count the keystrokes before and after; a field the user types that the system could supply is a defect.
- F-10 A submit or search that cannot proceed says why next to the control and moves focus to the cause; it never does nothing silently.
- F-11 A select keeps its arrow clear of the border. Remove the native arrow (`appearance: none`), draw one chevron in `currentColor` (a bordered pseudo-element on a wrapper, `pointer-events: none` so the whole control still opens) at least 16px from the edge, and give the select enough right padding that the text never runs under it. Check it in both themes.
- F-12 A submit button never moves: error messages go in space reserved under their field or in one summary that links to each field, and on a long form the button sits in a fixed bar.
- F-13 Style the autofilled state (`:autofill`): a filled field keeps the theme's surface and text tokens, text stays at 4.5:1 (C-03) and the label stays visible.
- F-14 A digit code or identifier (verification code, postal code, card, phone) is `type="text"` with `inputmode="numeric"` (or `tel`), a `pattern` and the right `autocomplete` (for example `one-time-code`), never `type="number"`.
- F-15 A screen whose one job is to type something (a note, a search, a new record) opens with focus in its first field, with no extra "Create" step before typing; the hint sits in the field (placeholder color, 4.5:1, C-13) and goes on the first key. On a phone only when the keyboard does not hide the page.
- F-16 A date field opens its calendar on a click anywhere in the input, not only on an icon; a rental or stay is chosen as one range in one calendar (the first click sets the start, the second the end), with past days and days that cannot be booked disabled, the range tinted, a line naming the chosen days, and the month with most free days shown first. Typing the date stays possible, Escape closes the calendar, and on a touch screen the native picker is used.
- F-17 A form that fails validation (on the client or from the server) shows the message under the field that caused it, scrolls that field to the middle of the screen and puts the cursor in it (so the keyboard opens on a phone) in the same moment; a problem with no field of its own (a rule across fields, a network failure) goes in a result dialog. Never leave the message at the top of a long form for the user to scroll to.
- F-18 The result of a save, create, upload or delete is a centered, dimmed-page dialog with an icon, a one-line title ("Done", "Could not save"), the specific message and one button, in every create, edit and delete flow; a failure names each field and why. Not a banner at the top of the page, where a click at the bottom never shows it.

**Buttons**
- B-01 Hit area 44x44 even if the painted button is smaller; the padding belongs to the element.
- B-02 Label is verb plus object ("Create workspace"), never "Submit" or "OK".
- B-03 One filled primary per section: every form or panel with its own submit (a search card, a filter panel, a dialog) has one, and that submit is the filled button even when the page has another primary elsewhere; the secondary action in that section (Clear, Cancel) is an outline or plain text, and a section's submit is never demoted to plain text because the page already has a primary.
- B-04 Loading keeps the button width, disables it, and one click sends one request.
- B-05 Focus is a 2px accent outline (text color if the accent is under 3:1) with 2px offset; a border shade change alone does not count.
- B-06 A disabled control says why, next to it or by `aria-describedby`.
- B-07 Secondary actions of a card or row go behind one overflow menu; at most one visible action.
- B-08 Where a form's actions sit (unless the owner preference P-07 is in force, which is the default for this owner's projects and then wins, so read P-07 first): in a form or panel inside the page flow, align the actions with the left edge of the fields (primary first, then the plain secondary), which is where eye-tracking and survey-form work say people look for the button; in a dialog, sheet or step footer, right-align them with the primary farthest right. Use one order across the product; a placement chosen by the owner (P-07) is applied everywhere and written in DESIGN.md.

**Status badges**
- G-01 Four hues, four meanings: success, warning, danger, neutral (info uses neutral).
- G-02 Tint (about 12%) with stronger text of the same hue, not a solid fill (unless the style defines flat status fills).
- G-03 One icon per status beside its word; never color alone.
- G-04 Label the state ("Paid", "Failed"), not the action.
- G-05 The badge is never larger or heavier than the item name.
- G-06 Dense lists: a small colored dot plus one word for status.
- G-07 A transaction row carries who or what, how much, and which way (+ or -, not only color).
- G-08 A count or meta value is quiet text (often mono and muted), not a glowing pill; a keyboard shortcut is a small keycap; a stat card is a label, a figure and its change, with no sparkline, tally or icon added to fill it.

**Tables and lists**
- L-01 Numbers right-aligned with tabular figures, text left-aligned.
- L-02 One hairline between rows plus hover; no zebra unless about 12 columns or more.
- L-03 Row height is a decision: 44px default with controls, opt-in compact (32px, controls 24px or more) and comfortable (about 56px).
- L-04 An empty cell shows a dash; truncate to one line with the full text on hover and focus; numbers and IDs never truncate.
- L-05 Row actions reveal on hover and focus (kebab on touch); no permanent icon column; sort arrow only on the active column.
- L-06 A horizontal list or carousel lets the next card peek (about a third visible) so the swipe is implied; cards that fit exactly hide that more exists.
- L-07 Charts have a hierarchy: one main chart is the biggest thing on the screen and any other data block is different in kind (a ranked list with thin bars, a short table), never a second chart of the same size; the thing that matters (the current month, the tracked line) gets the accent and the rest sits in neutral steps; the type fits the data (trend line, comparison bars, share as one stacked bar or a list, a goal as a progress bar); grid and labels are muted and direct; no rainbow bars inside one series, no glow, and a placeholder chart is replaced by data that says something.
- L-08 An action that changes one row (edit, delete) is never reachable only through a selection: every row ends in a ⋮ menu (or its actions in view on a phone) with a named item per action, and the menu column stays in view when the table scrolls sideways; checkbox selection is an addition for acting on many rows, and the single and the bulk path share one confirmation.

**Navigation**
- N-01 Choice sets hold only what the task needs; group or collapse beyond about 5 to 7 (CONV number; working memory holds about 4 chunks).
- N-02 User always knows where they are: active state, page title, breadcrumbs when deep.
- N-03 Follow conventions users already know.
- N-04 Every link and button does something real; unbuilt features removed or labelled.
- N-05 Toolbars: 3 to 5 daily tools, one accent, a word on every icon (except universal ones), rare tools behind "More", grouped by job, shortcuts for experts.
- N-06 Dense apps: shortcuts shown beside actions and one command palette that reaches every action.
- N-07 Where the user chooses between alternatives (plans, car types, options), show about three to five up front with the recommended one marked and the rest behind one "more" control.
- N-08 Navigation holds destinations, not commands: a command such as Sign out lives in the account area (or an account menu), not in the row of destination links, and a button never takes the look of a link beside real links.
- N-09 The header has two groups with a wider gap between them than inside them: destinations next to the brand, and tools (language, theme) then the account at the far right, the account last; the order is the same on every page.
- N-10 On a phone the header is the brand plus one row of navigation: what does not fit becomes a conventional icon (M-04) or moves to the footer; a hidden label stays visible to assistive tech, and an icon-only current item gets a non-text mark that is not an underline (a background tint or a 2px bar, P-04). Measure the rows at 375 and 320px.
- N-11 A language switch shows the other language's own name or its short code, keeps the choice (cookie or address), sets the page's lang attribute, and sits in the header only when there is room, otherwise in the footer.
- N-12 A header sticks only where the screen has height to spare (desktop width, about 1024px and up): a solid surface, no transparency over page content, and `scroll-padding-top` equal to its height so focus and anchors are never hidden under it; on a phone it scrolls away.
- N-13 On a phone, 3 to 5 top-level destinations live in a bottom tab bar (icon plus word, the current one marked by more than color, safe-area padding, content never hidden under it); it is left out of task pages (detail, checkout, forms), which carry their own way back; beyond 5 destinations, a last tab opens a drawer.
- N-14 Paging a long list: show the range ("13–24 of 37", V-10), keep the page in the address, and move the view to the top of the results after a page change, below any sticky header (N-12). Filters, the type chips and a sort come first, because they shorten the list more than paging does. The page size and the look of the pager are the owner's temporary preference, P-05.

**Copy**
- W-01 User's words, plain language, active voice, sentence case.
- W-02 Buttons are verbs naming the result; one action keeps one name.
- W-03 Errors never blame, never show raw codes; state cause and fix.
- W-04 Nothing is stated as fact that was not checked: a number, price, policy, rating, testimonial or person comes from the product's data or code or from a source you read. A page the product needs (help, FAQ, terms, descriptions) is not left empty because the facts are unknown: research first, write from what you found, record the sources, and mark as sample what the owner must confirm. No decorative emoji.
- W-05 No fake urgency: countdowns only for real deadlines (and no reset on reload), "only N left" only if true, discounts only against the 30-day lowest price.
- W-06 Headline and lead say what the product does for whom, in concrete words; no adjective slogans.
- W-07 Proof is a named quote with a result and its unit; no unverifiable "trusted by N"; if there is none, leave it out.
- W-08 Costs that are not in the price (paid to a third party on the spot, a deposit, fuel, a driver's meal) are stated in their own block before the commit button, with the amount when it is known.
- W-09 Copy is concise, scannable and objective: about half the words, headings and lists, and facts instead of promotion.
- W-10 Short strings (headings, labels, buttons, captions) have no trailing period; paragraphs of several sentences keep theirs. No exclamation marks in interface text, and no greeting headline ("Welcome back, Dina!"): the title names the context, such as the page or the period.
- W-11 A change states what it is compared with ("+12% vs last month", "3 fewer than last week"), and hype words (supercharge, seamless, unlock, magic, revolutionize, game-changing, "AI-powered" on everything) are replaced by what the thing does.

**Right to left**
- X-01 A right-to-left screen sets `dir="rtl"` and `lang` on the root, uses logical properties, mirrors the layout and only directional icons, fills progress from the right, and isolates mixed text (`<bdi>`, signed numbers in `<bdi dir="ltr">`). Details in `references/rtl.md`.
- X-02 On a right-to-left screen: a family drawn for the script with real weights, letter spacing 0, no italic, body 15 to 17px (never below 16px where T-05 applies) at line height 1.6 to 1.8, one digit system formatted with `Intl.NumberFormat`, the script's own punctuation, one register of copy, and scripture copied exactly from a verified source with no effect on it.

**Responsive and performance**
- R-01 Smallest screen first; test at 320, 768, 1280 px.
- R-02 Images, video, embeds have dimensions or `aspect-ratio`; lazy-load only below the fold.
- R-03 No render-blocking third-party scripts.
- R-04 On a phone, the primary action sits in the lower half within thumb reach, fixed bars and sheets add the safe-area inset (`env(safe-area-inset-bottom)`) so nothing hides under the home bar, and an input never triggers page zoom (16px text, F-07).

## Tells of slop (check these before showing the work)

These are what the rules above are meant to catch. If the screen shows one, fix it before reporting.

- Many colors at the same weight: a blue band, an orange block, blue chips, blue prices and a coloured button all on one screen (C-08, C-09). Run the blur test.
- A gray that has no relation to the accent (C-10).
- Six or seven font sizes, three weights, or one line-height for every size (T-05, T-06, T-07).
- Three shadow levels, or the same radius on a card and on the controls inside it (D-01, D-02).
- A status shown only as a colored word, or as a solid filled pill (G-02, G-03).
- A button that says "Submit", changes width while loading, or goes grey with no reason (B-02, B-04, B-06).
- A focus change that is only a darker border (B-05).
- A bare "Loading..." line where a skeleton of the real layout belongs (I-07).
- A first screen where the one fact people came for is not first (U-03).
- Padding of 5, 13 or 19px; body text of 13 or 14px (V-08, T-05).
- Invented promotions, ratings, "from" prices or badges the data does not have; or a needed page left empty or generic instead of researched (W-04, M-08).
- A default system-font stack with no reason written down, or a font that does not load (T-09).
- A shadow of pure black at 25% in one layer (D-01).
- A countdown, "only 3 left" or a "50% off" that the data does not back (W-05).
- A card with a vanity chart and no latest fact; a toolbar of twelve equal icons (U-04, N-05).
- Justified body text; a gray placeholder near 2:1 (T-10, C-13).
- A headline of adjectives ("Supercharge your workflow"), Fast / Secure / Easy icon cards, or "trusted by 10,000+ users" with no source (W-06, M-10, W-07).
- A decorative gradient blob behind the hero instead of color on the product (C-07, C-09).
- Two equal buttons side by side, or a purple-to-pink gradient on a button (B-03, C-12).
- A form or panel whose submit is plain text or outlined because another section of the page already has a filled primary (B-03).
- A table with zebra stripes, centered numbers, blank cells, wrapping rows or a permanent column of icons (L-01 to L-05).
- A notice the user must see that looks like an ad, or a card carousel whose cards fit exactly with no peek (V-09, L-06).
- A pill badge or a sparkle above the headline ("✨ Introducing 2.0"), a greeting headline, an exclamation mark, a trailing period on a button (W-10); a change with no reference (W-11).
- Sparklines, tallies or mini bars filling every stat card, or two equal charts side by side (G-08, L-07).
- `transition: all`, a card that scales on hover, or an animated width or margin (I-25).
- A removed decoration replaced by another trend (glass, grain, noise, neon, a bento grid) instead of by hierarchy (M-01, C-07).
- Icons of several sizes and strokes, or one that sits off the label column (M-15).
- A page with no color but the buttons: white page, white cards and one small action color, so the Primary has no section and the brand has no zone (C-08, C-25).
- More than six hue families on a product, or a color used at one size everywhere (C-08).
- The brand color scattered over many small things (chips, prices, icons) instead of one zone (C-08, C-25).
- A popup, tour or permission prompt before the user has done anything; a search that does nothing and says nothing (I-18, F-10).

## Delivery gate (run before saying the work is done)

Self-reported answers are not accepted. MEASURE items are checked by running `scripts/audit.js` in the rendered page, in every theme the page ships, at normal width and at 320 px; report the numbers it returns. Set `window.__auditThemes = ['light', 'dark']` before running to measure both themes in one call: the script sets `data-theme` on the root element, switches transitions off while it measures (a transition still running makes a false contrast failure), and restores the theme. A page you cannot reach (it needs a sign-in, for example) is written as "not measured" with the reason, never skipped silently. It ignores background images, so text over images needs a manual darkest and lightest check. Compare its `inventory` with `DESIGN.md` for S-03. Without a browser, mark the item "not measured".

Answer each item yes, no, or not measured. Fix every no, or state why it is accepted.

- [ ] `DESIGN.md` exists with the chosen style and its tokens (S-01, S-02)
- [ ] MEASURE: `accent` shows three or fewer elements painted with the action color and one is the primary action; `palette.hueFamilies` is 6 or fewer; `contrast.bands` shows no text below 4.5 and body text in the 7 band; the screen has one expressive zone named in `DESIGN.md`; the palette was checked against the real photos (C-08, C-09, C-25, C-26)
- [ ] Every visual device has a stated purpose (M-01, M-02, C-07)
- [ ] Emphasis is scarce: one primary action, accent limited to its roles (V-01, M-03, C-05)
- [ ] One written signature with its reason, not reused from the log for the same style (M-06, M-09)
- [ ] Three subject-specific details used (M-07)
- [ ] Copy and examples from the real subject, no generic filler (M-08)
- [ ] Text has informative headings, short paragraphs and no promotional padding, and help is taught in context, not in a first-run tour (T-11, W-09, I-19)
- [ ] Every non-obvious decision has a reason and evidence tag (Z-01)
- [ ] Spacing and type use the defined scales (V-03, T-01)
- [ ] MEASURE: all text passes C-03, body text 7:1 and inside P-01, in every theme (C-03, C-06, P-01)
- [ ] Preferences applied unless a style overrides them (P-02, P-03)
- [ ] MEASURE: every control at least 44x44 px; a self-reported "not a standalone control" is not accepted, only the audit's number (A-02)
- [ ] MEASURE: no horizontal scroll at 320 px on every page (A-07, R-01)
- [ ] Keyboard usable, focus visible and not obscured, labels present (A-01, A-03)
- [ ] MEASURE: press Tab in the browser, then run the audit: `focusRing.measured` is above 0 and `focusRing.none` and `focusRing.lowContrast` are empty (a focus call from a script does not count as keyboard focus) (A-01, B-05)
- [ ] Hover, focus, active, disabled, loading, empty, and error states exist (I-01, I-02, I-03)
- [ ] Destructive actions confirmed or undoable; input never lost (I-04, I-05)
- [ ] Forms validate on blur with specific messages (F-03)
- [ ] MEASURE: `rowMisaligned` is empty, so inputs in one row share a top edge (F-06)
- [ ] The palette has a written brief, a starting hue with its source and shift, roles with measured pairs in both themes, and no state or series told apart by hue alone (C-16, C-18, C-20, C-22)
- [ ] MEASURE: `accent` shows three or fewer elements painted with the action color and one is the primary action; `palette.hueFamilies` is 6 or fewer and the painted colors in `palette.colors` are explained by the roles in `DESIGN.md`; the blur test shows large shapes with one clearly strongest (C-08, C-09, C-10)
- [ ] MEASURE: at most five distinct `fontSizes` and two `weights` on the screen; `headingLeading` shows headings tighter than body (T-05, T-06, T-07)
- [ ] MEASURE: `offGrid` is empty (V-08)
- [ ] MEASURE: `shadows` has at most two levels, or the style file allows a third (D-01), and `shadowedStatic` is empty: only a floating element (a popover, a dialog, a card laid over another block, a sticky card) has a shadow (D-03); radii nested as outer = inner + padding where shapes sit in shapes (D-02)
- [ ] MEASURE: `inputsSmallText` and `disabledWithoutReason` are empty (F-07, B-06)
- [ ] Buttons: verb plus object labels, one filled primary per section (each form or panel with its own submit), loading keeps width and sends one request, focus is a ring (B-02 to B-05); statuses are tinted, carry an icon and a state word (G-01 to G-05)
- [ ] Data views load with a skeleton of the real layout, optimistic updates only for safe actions, consequences shown before confirm (I-07, I-08, I-11)
- [ ] The first screen leads with the one fact people came for (U-03)
- [ ] MEASURE: `placeholderLowContrast` is empty, `alphaTextColors` is 0, `shadowIssues` shows no single-layer or pure-black shadow, `justified` is 0, and `onlyDefaultFonts` is false or explained in DESIGN.md (C-13, C-14, D-01, T-10, T-09)
- [ ] No countdown, scarcity or discount that the data does not back (W-05); irreversible actions have a review screen and a status timeline (I-12)
- [ ] MEASURE: for any table, `tableNumbersNotRight`, `tableNumbersNotTabular`, `tableEmptyCells` are 0 and `tableZebra` is false unless the table is about 12 columns wide (L-01, L-02, L-04)
- [ ] No adjective headline, generic icon feature cards or unsourced "trusted by N" claim; the page shows the real product (W-06, W-07, M-10)
- [ ] No dead links, no fake data, no decorative emoji (N-04, W-04)
- [ ] Choice sets scannable, grouped when large (N-01); a short default set with the recommended one marked (N-07)
- [ ] Carousels let the next card peek, dialogs dim the page behind, important notices are not styled as ads, flows show connected steps, forms fill in what is known (L-06, I-14, V-09, I-15, F-09)
- [ ] The choice that changes price or availability is asked first; checkout is a focused flow with a fixed total and button on a small screen; costs outside the price are stated before the commit button; nothing interrupts on arrival; a blocked submit says why (U-05, I-16, I-17, W-08, I-18, F-10, F-17, F-18); the nav row holds destinations only (N-08); the header is grouped, one row at 375px, and its language switch is named and remembered (N-09, N-10, N-11); the header sticks only at desktop width with scroll padding (N-12); on a phone 3 to 5 destinations sit in a bottom tab bar that task pages leave out (N-13)
- [ ] Copy plain, action-named, consistent; no trailing period on short strings, no exclamation, no greeting; changes name what they compare to (W-01, W-02, W-03, W-10, W-11)
- [ ] Transitions name their properties, charts have one main chart with one accent, icons share one size and stroke, numbers share one format (I-25, L-07, M-15, T-14)

Report the gate result to the user as a short list, naming any item that failed or was not verified.
