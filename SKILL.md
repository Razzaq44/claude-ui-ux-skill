---
name: ui-ux-rules
description: Mandatory, evidence-backed UI/UX rules for any interface work. Use whenever building, editing, or reviewing a web page, web app, dashboard, form, component, or any screen. Asks the user to pick one design style per project (stored in DESIGN.md) and enforces it consistently. Every rule carries its reason and source. Covers meaning of visual elements, hierarchy, typography, color, accessibility, interaction states, forms, navigation, copy, and a measured delivery gate.
---
# ui-ux-rules

Every rule below is MANDATORY. Break one only when the user explicitly asks, and state the deviation in one line. Where the project already has a design system, follow it and still apply every rule it does not contradict.

This file is the working checklist. The reason and source for every rule ID is in `references/rules.md`; read the relevant section there when a rule is unclear, when you need to justify a decision (Z-01), or before deviating. Style presets: `references/styles.md` is a short index; read only the file of the chosen style in `references/styles/`. Citations: `references/sources.md`. Measuring script: `scripts/audit.js`.

Evidence tags: STD standard (WCAG 2.2), EMP study, THEORY established theory, PRA practitioner research, CONV convention (yields to project style).

## Workflow

Quick mode (Q-01) shrinks steps 2 to 5 for a small change to an existing screen; read it first.

1. **Style** (S-01..S-06). Read `DESIGN.md` at the project root. If it names a style or "existing", use it. Otherwise read the short index `references/styles.md`, show the user the gallery (`assets/gallery.html` in this skill folder; open it in a browser, or tell the user to) and ask with AskUserQuestion: first the family (Clean and functional, Typographic and formal, Warm and natural, Bold and expressive), then the style. After the choice, read only that style's file in `references/styles/`. If the user gives a reference (URL, screenshot, video), report observed traits and the closest style, and let them confirm (S-05).
2. **Plan**. Write the screen's job and its one decision (U-01). Write three subject-specific details (M-07). Read `references/signatures-log.md`, then pick one signature decision with its reason (M-06, M-09).
3. **DESIGN.md** (S-02). Record style, roots, tokens (fonts, colors with measured contrast per theme, radius, border, shadow, spacing, motion), the signature, and the M-07 details. Every value in code comes from here (S-03).
4. **Build** with the rules below.
5. **Gate**. Run `scripts/audit.js` in the rendered page and answer the delivery gate. Report the numbers. Then run the blur test (C-08: `document.body.style.filter = 'blur(6px)'`, take a screenshot, expect three flat tonal zones) and read the "Tells of slop" list against the screen. A screen that passes contrast and size but fails the accent count or the blur test is not done.

## Rules (one line each; reasons in references/rules.md)

**Quick mode**
- Q-01 A small change (one component or a few lines of an existing screen, in a project that already has `DESIGN.md`, no new screen and no new kind of component) skips the plan, the style file, and the full gate. Rules S-03 and all STD rules still apply. Run `scripts/audit.js` on the changed page in the affected theme(s) and report only the numbers the change could move: contrast for color changes, control size for size changes, overflow for layout changes, `rowMisaligned` for form rows, and the `inventory` for any new value. A new screen, a new component kind, a new value, or no `DESIGN.md` means the full workflow. When unsure, use the full workflow.

**Rule zero**
- Z-01 Write a one-line reason and evidence tag for every design decision not covered here.
- Z-02 Tag weak or mixed evidence CONV; never present a convention as a law.

