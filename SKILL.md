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
5. **Gate**. Run `scripts/audit.js` in the rendered page and answer the delivery gate. Report the numbers.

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

**Style and consistency**
- S-01 Use `DESIGN.md` if present; otherwise ask the user to choose a style before coding.
- S-02 Write `DESIGN.md` with the style and all tokens.
- S-03 Never mix styles; add any new value to `DESIGN.md` first, with its reason.
- S-04 A style never overrides a STD rule; adjust the value within the style's logic.
- S-05 Map a user's reference to the closest style, confirm with the user, record it; take principles only, never assets.
- S-06 A reference that fits no style becomes a proposal via the Style template; build with the closest style until approved.

**Preferences** (owner defaults; a chosen style's radius, border, and shadow replace P-02 and P-03)
- P-01 Body text contrast 7:1 to 14:1, ideally 10:1 to 13:1.
- P-02 Radius 4px small items, 8px buttons and containers, 12px max; never pill-everything, never 0-everywhere.
- P-03 At most one subtle shadow level, only for floating elements.

**Before designing**
- U-01 State the screen's job and the one decision on it; build hierarchy around it.
- U-02 Reuse existing components, tokens, and patterns first.

**Hierarchy and layout**
- V-01 One primary action per screen or section.
- V-02 Importance by size, weight, position, then color; never color alone.
- V-03 Spacing from 4 / 8 / 16 / 24 / 32 / 48 / 64 px only.
- V-04 Gaps inside a group visibly smaller than between groups.
- V-05 Left-align body text, labels, lists; center only short headings or one isolated action.
- V-06 Leave whitespace; do not fill space because it is empty.
- V-07 Same kind of element looks and behaves the same everywhere.

**Typography**
- T-01 At most 2 font families and one fixed type scale.
- T-02 Body at least 16px, line-height about 1.5 (headings 1.2 to 1.3); survive WCAG 1.4.12 spacing overrides.
- T-03 Reading lines about 45 to 75 characters, never above 80.
- T-04 No all-caps for body text or labels longer than two words.

**Color**
- C-01 One neutral ramp, one accent, fixed semantic colors; every color a token.
- C-02 Red error/destructive, green success, amber warning; never decorative; always with text or icon.
- C-03 Text 4.5:1 (large 3:1), body 7:1; borders, icons, focus rings 3:1. Measure, never estimate.
- C-04 Dark text on light by default; avoid pure black on pure white and the reverse.
- C-05 Accent for the primary action plus at most one other role.
- C-06 Ship a dark theme from the same tokens via `prefers-color-scheme`; recheck C-03 in it.
- C-07 No decorative gradients, glows, glass, or uniform shadows unless M-01 names their meaning.

**Accessibility**
- A-01 Everything works by keyboard; focus order follows reading order; focus always visible, never hidden.
- A-02 Every control at least 44x44 px (floor 24x24 with spacing), including links in list rows, cards, tables, and navigation. Only a link inside a sentence of running text is exempt. A link placed after the text of its row is still a control.
- A-03 Every input has a visible label; a placeholder is never the label.
- A-04 Meaningful images get `alt`, decorative ones `alt=""`; icon-only controls get an accessible name.
- A-05 Semantic HTML before ARIA; status messages in a live region.
- A-06 Respect `prefers-reduced-motion`; nothing flashes over 3 times a second; auto-motion over 5 s can be paused.
- A-07 Reflow at 320 px with no horizontal scroll; never block zoom.

**Interaction and states**
- I-01 Distinct hover, focus, active, and disabled states.
- I-02 Respond within 0.1 s; show work over 1 s, progress over 10 s; disable the trigger while it runs.
- I-03 Every data view has empty (why + next action), loading, and error (what failed + fix) states.
- I-04 Destructive actions need confirmation or undo; the confirm button names the action.
- I-05 Never clear typed input after an error; never ask for the same information twice.
- I-06 Motion only for state change or spatial relation, user-triggered, about 100 to 300 ms, no loops.

**Forms**
- F-01 One column, label above input, related fields grouped under a heading.
- F-02 Mark required and optional fields in text.
- F-03 Validate on blur and on submit with a specific message next to the field; not while typing.
- F-04 Correct input `type` and `autocomplete`.
- F-05 Submit button names the outcome.
- F-06 Fields side by side in a row share one top edge and one height. Helper text goes below the whole row or in a slot every field in the row has, never inside one field where it pushes that field's input out of line. Measured: `rowMisaligned` in the audit must be empty.

**Navigation**
- N-01 Choice sets hold only what the task needs; group or collapse beyond about 7 (CONV number).
- N-02 User always knows where they are: active state, page title, breadcrumbs when deep.
- N-03 Follow conventions users already know.
- N-04 Every link and button does something real; unbuilt features removed or labelled.

**Copy**
- W-01 User's words, plain language, active voice, sentence case.
- W-02 Buttons are verbs naming the result; one action keeps one name.
- W-03 Errors never blame, never show raw codes; state cause and fix.
- W-04 No invented metrics, testimonials, people, or claims; label placeholders; no decorative emoji.

**Responsive and performance**
- R-01 Smallest screen first; test at 320, 768, 1280 px.
- R-02 Images, video, embeds have dimensions or `aspect-ratio`; lazy-load only below the fold.
- R-03 No render-blocking third-party scripts.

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
- [ ] No dead links, no fake data, no decorative emoji (N-04, W-04)
- [ ] Choice sets scannable, grouped when large (N-01)
- [ ] Copy plain, action-named, consistent (W-01, W-02, W-03)

Report the gate result to the user as a short list, naming any item that failed or was not verified.