**Meaning**
- M-01 Every border, fill, shadow, radius, divider, color, icon, badge, or animation must say something to the user, or it is removed. Preferences (P-xx) are the stated exception.
- M-02 Containers only where proximity alone cannot group the content.
- M-03 Emphasis (accent, bold, badge) only where something genuinely differs.
- M-04 Icons carry a text label unless universally known, and always an accessible name.
- M-05 Images show the real subject; no unrelated stock illustration.
- M-06 Exactly one deliberate character decision, written down with its reason; everything else quiet.
- M-07 Three concrete details from the subject's own vocabulary, used as content or structure. If they fit any product, revise.
- M-08 Copy and sample data come from the real subject; no generic marketing lines or lorem ipsum; label honest placeholders.
- M-09 Do not reuse a signature logged for the same style in another project; log yours after the user accepts.
- M-10 Show the product, not the adjectives: no Fast / Secure / Easy icon cards; show the real UI and one concrete result.

**Style and consistency**
- S-01 Use `DESIGN.md` if present; otherwise ask the user to choose a style before coding.
- S-02 Write `DESIGN.md` with the style and all tokens.
- S-03 Never mix styles; add any new value to `DESIGN.md` first, with its reason.
- S-04 A style never overrides a STD rule; adjust the value within the style's logic.
- S-05 Map a user's reference to the closest style, confirm with the user, record it; take principles only, never assets.
- S-06 A reference that fits no style becomes a proposal via the Style template; build with the closest style until approved.
- S-07 A style file wins over a visual default (D-01, C-09, T-07, T-09, G-02, D-02, C-12); state the difference in DESIGN.md; a STD rule never loses.

**Preferences** (owner defaults; a chosen style's radius, border, and shadow replace P-02 and P-03)
- P-01 Body text contrast 7:1 to 14:1, ideally 10:1 to 13:1.
- P-02 Radius 4px small items, 8px buttons and containers, 12px max; never pill-everything, never 0-everywhere.
- P-03 At most one subtle shadow level, only for floating elements.

**Before designing**
- U-01 State the screen's job and the one decision on it; build hierarchy around it.
- U-02 Reuse existing components, tokens, and patterns first.
- U-03 Lead with the one fact people open the screen for (price, next charge, status, deadline): first, largest, alone.
- U-04 A card or row states the latest fact that matters, not a vanity number or chart.

**Hierarchy and layout**
- V-01 One primary action per screen or section.
- V-02 Importance by size, weight, position, then color; never color alone.
- V-03 Spacing from 4 / 8 / 16 / 24 / 32 / 48 / 64 px only.
- V-04 Gaps inside a group visibly smaller than between groups.
- V-05 Left-align body text, labels, lists; center only short headings or one isolated action.
- V-06 Leave whitespace; do not fill space because it is empty.
- V-07 Same kind of element looks and behaves the same everywhere.
- V-08 Spacing on a 4px base; a padding, margin or gap that is not a multiple of 4 is an error.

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

**Color**
- C-01 One neutral ramp, one accent, fixed semantic colors; every color a token.
- C-02 Red error/destructive, green success, amber warning; never decorative; always with text or icon.
- C-03 Text 4.5:1 (large 3:1), body 7:1; borders, icons, focus rings 3:1. Measure, never estimate.
- C-04 Dark text on light by default; avoid pure black on pure white and the reverse.
- C-05 Accent for the primary action plus at most one other role.
- C-06 Ship a dark theme from the same tokens via `prefers-color-scheme`; recheck C-03 in it.
- C-07 No decorative gradients, glows, glass, or uniform shadows unless M-01 names their meaning.
- C-08 Proportion about 60% neutral, 30% secondary surface, 10% accent; blur test shows three flat zones.
- C-09 At most three accent-colored elements on a screen, one of them the primary action (per role in styles with several accents).
- C-10 Tint the neutrals with a few percent of the accent hue.
- C-11 Accent and type personality come from the product's subject, with the reason in DESIGN.md; no default blue and no palette copied from another brand.
- C-12 A gradient (only if it means something) interpolates in oklch, has a middle stop if it grays, gets grain, and its text is checked at the weakest point; a style that forbids gradients wins.
- C-13 Placeholders are text: 4.5:1.
- C-14 Solid grays per theme for text and control borders, not black or white at partial opacity.
- C-15 Text on an image sits on a dark scrim, checked on the brightest spot (by hand).

**Accessibility**
- A-01 Everything works by keyboard; focus order follows reading order; focus always visible, never hidden.
- A-02 Every control at least 44x44 px (floor 24x24 with spacing), including links in list rows, cards, tables, and navigation. Only a link inside a sentence of running text is exempt. A link placed after the text of its row is still a control.
- A-03 Every input has a visible label; a placeholder is never the label.
- A-04 Meaningful images get `alt`, decorative ones `alt=""`; icon-only controls get an accessible name.
- A-05 Semantic HTML before ARIA; status messages in a live region.
- A-06 Respect `prefers-reduced-motion`; nothing flashes over 3 times a second; auto-motion over 5 s can be paused.
- A-07 Reflow at 320 px with no horizontal scroll; never block zoom.

**Shape and depth**
- D-01 Soft shadows (when the style has them) are a named scale of two levels (a third only if the style asks): two layers each, tinted neutral at about 8%, never pure black at 25%, light from above (x = 0, y > 0); a style's own shadow rule replaces this.
- D-02 Nested radius: outer = inner + padding; only where the inner shape is near the corner; the style's radius scale wins; record when waived.
- D-03 Dense data screens get structure from 1px low-contrast borders and surface steps, not shadows; shadows only for floating layers.

**Interaction and states**
- I-01 Distinct hover, focus, active, and disabled states.
- I-02 Respond within 0.1 s; show work over 1 s, progress over 10 s; disable the trigger while it runs.
- I-03 Every data view has empty (why + next action), loading, and error (what failed + fix) states.
- I-04 Destructive actions need confirmation or undo; the confirm button names the action.
- I-05 Never clear typed input after an error; never ask for the same information twice.
- I-06 Motion only for state change or spatial relation, user-triggered, about 100 to 300 ms, no loops.
- I-07 Skeleton that matches the real layout for data views; a spinner only inside a button or for an unknown shape; no looping shimmer under reduced motion.
- I-08 Optimistic updates only for safe, undoable actions; never for payments or deletes.
- I-09 An optimistic change shows as pending and rolls back with a one-tap retry on failure.
- I-10 Warn before it fails (expiring card, quota, hold), at the place and with the action that fixes it.
- I-11 Show the consequence in numbers before the confirm button.
- I-12 A review screen (who, how much, fee, when) before anything irreversible; then a status timeline with the current step marked.
- I-13 Hover and press respond in about 80 ms, transitions end within 150 ms, no overshoot in utility screens.

**Forms**
- F-01 One column, label above input, related fields grouped under a heading.
- F-02 Mark required and optional fields in text.
- F-03 Validate on blur and on submit with a specific message next to the field; not while typing.
- F-04 Correct input `type` and `autocomplete`.
- F-05 Submit button names the outcome.
- F-06 Fields side by side in a row share one top edge and one height. Helper text goes below the whole row or in a slot every field in the row has, never inside one field where it pushes that field's input out of line. Measured: `rowMisaligned` in the audit must be empty.
- F-07 Inputs 44px tall with 16px text (smaller text makes iOS zoom).
- F-08 Input border 3:1 at rest; error turns the border red after blur, message linked by `aria-describedby`.

**Buttons**
- B-01 Hit area 44x44 even if the painted button is smaller; the padding belongs to the element.
- B-02 Label is verb plus object ("Create workspace"), never "Submit" or "OK".
- B-03 One filled primary per view; the secondary is an outline or plain text.
- B-04 Loading keeps the button width, disables it, and one click sends one request.
- B-05 Focus is a 2px accent outline (text color if the accent is under 3:1) with 2px offset; a border shade change alone does not count.
- B-06 A disabled control says why, next to it or by `aria-describedby`.
- B-07 Secondary actions of a card or row go behind one overflow menu; at most one visible action.

**Status badges**
- G-01 Four hues, four meanings: success, warning, danger, neutral (info uses neutral).
- G-02 Tint (about 12%) with stronger text of the same hue, not a solid fill (unless the style defines flat status fills).
- G-03 One icon per status beside its word; never color alone.
- G-04 Label the state ("Paid", "Failed"), not the action.
- G-05 The badge is never larger or heavier than the item name.
- G-06 Dense lists: a small colored dot plus one word for status.
- G-07 A transaction row carries who or what, how much, and which way (+ or -, not only color).

**Tables and lists**
- L-01 Numbers right-aligned with tabular figures, text left-aligned.
- L-02 One hairline between rows plus hover; no zebra unless about 12 columns or more.
- L-03 Row height is a decision: 44px default with controls, opt-in compact (32px, controls 24px or more) and comfortable (about 56px).
- L-04 An empty cell shows a dash; truncate to one line with the full text on hover and focus; numbers and IDs never truncate.
- L-05 Row actions reveal on hover and focus (kebab on touch); no permanent icon column; sort arrow only on the active column.

**Navigation**
- N-01 Choice sets hold only what the task needs; group or collapse beyond about 7 (CONV number).
- N-02 User always knows where they are: active state, page title, breadcrumbs when deep.
- N-03 Follow conventions users already know.
- N-04 Every link and button does something real; unbuilt features removed or labelled.
- N-05 Toolbars: 3 to 5 daily tools, one accent, a word on every icon (except universal ones), rare tools behind "More", grouped by job, shortcuts for experts.
- N-06 Dense apps: shortcuts shown beside actions and one command palette that reaches every action.

**Copy**
- W-01 User's words, plain language, active voice, sentence case.
- W-02 Buttons are verbs naming the result; one action keeps one name.
- W-03 Errors never blame, never show raw codes; state cause and fix.
- W-04 No invented metrics, testimonials, people, or claims; label placeholders; no decorative emoji.
- W-05 No fake urgency: countdowns only for real deadlines (and no reset on reload), "only N left" only if true, discounts only against the 30-day lowest price.
- W-06 Headline and lead say what the product does for whom, in concrete words; no adjective slogans.
- W-07 Proof is a named quote with a result and its unit; no unverifiable "trusted by N"; if there is none, leave it out.

**Responsive and performance**
- R-01 Smallest screen first; test at 320, 768, 1280 px.
- R-02 Images, video, embeds have dimensions or `aspect-ratio`; lazy-load only below the fold.
- R-03 No render-blocking third-party scripts.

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
- Invented promotions, ratings, "from" prices or badges the data does not have (W-04, M-08).
- A default system-font stack with no reason written down, or a font that does not load (T-09).
- A shadow of pure black at 25% in one layer (D-01).
- A countdown, "only 3 left" or a "50% off" that the data does not back (W-05).
- A card with a vanity chart and no latest fact; a toolbar of twelve equal icons (U-04, N-05).
- Justified body text; a gray placeholder near 2:1 (T-10, C-13).
- A headline of adjectives ("Supercharge your workflow"), Fast / Secure / Easy icon cards, or "trusted by 10,000+ users" with no source (W-06, M-10, W-07).
- A decorative gradient blob behind the hero instead of color on the product (C-07, C-09).
- Two equal buttons side by side, or a purple-to-pink gradient on a button (B-03, C-12).
- A table with zebra stripes, centered numbers, blank cells, wrapping rows or a permanent column of icons (L-01 to L-05).

## Delivery gate (run before saying the work is done)

Self-reported answers are not accepted. MEASURE items are checked by running `scripts/audit.js` in the rendered page, in every theme the page ships, at normal width and at 320 px; report the numbers it returns. The script reports the active theme; if it is not the one you meant, switch and rerun. It ignores background images, so text over images needs a manual darkest and lightest check. Compare its `inventory` with `DESIGN.md` for S-03. Without a browser, mark the item "not measured".

Answer each item yes, no, or not measured. Fix every no, or state why it is accepted.

- [ ] `DESIGN.md` exists with the chosen style and its tokens (S-01, S-02)
- [ ] MEASURE: every computed font family, radius, border width, and box-shadow appears in `DESIGN.md`; list any that does not (S-03)
- [ ] Every visual device has a stated purpose (M-01, M-02, C-07)
- [ ] Emphasis is scarce: one primary action, accent limited to its roles (V-01, M-03, C-05)
- [ ] One written signature with its reason, not reused from the log for the same style (M-06, M-09)
- [ ] Three subject-specific details used (M-07)
- [ ] Copy and examples from the real subject, no generic filler (M-08)
- [ ] Every non-obvious decision has a reason and evidence tag (Z-01)
- [ ] Spacing and type use the defined scales (V-03, T-01)
- [ ] MEASURE: all text passes C-03, body text 7:1 and inside P-01, in every theme (C-03, C-06, P-01)
- [ ] Preferences applied unless a style overrides them (P-02, P-03)
- [ ] MEASURE: every control at least 44x44 px; a self-reported "not a standalone control" is not accepted, only the audit's number (A-02)
- [ ] MEASURE: no horizontal scroll at 320 px on every page (A-07, R-01)
- [ ] Keyboard usable, focus visible and not obscured, labels present (A-01, A-03)
- [ ] Hover, focus, active, disabled, loading, empty, and error states exist (I-01, I-02, I-03)
- [ ] Destructive actions confirmed or undoable; input never lost (I-04, I-05)
- [ ] Forms validate on blur with specific messages (F-03)
- [ ] MEASURE: `rowMisaligned` is empty, so inputs in one row share a top edge (F-06)
- [ ] MEASURE: accent-colored elements on the screen, from `chromatic`, are three or fewer and one is the primary action; the blur test shows three flat tonal zones (C-08, C-09, C-10)
- [ ] MEASURE: at most five distinct `fontSizes` and two `weights` on the screen; `headingLeading` shows headings tighter than body (T-05, T-06, T-07)
- [ ] MEASURE: `offGrid` is empty (V-08)
- [ ] MEASURE: `shadows` has at most two levels, or the style file allows a third (D-01); radii nested as outer = inner + padding where shapes sit in shapes (D-02)
- [ ] MEASURE: `inputsSmallText` and `disabledWithoutReason` are empty (F-07, B-06)
- [ ] Buttons: verb plus object labels, one filled primary, loading keeps width and sends one request, focus is a ring (B-02 to B-05); statuses are tinted, carry an icon and a state word (G-01 to G-05)
- [ ] Data views load with a skeleton of the real layout, optimistic updates only for safe actions, consequences shown before confirm (I-07, I-08, I-11)
- [ ] The first screen leads with the one fact people came for (U-03)
- [ ] MEASURE: `placeholderLowContrast` is empty, `alphaTextColors` is 0, `shadowIssues` shows no single-layer or pure-black shadow, `justified` is 0, and `onlyDefaultFonts` is false or explained in DESIGN.md (C-13, C-14, D-01, T-10, T-09)
- [ ] No countdown, scarcity or discount that the data does not back (W-05); irreversible actions have a review screen and a status timeline (I-12)
- [ ] MEASURE: for any table, `tableNumbersNotRight`, `tableNumbersNotTabular`, `tableEmptyCells` are 0 and `tableZebra` is false unless the table is about 12 columns wide (L-01, L-02, L-04)
- [ ] No adjective headline, generic icon feature cards or unsourced "trusted by N" claim; the page shows the real product (W-06, W-07, M-10)
- [ ] No dead links, no fake data, no decorative emoji (N-04, W-04)
- [ ] Choice sets scannable, grouped when large (N-01)
- [ ] Copy plain, action-named, consistent (W-01, W-02, W-03)

Report the gate result to the user as a short list, naming any item that failed or was not verified.
