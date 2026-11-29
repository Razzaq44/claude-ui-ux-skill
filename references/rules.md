# ui-ux-rules: full rules with reasons

Every rule is MANDATORY. A rule may be broken only when the user explicitly asks, and the deviation must be stated in one line. Where the project already has a design system, follow it, and still apply every rule it does not contradict.

## How to read a rule

Each rule has a **Why** line with its reason and an evidence tag. Keys in brackets point to the References section.

| Tag | Meaning | Strength |
|---|---|---|
| STD | Published standard (WCAG 2.2) | Required for accessibility conformance |
| EMP | Controlled experiment or peer-reviewed study | Strong, within the study's limits |
| THEORY | Established theory from psychology or design | Strong as a reason, needs judgement to apply |
| PRA | Practitioner research (NN/g, Baymard usability testing) | Medium |
| CONV | Convention with no direct evidence, kept for consistency | Weak: yields to the project's own style |

## Quick mode: proportional effort

- Q-01 A small change (one component or a few lines of an existing screen, in a project that already has `DESIGN.md`, no new screen and no new kind of component) skips the plan, the style file, and the full gate. Rules S-03 and all STD rules still apply. Run `scripts/audit.js` on the changed page in the affected theme(s) and report only the numbers the change could move: contrast for color changes, control size for size changes, overflow for layout changes, `rowMisaligned` for form rows, and the `inventory` for any new value. A new screen, a new component kind, a new value, or no `DESIGN.md` means the full workflow. Changing the palette, the accent, the page background or the fonts, or adding or removing a theme, is never quick mode, however few lines it touches. When unsure, use the full workflow.
  Why: the rules do not get weaker, only the ceremony around them gets smaller. Re-reading the style file, rewriting `DESIGN.md`, and answering all twenty checklist items for a one-line change costs far more than the risk it removes, while a measured check of just what changed keeps the evidence requirement (Z-01, S-03). CONV (the size of the threshold is a judgement call, hence "when unsure, use the full workflow").

## Rule zero: every decision has a reason

- Z-01 Any design decision not covered below (a color, a border, a font, an animation, an icon, a layout choice) must be written down with one line of reason and an evidence tag before or while it is built. "It looks good" or "it is common" is not a reason.
  Why: decisions without stated purpose are how decoration drifts into noise; making the reason explicit turns taste into something reviewable (Nielsen heuristic 8, aesthetic and minimalist design [NIE94]). THEORY.
- Z-02 When evidence is weak or mixed, say so and tag it CONV. Never present a convention as a law.
- Z-03 When a request conflicts with a rule, name the rule and what it will cost in one sentence before building, and let the user choose; the choice stands and the deviation is written in `DESIGN.md` (S-07). A conflict found after the work is done is reported with the numbers, not hidden behind a passing audit.
  Why: the owner may overrule any rule, but only an informed choice is a decision; a conflict discovered later (a white page with white cards that left no second zone for C-08) turns a decision into a surprise. THEORY (informed consent), PRA.
  Why: overstated rules (for example "menus must have 7 items" from Miller) mislead later decisions [COW01]. THEORY.

## Meaning: every mark must earn its place

- M-01 Every visual device (border, background fill, shadow, radius, divider, color, icon, badge, number marker, animation) must answer one question: what does it tell the user? If the answer is "nothing", remove it.
  Why: ink that carries no information competes with ink that does (data-ink ratio [TUF83]); visible elements act as signifiers, so a meaningless one signals an affordance or state that does not exist [NOR13]. THEORY.
  Exception: a device listed in the Preferences section is allowed as a stated preference, even when it carries no information. Removing every soft detail is not the goal; misleading or noisy detail is.
- M-02 Use containers (cards, boxes, fills) only where the content needs to be grouped and proximity alone is not enough.
  Why: a shared enclosed region is a strong grouping cue (common region [PAL92]); applied to everything it stops grouping anything (Gestalt proximity and similarity [WER23]). THEORY.
- M-03 Emphasis is scarce. The accent color, bold weight, and any badge are used only where something genuinely differs from its neighbours.
  Why: an item stands out because it is different from its surroundings (isolation effect [VRE33]); preattentive features like color pop out only when few items carry them [TRE80]. EMP.
- M-04 Icons appear with a text label unless the icon is conventional (search, close, menu, back, a sun or moon for the theme, and others used the same way across the web); a conventional icon has an accessible name (`aria-label`), a tooltip (`title`) and a 44px target. Where space is short (a narrow screen, a toolbar, a dense row) a conventional icon replaces its label rather than letting the label wrap onto a second line. An icon that is not conventional keeps its label.
  Why: labelled icons are recognised more accurately than icons alone [WIE99], and most icons are ambiguous without text [NNG-ICON], so the exception stays a short list of icons the user already knows from other sites; for those, the text spends space for no gain, and the same navigation that wraps to two rows with a word fits on one with an icon. The list was first read too narrowly (three icons) and a theme switch carried a two-word label; the accessible name and tooltip keep the meaning for screen readers and for a hover. EMP (labels), CONV (the list and the space trade). Concreteness helps people grasp an icon's meaning at first sight, while complexity keeps costing search time afterwards [MCD99], so an icon is concrete and simple.
- M-05 Images and illustrations show the real subject (the product, the person, the data). Stock or generic illustrations with no link to the content are not used.
  Why: decoration unrelated to the message lowers credibility and adds load without adding meaning [FOG03, SWE88]. EMP.
- M-06 Exactly one deliberate visual decision gives the page its character (a type pairing, a treatment of the title, one signature element), written down with the reason it fits this subject. Everything else stays quiet.
  Why: people judge attractive interfaces as more usable (aesthetic-usability effect [KUR95]), and one distinctive element is remembered because it is isolated [VRE33]; many competing features cancel each other. EMP.
- M-07 Distinctiveness test: before building, write three concrete details that would only appear on this product's pages, drawn from its subject (its real units, terms, objects, workflows, data, or materials), and use them in the design as content or structure, not decoration. If the three details would fit any other product in the same style, the design is generic and must be revised.
  Why: rules that remove decoration can still produce a correct but anonymous page ("safe slop"); identity comes from the subject's own vocabulary, which a template cannot supply. Recognisable, specific elements are remembered better than generic ones (isolation effect [VRE33]). THEORY.
- M-08 Copy, labels, sample data, and examples come from the real subject, found by research and not guessed. Generic marketing sentences ("Build something amazing", "The platform for teams", "Lorem ipsum") are not allowed, even as placeholders. A labelled placeholder ("[Deskripsi produk dari pemilik]") is for the owner's own facts that nobody else can know (a name, an address, a policy), never for text that research can supply.
  Why: words are part of the design; generic copy makes any layout read as a template, and vague claims lower credibility [FOG03]; heuristic 2 asks for the user's real-world language [NIE94]. EMP.
- M-09 Signature log: before choosing the M-06 decision, read `references/signatures-log.md`. Do not reuse a signature already logged for the same style in another project unless the user asks. After the user accepts the design, append one line: date, project, style, signature.
  Why: a preset applied the same way everywhere becomes a new template; tracking signatures keeps each project's identity its own (S-03 consistency applies within a project, not across projects). CONV.
- M-10 Show the product, not the adjectives. Where a page would list features as icon cards with one-word claims (Fast, Secure, Easy), show the real product instead: a screenshot or the actual component with real data, and one concrete result.
  Why: generic feature cards fit every product, which is the sign of a template (M-07); a real screen proves the claim [DM]. PRA, CONV.

## Style selection and consistency (do this first)

- S-01 Before any UI work, look for `DESIGN.md` at the project root. If it names a style, use it and do not ask again. If the project already has a design system, record it in `DESIGN.md` as "existing" and follow it. Otherwise, ask the user to choose one style from the index in `references/styles.md` before writing any code, then read only the file of the chosen style in `references/styles/`.
  Before asking, give the user the visual gallery so they choose by looking, not by name: `assets/gallery.html` in this skill folder (all twelve styles rendering the same components). If they cannot open it, describe each style with its "Fits" line instead.
  Ask in two steps so each question has at most four options. First the family: Clean and functional, Typographic and formal, Warm and natural, Bold and expressive. Then one of the styles in that family (two or three), each with its one-line "Fits" description. Use the AskUserQuestion tool when it is available; otherwise ask in chat and wait for the answer.
  Why: a shared, explicit visual language is what makes consistency possible (heuristic 4 [NIE94]); choosing once removes the drift that comes from deciding style per screen. THEORY.
- S-02 After the choice, write `DESIGN.md` at the project root: the chosen style, its roots, and the concrete tokens built from the preset (font stacks, color tokens with measured contrast in each theme, radius scale, border, shadow levels, spacing scale, motion durations, the M-06 signature choice). Every later screen reads this file first.
  Why: tokens defined once and reused enforce consistency (V-07, WCAG 3.2.4 [WCAG]). STD.
- S-03 Never mix styles. Every color, font, radius, border, shadow, and motion value in the code must come from `DESIGN.md`. A new value is allowed only if it is added to `DESIGN.md` first, with its reason, and fits the style's "Never" list.
  Why: each additional unsystematic value is a new signal users must decode; consistency reduces learning cost [NIE94, SWE88]. THEORY.
- S-04 The style never overrides a STD rule. If a style value fails contrast, target size, or focus visibility, change the value inside the style's logic (darker shade of the same hue, thicker border) and note it in `DESIGN.md`.
  Why: accessibility conformance is a requirement, style is a choice [WCAG]. STD.
- S-05 When the user gives a design reference (a URL, screenshot, or video), study it first, then report: the traits you observed (layout, type, color, radius, depth, motion, imagery), the closest style in `references/styles.md` (then read that style's file), and which traits do not fit that style. Let the user confirm the mapping. Record the reference and the mapping in `DESIGN.md`. Never copy the reference's assets, code, illustrations, or brand marks; take principles only.
  Why: grounding a choice in an observed reference makes the decision explicit and reviewable (Z-01); copying assets infringes the owner's rights. THEORY.
- S-06 If a reference fits no existing style, propose a new style using the template in `references/styles/_adding-a-style.md`, within the catalog limits there. It is added only after the user agrees and a gallery panel for it passes contrast and 320px measurement. Until then, build with the closest existing style and list the differences as named deviations in `DESIGN.md`.
  Why: a bounded catalog keeps choices fast (Hick-Hyman [HIC52, HYM53]) and every style accountable to the same STD rules [WCAG]. THEORY.
- S-07 Where a style file and a visual rule (not a STD rule) differ, the style file wins and the difference is stated in `DESIGN.md` in one line. This covers shadow recipes (D-01), accent counts (C-09), weights (T-07), the second font family (T-09), status as flat fills (G-02), nested radius (D-02) and gradients (C-12). A STD rule is never overridden (S-04).
  Why: the styles are deliberate, bounded variations (S-06 [HIC52, HYM53]); letting a default recipe silently override a style would turn every style back into one look, while STD rules protect users whatever the style (S-04 [WCAG]). THEORY, STD.

## Preferences (default look, not laws)

These are the owner's taste defaults. They apply unless the project's design system or the user says otherwise, and they never override a STD rule. Each is logged in the decisions list as a preference. When a style is chosen (S-01), its radius, border, and shadow values replace P-02 and P-03; P-01 still applies to body text.

- P-01 Soft reading contrast: body text between 7:1 and 14:1, ideally 10:1 to 13:1. Headings may go higher. Never below the C-03 minimums.
  Why: the floor is a standard [WCAG 1.4.6]; there is no evidence for an upper limit, so the band is an owner preference to avoid a harsh look. CONV (preference).
- P-02 Soft corners: one small radius scale, 4px for small items (chips, inputs, tags), 8px for buttons and containers, 12px at most for large surfaces. Use the same radius for the same kind of element. Never fully pill-shaped on everything, never 0 everywhere.
  Why: people tend to prefer curved contours over sharp angles [BAR06], and a consistent radius per element type keeps it a signal of kind rather than decoration (V-07 [NIE94]). EMP (curvature preference), CONV (the exact values).
- P-03 Soft depth: at most one subtle shadow level, used only for elements that float above the page (menus, dialogs, sticky bars).
  Why: elevation should mean "on top of" [M-01]; a single level keeps that meaning. CONV.

## Before designing

- U-01 State the screen's job and the one decision or action the user takes there. Build the hierarchy around it.
  Why: every extra unit of information competes with the relevant ones (heuristic 8 [NIE94]); extraneous load reduces task performance (cognitive load theory [SWE88]). THEORY.
- U-02 Reuse the project's existing components, tokens, and patterns before creating new ones.
  Why: consistency lets users transfer what they learned (heuristic 4 [NIE94]; WCAG 3.2.3 and 3.2.4 consistent navigation and identification [WCAG]). STD.
- U-03 Lead with the one fact: name the single number or fact people open the screen for (the price, the next charge, the booking status, the deadline) and put it first, largest and alone. Details, history and settings follow it. Test: look at the top third of the first screen only; the fact is still there.
  Why: people open a billing page for one number and then hunt for it; hierarchy built around the one task decision lowers extraneous load (heuristic 8 [NIE94], U-01) [DM, SWE88]. PRA.
- U-04 A card or row states the latest fact that matters (what shipped and when, the next date, the current state), not a vanity number or chart that suggests nothing to do. If a number does not change what the user does next, remove it.
  Why: extraneous load [SWE88]; every mark must carry information (M-01 [TUF83]); the deployment-card example puts the commit, branch and time above a "views this week" chart [DM]. THEORY.
- U-05 Ask first the choice that changes the price or the availability (for example self-drive or with a driver) in the search form, and show prices that already include it.
  Why: a choice made late changes the number the user already compared, so the list misleads until then. tiket.com asks "With Driver / Self Drive" before location and date. Observed on tiketux.com and tiket.com (car rentals), 2026-11-29, logged out, one route each; a pattern seen on two live products, not a measured effect, so it is PRA and CONV.

## Visual hierarchy and layout

- V-01 One primary action per screen or section. Secondary actions are visually weaker.
  Why: decision time rises with the number of equally weighted options (Hick-Hyman law [HIC52, HYM53]); a single salient target is found preattentively [TRE80]. EMP.
- V-02 Importance is shown through size, weight, position, and then color. Never by color alone.
  Why: about 8% of European men and 0.4% of women have a red-green color deficiency [BIR12]; WCAG 1.4.1 forbids color as the only cue [WCAG]. STD.
- V-03 Spacing comes from one fixed scale (4 / 8 / 16 / 24 / 32 / 48 / 64 px).
  Why: a closed scale keeps repeated relationships identical, which is what makes proximity readable [WER23]. The base of 8 is a convention from Material Design and common screen sizes [MAT]. CONV.
- V-04 Related items sit closer to each other than to unrelated items; the gap between groups is visibly larger than the gap inside a group.
  Why: proximity is the strongest Gestalt grouping cue [WER23]. THEORY.
- V-05 Left-align body text, labels, and lists in left-to-right languages. Center only short headings or a single isolated action.
  Why: a consistent left edge gives the eye a fixed return point; centered multi-line text forces a search for each line start [BRI04]. CONV.
- V-06 Leave whitespace. Do not fill space because it is empty.
  Why: whitespace is what makes groups and hierarchy visible (proximity [WER23]); filler adds load without information [SWE88]. THEORY.
- V-07 The same kind of element looks and behaves the same everywhere.
  Why: heuristic 4 consistency and standards [NIE94]; WCAG 3.2.4 consistent identification [WCAG]. STD.
- V-08 Spacing sits on a 4px base: a padding, margin or gap that is not a multiple of 4 (5, 13, 19 px) is an error, except 1 to 2px hairlines. The audit reports `offGrid` (vertical padding and margin, horizontal padding and gaps).
  Why: V-03 asks for a closed scale; off-grid values are the usual sign of numbers typed by hand and they break repeated relationships (proximity [WER23]) [DM]. CONV.
- V-09 An important notice (a card or hold about to expire, a failure, a changed price) is styled as content, in the page's own layout and type and next to what it concerns, not as an ad (a bright full-width block, promotional imagery, a banner at the top).
  Why: people learn to skip what looks like an ad, so bright boxes at the top are filtered out first (banner blindness [BEN98]). The reel's demo: an ad-styled notice drew 0 looks and a content-styled one 2. A promotion is meant to be an ad and may look like one; this rule is for what the user must see. EMP (an old and small gaze study), CONV.

## Typography

- T-01 At most 2 font families and one fixed type scale.
  Why: each new face or size is a new signal the reader must decode; a scale makes hierarchy legible [BRI04]. CONV.
- T-02 Body text at least 16px. Body line-height about 1.5; headings 1.2 to 1.3, display sizes down to 1.1 (T-06). Text must survive user overrides of line-height 1.5, paragraph spacing 2x, letter-spacing 0.12em, word-spacing 0.16em.
  Why: WCAG 1.4.12 text spacing (AA) and 1.4.8 line spacing (AAA) [WCAG]. STD (spacing). The 16px minimum is the browser default size, kept as a CONV baseline. Reading speed rises with print size up to a critical size and then plateaus, and viewing distance changes the angular size, so a phone and a desktop differ [LEG11]; larger text and wider spacing also sped up readers with and without dyslexia [REL13]. The 16px floor stays a baseline, not an optimum. EMP (review), CONV.
- T-03 Reading text runs about 45 to 75 characters per line (aim near 66). Do not go above 80.
  Why: the 45-75 range is typographic tradition [BRI04]; WCAG 1.4.8 caps width at 80 [WCAG]. On screens, longer lines were often read faster and no reliable preference was found in one study [DYS01, SHA05], so the range is a comfort convention, not a speed optimum. STD (cap), CONV (range).
- T-04 No all-caps for body text or labels longer than two words. Use sentence case.
  Why: text in all capitals is read more slowly than lowercase because word shapes are lost [TIN63]. EMP.
- T-05 One ratio, at most five sizes on one screen. Build the type scale by repeating one ratio from the base size (16px, or the style file's larger base; for example 1.25: 16, 20, 25, 31, 39), write the ratio in `DESIGN.md`, and use at most five sizes on a single screen. Body, helper and table text stay at 16px or more (T-02); a badge or tag may use one smaller step (12 to 14px) if it still passes C-03 and counts as one of the five sizes. Seven sizes on one screen is noise, not hierarchy.
  Why: a constant ratio keeps the relationship between levels the same, so hierarchy is read from size [BRI04]; each extra size is another signal to decode (T-01 logic) [DM]. The audit reports the distinct `fontSizes`. CONV.
- T-06 Leading shrinks as size grows: body line-height about 1.5, headings about 1.2, display sizes about 1.1. One line-height used for every size leaves visible gaps in large titles.
  Why: the gap between lines is judged against the glyph size, so a body ratio on a big title looks loose [BRI04, DM]; T-02 already gives 1.2 to 1.3 for headings, this adds that the larger the type, the tighter. The audit reports `headingLeading`. CONV.
- T-07 Two weights per family: 400 and 600 by default (regular and semibold); a style file may choose another pair, such as regular and black. Hierarchy inside one size comes from weight; no third weight.
  Why: a third weight is another signal for the reader to decode (T-01 logic) [DM]. The audit reports the distinct `weights`. CONV.
- T-08 Cap the line on the text, not on the page: give the paragraph or text block a `max-width` in `ch` (about 60 to 75) and let the page grid stay wide. Lines longer than 75 characters lose the way back to the next line; if a longer line cannot be avoided, raise its line-height. On a phone keep a 16px margin on both sides.
  Why: T-03 gives the range; the practitioner point is where to apply it, and that a page-wide cap also shrinks cards and tables that need the width [DM, BRI04]. CONV. One small study (20 people) found that margins around text improved reading speed and comprehension and that leading changed preference but not performance [CHA04]; a widely repeated "20% better comprehension" figure has no primary source and is not used here.
- T-09 One UI sans, plus at most one more family where the product needs it: a mono if it shows identifiers, or the style file's serif for headings (two families at most, T-01). Choose the sans from the product's own world (a workshop wants a sturdy, warm face; a bank a calm, narrow one), not a default. A bare `system-ui` stack is what every starter template ships, so use it alone only when `DESIGN.md` records why. Pair one mono for IDs, codes and aligned figures only. Load the font for real: self-host the files with `font-display: swap`, and look at the page with the font blocked to see the fallback a visitor gets. Never load fonts through a render-blocking third-party script (R-03).
  Why: a typeface that does not fit the subject, or that silently falls back to the default stack, makes a product sound generated before anyone reads a word, and a font that does not load is no decision at all [DM]; self-hosting with swap avoids the render-blocking cost (R-03 [CWV]). CONV. No single font is fastest for everyone: in a study of 352 readers and 16 fonts one person's fastest font beat their slowest by about 35% at similar comprehension, and the font people said they preferred was often not their fastest [WAL22]; so choose for fit and legibility (T-12) and never claim a font is "the most readable".
- T-10 Body text is left-aligned, never justified. Justified lines open uneven gaps between words (rivers) that are hard to follow, especially for readers with dyslexia.
  Why: WCAG 1.4.8 visual presentation asks that text is not justified [WCAG]; V-05 already asks for a left edge [BRI04]. STD (AAA).
- T-11 Make text scannable. Headings say what the section holds (not "Overview"), paragraphs are short, and the key words sit at the start of lines, list items, links and table cells, because the first words are the ones read.
  Why: people read the web in an F, an E or an inverted L by default and in horizontal stripes of headings (a "layer cake") when the page makes headings informative; the Nielsen Norman Group's follow-up tracked 232 users across thousands of pages, and the pattern held in right-to-left languages too [NNG-F]. It is a default and not a law, and real heatmaps are rarely a perfect letter. EMP.
- T-12 Body text is upright (no italic paragraphs) and set in a common sans or a well made serif. No special "dyslexia" font is used, and the layout holds when the user enlarges the text or widens the spacing (T-02).
  Why: in an experiment with 48 readers with dyslexia and 12 fonts, sans serif, monospaced and roman styles beat serif, proportional and italic ones, and Helvetica, Courier, Arial, Verdana and Computer Modern were recommended [REL13]; fonts made for dyslexia were not easier to read in later studies, while larger text and wider spacing helped. EMP (one experiment, later mixed).

## Color

- C-01 Palette: one neutral ramp, one accent, plus fixed semantic colors. Every color is a token defined once.
  Why: a small palette keeps the accent rare enough to work (isolation effect [VRE33]); tokens enforce consistency (heuristic 4 [NIE94]). THEORY.
- C-02 Semantic colors are fixed: red for error or destructive, green for success, amber for warning. They are never used decoratively, and always come with text or an icon.
  Why: color meaning is learned convention and must stay stable to be reliable [NIE94 heuristic 4]; color alone fails users with color vision deficiency [BIR12, WCAG 1.4.1]. STD.
- C-03 Text contrast: at least 4.5:1 for normal text and 3:1 for large text (AA). Body reading text should reach 7:1 (AAA). Non-text elements needed to understand the UI (input borders, icons, focus rings, chart lines) reach 3:1. Measure with a computed ratio, never estimate.
  Why: WCAG 1.4.3 (AA), 1.4.6 (AAA), 1.4.11 non-text contrast [WCAG]. STD.
- C-04 Default reading theme is dark text on a light background. Avoid pure #000 on pure #fff and pure #fff on pure #000; use off-black and off-white.
  Why: dark-on-light text improves acuity and proofreading at all ages (positive polarity advantage [PIE14]). The claim that pure white on black causes halation for people with astigmatism is widely repeated but not experimentally confirmed, so softening the extremes is a CONV safeguard, not a measured gain. EMP (polarity), CONV (extremes).
- C-05 The accent is one hue, used for the primary action and at most one other role (links or active state). Tags, chips, and secondary controls stay neutral.
  Why: emphasis only works when scarce [VRE33, TRE80]. EMP.
- C-06 Provide a dark theme from the same tokens, following `prefers-color-scheme`. Recheck C-03 in it: accents are usually lightened, so text placed on them must be rechecked.
  Why: respecting the user's system preference is user control (heuristic 3 [NIE94]); C-03 applies in every theme the page ships. STD (contrast), THEORY (preference).
- C-07 No decorative gradients, glows, glass blur, or uniform shadows unless M-01 names what they communicate.
  Why: M-01 [TUF83, NOR13]. THEORY.
- C-08 Proportion: about 60% of the screen is the neutral background, about 30% a secondary surface (cards, sidebar, panels) and about 10% the accent, kept for the one action or fact that matters. The three roles differ in weight. A third color that shows up at the same size as the other two makes the screen look cheap. Blur test: blur the screen (`document.body.style.filter = 'blur(6px)'`) and take a screenshot; it should read as three flat tonal zones in roughly that proportion, with the accent as the smallest. The numbers are measured, not judged by eye: the audit's `areas` lists the area of each painted color on the page (each element's area minus the painted elements inside it, the page background taking the rest) and `zones` states the share of the two largest colors and of the accent. The aim is the largest 45 to 75%, the second 15 to 45% and the accent up to 10% (`zones.withinRange`). A page background and its cards in the same color are one zone, so a card on that page needs a different background, not only a border.
  Why: a dominant neutral with a small accent keeps the accent rare enough to be found first (isolation effect [VRE33], feature search [TRE80]). The 60-30-10 split is a practitioner rule of thumb [DM], so the numbers are a CONV; the blur test is a quick way to see hierarchy without reading the content. PRA, CONV (numbers).
- C-09 Count the accent: at most three accent-colored elements (a fill, a colored text, a colored icon) on one screen, and one of them is the primary action. Seven accent elements mean nothing stands out. Count with the audit's `accent` block, which counts the elements painted with the accent token (`--cta`, `--accent`, `--primary` or `--brand`) and gives its area; `chromatic` counts every saturated color including tinted neutrals (C-10) and is only a hint. Neutralise elements until three remain. Semantic status colors (C-02) are counted apart, only where they carry a state. A style file with several fixed-role accents (Bauhaus, Neo-Brutalist, Playful, Retro) sets the count per role, at most three each.
  Why: C-05 and M-03 say the accent is scarce; this gives the number so it can be measured [DM]. The limit of three is a practitioner rule of thumb. PRA, CONV (the number).
- C-10 Tint the neutrals: the grays carry a few percent of the accent's hue (for example a dark gray with about 4% of the accent mixed in), so the surfaces and the accent read as one family. A pure neutral gray next to a saturated accent looks unrelated. A style whose structure lines are pure black (Bauhaus, Neo-Brutalist) keeps them.
  Why: colors that share a hue are grouped as similar (Gestalt similarity [WER23]); a practitioner technique for palettes that look designed rather than assembled [DM]. CONV.
- C-11 The accent and the type personality come from the product's subject (what it is about and who uses it), and the reason is written in `DESIGN.md`. A default blue or purple chosen because it is common, or a palette copied from another site's brand, is not a reason (S-05: take principles, never assets). How to derive it: name a color the subject itself uses (signage, tools, uniforms, packaging, a regulator's marks), take it as the starting point, then move the hue by at least 10 degrees or change the saturation visibly away from the nearest library default (for example Tailwind blue-600 `#2563EB`, Material deep purple, Bootstrap blue `#0D6EFD`), and check C-03 on the result. Write the starting point and the shift in `DESIGN.md`. When the user names only a color family ("bright blue"), keep the family, still derive the exact value this way, and say so; if the user names an exact value, use it and record it as the user's choice (Z-03).
  Why: a color that means something makes the product recognisable and keeps every screen on one decision (M-06, M-07) [DM]. CONV.
- C-12 If a gradient is used at all (C-07 first: it must mean something), interpolate it in a perceptual space (`linear-gradient(in oklch ...)`), add a middle stop where the middle turns gray, route far-apart hues by the short path, add a little grain against banding, and check any text on it at the point of lowest contrast (C-03). A style that lists gradients under "Never" forbids them (S-03).
  Why: browsers mix in sRGB by default, which turns the middle of a blue-to-yellow gradient into mud; oklch keeps it vivid [DM]; WCAG 1.4.3 for the text [WCAG]. CONV, STD (text).
- C-13 Placeholder text is still text: 4.5:1 against the input's background (C-03). A light gray placeholder near 2:1 fails. The audit reports `placeholderLowContrast`.
  Why: WCAG 1.4.3 contrast minimum applies to placeholder text [WCAG]; the reel's example is light gray on white at about 2:1 [DM]. STD.
- C-14 Use solid grays chosen per theme for text and for the borders that identify a control, not black or white at partial opacity (decorative hairlines may be translucent). Text with alpha changes contrast with whatever sits behind it, so one measurement is never enough. The audit reports `alphaTextColors`.
  Why: C-03 needs a measurable pair of colors [WCAG]; black at 50% gives a different ratio on every surface [DM]. CONV.
- C-15 Text on an image sits on a dark scrim, and its contrast is checked on the brightest part of the image behind it. The audit ignores background images, so measure this by hand.
  Why: WCAG 1.4.3 applies to the worst case behind the text, not the average [WCAG, DM]. STD.
- C-16 The main hue comes from a written brief in `DESIGN.md`: the subject, who uses it, in which country and in what mood. The evidence behind the choice is tagged (EMP, CONV), and the hue is shown to a few users of the target market before it is fixed.
  Why: color-emotion associations share a core across 30 nations but vary with language and geography [JON20]; visual preference differs by age, gender, country and education [REI14]; hue effects on behaviour are small and contested [ELL14, ELL15]. So a meaning is a good first guess and not a fact, and no palette fits everyone. EMP. See `references/color.md`, sections 2 and 3.
- C-17 Budget lightness and chroma before hue. Large areas (page, cards, headers) are light or dark and low in chroma; one small area, the accent, carries the high chroma.
  Why: saturation and brightness have strong, consistent effects on pleasure, arousal and dominance, and hue effects are weaker [VAL94, WIL18]; high chroma over a large area raises arousal and tires the eye, which is also the practical reason for C-08 and C-09. EMP.
- C-18 Build every ramp by tone in a perceptual space (oklch, or HCT as in Material 3) at fixed lightness steps, with chroma tapered at the ends and clamped to the display gamut. Deliver a palette as roles (bg, surface, text, muted, line, accent, on-accent) with the measured contrast of each pair, never as a row of swatches. The dark theme uses the same hues with inverted tones.
  Why: in a perceptual space equal lightness steps look equal, so contrast follows from the tone gap [OTT20, MAT]; whether oklch lightness is the best axis is debated, so every result is measured anyway. A swatch list gives no pairs: in one shared six-swatch palette only 4 of 15 pairs reach 4.5:1 and the border-like pair reaches 2.2:1 [FTU]; WCAG 2 overstates contrast for dark colors, so APCA is a cross-check in the dark theme, tagged CONV [APCA]. PRA, STD (the measurement). See `references/color.md`, sections 1 and 7.
- C-19 Page, cards and neutrals share one hue family (C-10) and the single accent stands apart from it. "Complementary", "triadic" or "split" is never written as the reason for a palette.
  Why: perceived harmony of a pair follows hue similarity; analogous pairs are preferred over complementary ones and there is no evidence for harmony of contrast [SCH11]; Itten's gray-mixing criterion has not been tested. The accent stands apart for another reason: the isolation effect [VRE33]. EMP, THEORY.
- C-20 Never separate states or series by hue alone. They also differ in lightness and carry an icon, a word or a pattern, and the semantic and chart colors are checked with a color-vision-deficiency simulation, red against green first.
  Why: about 8% of men and 0.4% of women of European origin have red-green deficiency [BIR12]; information encoded in color alone is never fully safe, and the Okabe and Ito palette was built to be told apart by all color vision types [OKA08]. Extends C-02, G-03 and WCAG 1.4.1. EMP, STD.
- C-21 Conventional meanings (red error, green success, amber warning) are used for state exactly as C-02 says. Brand meanings (blue for trust, red for excitement, green for nature) are conventions: write them as CONV, and check them against the market, because a hue's meaning varies with language and region.
  Why: red tends to read as exciting and blue as competent in logo studies [LAB12] and blue and green are broadly liked [PAL10], but the studies are marketing studies on logos and the cross-national data show a shared core with national variation [JON20]. A popular hue also costs distinctiveness, since banks, hospitals and governments all use blue (C-11). EMP (marketing), CONV.
- C-22 A palette starts from the table of starting points in `references/color.md` (a hue family per product type, light and dark, every pair measured), or from the subject's own colors (C-11). The hue is shifted by at least 10 degrees or the chroma visibly changed, and the start, the shift and the reason are written in `DESIGN.md`. A starting palette is never shipped as it is, and no palette is copied from a brand.
  Why: the table saves the measuring and gives a defensible first guess; shipping it unshifted would repeat the default-look problem that C-11 exists to prevent. The hue families are CONV, drawn from the evidence and meanings in `references/color.md`. PRA, CONV.
- C-23 Category colors for charts and legends: at most eight hues, different in lightness as well as hue, labelled directly or marked with a pattern, each matching the color people already attach to the word, and stable across the product. The Okabe and Ito set is a safe default (C-20).
  Why: more than about eight hues cannot be told apart reliably and a legend of similar hues forces a lookup; assigning by color-name association makes the legend predictable [SET15]; the Okabe and Ito set is built for all color vision types [OKA08]. EMP, PRA.

## Shape and depth

- D-01 Where the style uses soft shadows, they are a small named scale: two levels (`shadow-1` resting, `shadow-2` raised), a third only if the style file asks. Every level is built the same way: two layers (a tight one of about 1px and a wide one of 8px or more, with the blur larger than the offset), tinted with the palette's dark neutral at low opacity (about 8%), never pure black at 25%. Light comes from above, so every shadow has x = 0 and a positive y. Each level has a stated meaning; a style's own shadow rule (none, hard offset, one colored level) replaces this recipe and P-03.
  Why: one heavy black layer reads as dirt, two soft tinted layers read as depth; one light direction keeps it believable; elevation should mean "on top of" (M-01 [NOR13]) [DM]. The audit reports `shadowIssues` (single-layer and pure-black shadows). CONV.
- D-02 Nested radius: when a rounded shape sits inside a rounded container, the outer radius is the inner radius plus the padding between them (inner 8 + padding 16 = outer 24). The same radius on both leaves an uneven gap at the corner. Where the inner shape is far from the corner, write in `DESIGN.md` that the rule is not applied and why. It applies only where the inner shape sits near the container's corner (padding of about 16px or less); the style's radius scale wins where they differ (P-02).
  Why: concentric curves keep a constant gap around the corner; equal radii leave a thick wedge there [DM]. Geometry, but the exact practice is a CONV.
- D-03 In dense data screens (tables, lists, panels) structure comes from 1px low-contrast borders (about 8% of the text color) and surface steps, not from shadows. Shadows are kept for layers that float (menus, dialogs, sticky bars).
  Why: dozens of shadowed rows read as noise; a hairline does the grouping (common region [PAL92], M-02) [DM]. The audit's `shadows` shows whether rows carry one. CONV.

## Accessibility

- A-01 Everything works by keyboard. Focus order follows reading order. Focus is always visible and never hidden behind sticky elements.
  Why: WCAG 2.1.1 keyboard, 2.4.3 focus order, 2.4.7 focus visible, 2.4.11 focus not obscured [WCAG]. STD.
- A-02 Every control (button, nav link, chip, input, icon button, and any link in a list row, card, table, or navigation) is at least 44x44 CSS px. The absolute floor is 24x24 with 24px spacing. Only a link inside a sentence of running text is exempt; a link placed after the text of its row is still a control.
  Why: WCAG 2.5.5 target size enhanced (AAA, 44) and 2.5.8 minimum (AA, 24) [WCAG]; Apple HIG uses 44pt [HIG]; smaller, farther targets take longer and are missed more often (Fitts's law [FIT54]). STD. One-handed thumb studies needed about 9.2 mm (discrete) and 9.6 mm (serial) targets, with a replication finding 6.8 mm enough on a small screen [PAR06]; 44 CSS px is about 11.6 mm on the reference pixel, so the rule keeps a margin over the studies.
- A-03 Every input has a visible label. A placeholder is never the label.
  Why: WCAG 3.3.2 labels or instructions and 1.3.1 info and relationships [WCAG]; placeholders disappear on typing and strain memory [NNG-PH]. STD.
- A-04 Meaningful images have descriptive `alt`; decorative ones have `alt=""`. Icon-only controls have an accessible name.
  Why: WCAG 1.1.1 non-text content and 4.1.2 name, role, value [WCAG]. STD.
- A-05 Use semantic HTML (`button`, `a`, `nav`, `main`, ordered headings) before ARIA. Status messages that appear without focus change use a live region.
  Why: WCAG 1.3.1 and 4.1.3 status messages [WCAG]. STD.
- A-06 Respect `prefers-reduced-motion`: replace movement with a fade or an instant change (reduce, not remove). Nothing flashes more than 3 times per second. Anything that moves on its own for more than 5 seconds can be paused.
  Why: WCAG 2.3.1 three flashes, 2.3.3 animation from interactions, 2.2.2 pause, stop, hide [WCAG]. Non-essential movement can cause dizziness and nausea for people with vestibular disorders (2.3.3 is level AAA); a reduced-motion mode that removes every cue also removes the meaning the motion carried, so the change of state is kept in a calmer form. STD, PRA.
- A-07 Content reflows at 320 CSS px wide with no horizontal scroll, and zoom is never blocked.
  Why: WCAG 1.4.10 reflow and 1.4.4 resize text [WCAG]. STD.

## Interaction and states

- I-01 Every interactive element has distinct hover, focus, active, and disabled states.
  Why: state changes are feedback that an action was registered (heuristic 1 visibility of system status [NIE94]; feedback [NOR13]). THEORY.
- I-02 Respond to any action within 0.1 s. Over 1 s, show that work is happening. Over 10 s, show progress. Disable the trigger while it runs.
  Why: response time limits of 0.1 / 1 / 10 s [NIE93]; productivity drops when system response exceeds about 400 ms [DOH82]; disabling prevents duplicate submissions (error prevention, heuristic 5 [NIE94]). EMP.
- I-03 Every data view has empty, loading, and error states. Empty explains why and offers the next action. Error states what failed and how to fix it.
  Why: heuristics 1 and 9 [NIE94]; WCAG 3.3.1 error identification and 3.3.3 error suggestion [WCAG]. STD.
- I-04 Destructive actions need confirmation or undo. The confirm button names the action ("Delete invoice"), not "OK".
  Why: easy reversal of actions [SHN16]; error prevention [NIE94 heuristic 5]; WCAG 3.3.4 for legal or financial data [WCAG]. STD.
- I-05 Never clear what the user typed after an error, and do not ask for the same information twice.
  Why: WCAG 3.3.7 redundant entry [WCAG]; heuristic 3 user control [NIE94]. STD.
- I-06 Motion exists only to show a change of state or a spatial relationship, triggered by the user. Typical durations: about 100 ms for feedback such as a toggle, 200 to 300 ms for a panel or dialog, never over 500 ms; use the shortest time that does not feel jarring. No endless loops.
  Why: animation helps users follow change when it is brief and purposeful [NNG-ANIM]; looping motion competes for attention [A-06]. PRA (purpose), CONV (duration). The ranges follow the Nielsen Norman Group's guidance that most UI animations take 100 to 500 ms and that too long is more common than too short [NNG-ANIM]; animation has real roles (keeping context, teaching, encoding data) beyond decoration [CHE16].
- I-07 A skeleton for content of known shape, a spinner only for an action. While a list, a card or a detail loads, show a skeleton that matches the real layout (a short bar for the name, a circle for the avatar, long lines for the text) so the page does not jump. A spinner belongs inside a button or where the shape is unknown. A bare "Loading..." line is not enough for a data view. Keep a live-region text for screen readers (A-05). A looping shimmer follows A-06 and I-06; a static skeleton is enough.
  Why: a skeleton shows what is coming and keeps the layout stable (layout shift [CWV]); the claim that skeletons feel faster is practitioner opinion and the evidence on perceived speed is mixed [DM]. CONV.
- I-08 Optimistic updates only for safe actions. For an action that rarely fails and can be undone (like, check, reorder) change the screen at once instead of waiting about 800 ms for the server. Never for a payment, a delete, or anything irreversible: wait for the server and show progress (I-02).
  Why: the response limits are 0.1 s feels instant and 1 s keeps the flow [NIE93]; a wrong optimistic result on an irreversible action costs more than the wait (error prevention, heuristic 5 [NIE94]) [DM]. PRA.
- I-09 Mark an optimistic change as pending (for example 60% opacity until the server confirms), and when the request fails put the screen back at once and offer a retry in one tap.
  Why: heuristic 1, visibility of system status, and heuristic 9, recovery from errors [NIE94]; the user must see what is not yet true [DM]. THEORY.
- I-10 Warn before it fails: when the system already knows something will fail (a card that expires before the next charge, a quota nearly used, a hold about to end), say so at the place where it can be fixed, with the fixing action beside it ("Update card"), not afterwards in an email.
  Why: preventing the error is better than a good error message (heuristic 5 [NIE94]); the warning is useful only where the fix is one click away [DM]. THEORY.
- I-11 Show the consequence before the confirm: a confirmation states what will change, in numbers (the prorated amount, the refund, the new date), before the user presses the confirm button. This extends I-04.
  Why: error prevention and user control [NIE94]; WCAG 3.3.4 for legal and financial data [WCAG]; the prorated amount shown before confirming is the practitioner example [DM]. STD (3.3.4), PRA.
- I-12 Before something irreversible or financial happens, show one review screen that lists who, how much, the fee and when. After the submit, show the status as a timeline of named steps with the current one marked (Sent, Processing, Completed); never leave the user on a bare "Pending".
  Why: error prevention and visibility of system status (heuristics 5 and 1 [NIE94]); WCAG 3.3.4 for financial data [WCAG]; the banking example [DM]. STD, PRA.
- I-13 Feedback timing: a hover or press shows within about 80 ms, any transition finishes within 150 ms, and nothing overshoots or bounces in a utility screen. Larger changes follow I-06.
  Why: the 0.1 s response limit [NIE93]; the Linear example uses 80 ms hover, 150 ms at most and no overshoot [DM]. PRA, CONV.
- I-14 A modal, drawer or popover dims the page behind it (a scrim) so the content in focus is the figure; the dialog keeps full contrast and the page behind falls to about 3:1 or below.
  Why: figure-ground, one thing is seen as the object and the rest as its background [RUB15]; a scrim makes the dialog the figure and lets the user ignore the page behind. The reel measured text behind the dialog falling from 17.4:1 to 2.5:1 with a 70% backdrop; the numbers come from that demo, so they are CONV. WCAG 1.4.3 exempts inactive components, so the dimmed page does not break C-03 when it is inert (the dialog is modal and focus stays inside it). THEORY, CONV (numbers).
- I-15 A multi-step flow shows all its steps joined by a line, finished steps marked done and the current one marked.
  Why: elements joined by a line are seen as one unit (uniform connectedness [PAL94]); a line between step markers shows that the steps are one path and where the user stands. Complements I-12 (review screen and status timeline). THEORY. Show only progress the user really made: a head start given on a progress indicator raised completion in a field study (34% against 19%, secondary summary) [NUN06], but giving progress that was not made is a nudge against W-05.
- I-16 A checkout or booking flow is a focused flow: global navigation shrinks to the logo and a way out, and nothing promotional sits between the user and the pay button.
  Why: every link that leaves the flow is a way to lose the user mid-task; tiketux replaces its navbar with the logo and the three steps at checkout. Observed on tiketux.com and tiket.com (car rentals), 2026-11-29, logged out, one route each; a pattern seen on two live products, not a measured effect, so it is PRA and CONV. Pairs with I-15.
- I-17 On a small screen the total and the one primary button stay in view (a bar fixed to the bottom of the screen) and the breakdown is one tap away.
  Why: the number the user is deciding on and the button that commits to it should never be scrolled apart (I-11). tiket.com keeps "IDR 155,000 with a breakdown arrow and Proceed to Booking Form" in a bar under the page. Observed on tiketux.com and tiket.com (car rentals), 2026-11-29, logged out, one route each; a pattern seen on two live products, not a measured effect, so it is PRA and CONV.
- I-18 Nothing interrupts before the user has acted: no modal, guided tour, banner or permission prompt on arrival; ask for notifications only after a relevant action.
  Why: an interruption before the user has a goal is a cost with no benefit to them; both sites opened with a promo popup, an app banner or a notification prompt, and tiket.com's tour blocked scrolling until skipped. A popup is a modal, so it also falls under I-14. Observed on tiketux.com and tiket.com (car rentals), 2026-11-29, logged out, one route each; a pattern seen on two live products, not a measured effect, so it is PRA and CONV. This one is a counter-example, not a pattern to copy.
- I-19 Teach in context, not up front. There is no tutorial or tour before the first action; the empty state, the field hint and the next-step text carry the guidance at the moment it applies. A tour, if one exists, is skippable and never blocks scrolling (I-18).
  Why: in a usability study of four simple apps with 70 people, readers of the tutorials and skippers had nearly the same task success (91% and 94%), readers were not faster and found the tasks harder [NNG-TUT]; users skip tutorials because the information is out of context and must be remembered. The study used simple apps, so a complex product may need documentation, kept findable (N-02). EMP (one study).

## Forms

- F-01 One column. Label above its input. Related fields grouped under a heading.
  Why: top-aligned labels were completed fastest in eye-tracking tests [PEN06]; multi-column layouts cause fields to be skipped [BAY-FORM]. EMP.
- F-02 Mark both required and optional fields explicitly, with text, not only an asterisk.
  Why: users cannot infer which convention a form uses; explicit marking reduces errors [BAY-FORM]; WCAG 3.3.2 [WCAG]. PRA.
- F-03 Validate a field after the user leaves it (on blur) and on submit, with a specific message next to the field. Do not validate while the user is still typing.
  Why: inline validation after input raised success and lowered completion time, while validating during typing increased errors (Wroblewski and Etre, n=22, small sample [WRO09]). EMP (limited). In that study validating as people finished each answer gave 22% more successful completions, 22% fewer errors and 42% shorter completion time than the control; validating while typing performed worst [WRO09]; a small and old sample, so EMP (limited).
- F-04 Use the correct input type and `autocomplete` value (`email`, `tel`, `name`, `new-password`).
  Why: WCAG 1.3.5 identify input purpose [WCAG]; correct keyboards reduce typing errors on mobile [BAY-FORM]. STD.
- F-05 The submit button names the outcome ("Create account"), not "Submit".
  Why: match between system and real world (heuristic 2 [NIE94]); the label is the signifier of what will happen [NOR13]. THEORY.
- F-06 Fields side by side in a row share one top edge and one height. Helper text goes below the whole row, or in a slot that every field in the row has. It never sits inside one field in a way that pushes that field's input out of line with its neighbours. Do not fix it by bottom-aligning the row (`align-items: flex-end`) when the fields have different heights.
  Why: aligned edges are read as one group and give the eye a continuous line to scan (Gestalt continuity and alignment [WER23]); a single input shifted by its helper text looks like a different kind of field and breaks consistency (heuristic 4 [NIE94]). Found when a search field's helper text lifted it above its row neighbours. THEORY.
- F-07 Inputs are 44px tall with 16px text. Text under 16px makes iOS Safari zoom the page on focus. The audit reports `inputsSmallText`.
  Why: A-02 and T-02 combined [WCAG]; the zoom on focus under 16px is a known mobile browser behaviour [DM]. STD (44), CONV (the zoom claim).
- F-08 The border of an input meets 3:1 against its background at rest, not only on focus; focus adds the ring from B-05, and after blur an error turns the border to the error color and adds the message linked with `aria-describedby` (F-03).
  Why: WCAG 1.4.11 non-text contrast and 3.3.1 error identification [WCAG]; a rest border of about 1.5:1 is the common failure [DM]. STD.
- F-09 Fill in what the system already knows (a lookup from a postcode, saved details, defaults, autofill) and count the keystrokes before and after; a field the user types that the system could supply is a defect.
  Why: effort and time grow to fill what is demanded (Parkinson's law [PAR55], used here as a heuristic, not a measured law); fewer keystrokes mean less time and fewer errors. The reel's demo: 30 keys down to 7 with a postcode lookup; one demo, so the numbers are CONV. Extends F-04 (type and autocomplete). PRA, CONV.
- F-10 A submit or search that cannot proceed says why next to the control and moves focus to the cause; it never does nothing silently.
  Why: a click with no result looks like a broken page and the user cannot tell what to change (feedback, I-02). On tiket.com, searching for a pickup today at an hour already inside the lead time did nothing and showed no message. Extends F-03 and B-06. Observed on tiketux.com and tiket.com (car rentals), 2026-11-29, logged out, one route each; a pattern seen on two live products, not a measured effect, so it is PRA and CONV. Counter-example.

## Buttons

- B-01 The hit area is 44x44px even when the painted button is smaller (a 32px button with padding that extends the clickable box to 44px). The padding belongs to the element itself so the measured box is 44px (A-02).
  Why: WCAG 2.5.5 target size is about the clickable target [WCAG]; Fitts's law [FIT54]. STD.
- B-02 The label says the action: a verb and its object ("Create workspace", "Pay Rp 1.050.000"), never "Submit", "OK" or "Yes". One action keeps one name (W-02, F-05).
  Why: the label is the signifier of what will happen [NOR13]; match with the real world (heuristic 2 [NIE94]) [DM]. THEORY.
- B-03 One filled primary button per view or section. The secondary action is an outline or plain text beside it ("Cancel"), never a second filled button, and a link-looking text is not used for the primary action (V-01).
  Why: Hick-Hyman [HIC52, HYM53]; a single salient target is found preattentively [TRE80]. EMP.
- B-04 Loading keeps its width: while a request runs the label is replaced by a spinner inside a button of the same width, the button is disabled, and one click sends exactly one request (check the request count in tests).
  Why: a button that changes width moves under the pointer and causes missed clicks and layout shift [CWV]; disabling prevents duplicate submissions (heuristic 5 [NIE94], I-02) [DM]. EMP.
- B-05 Focus is a ring: a 2px solid outline in the accent (the text color where the accent does not reach 3:1 against what it sits on) with a 2px offset on every focusable element (button, input, link, chip). Changing only the border shade or color does not count as a visible focus.
  Why: WCAG 2.4.7 focus visible, 2.4.11 focus not obscured and 1.4.11 non-text contrast (3:1) [WCAG]; a shade-only change is easy to miss [DM]. STD.
- B-06 Disabled says why: a disabled control has a visible reason beside it or in a hint linked with `aria-describedby` ("Choose a return date first"), and looks different in more than contrast. The audit reports `disabledWithoutReason`.
  Why: heuristic 1 and heuristic 9 [NIE94]; a dead control with no explanation is a silent failure. WCAG exempts a disabled control from contrast, but not the need to understand the form (3.3.2 [WCAG]) [DM]. THEORY.
- B-07 Secondary actions of a card or row (open, logs, settings, copy) go behind one overflow menu. The card keeps at most one visible action, and the menu button has an accessible name (A-04) and a 44px target (A-02).
  Why: fewer equal choices on every card (Hick-Hyman [HIC52, HYM53]) and one filled primary per screen (B-03) [DM]. PRA.

## Status badges and states

- G-01 Four hues, four meanings: success (green), warning (amber), danger (red), neutral (gray). Every status maps to one of them; no other hue marks a status (C-02). An info state uses the neutral hue, or the style file's info hue.
  Why: color meaning is a learned convention that must stay stable (heuristic 4 [NIE94]); more hues than meanings makes the column unreadable at a glance [DM]. THEORY.
- G-02 Tint, do not fill: a status badge is a tint of its hue (about 12% as the background) with the stronger shade of the same hue as text, and the text contrast is measured (C-03). A solid fill is kept for the one primary action (C-09). Where the style defines status as flat fills (Bauhaus, Neo-Brutalist, Retro) the style's recipe wins and G-03 still applies.
  Why: a solid fill gives every status the weight of a primary button; a tint keeps the status quiet and the name first [DM, VRE33]. CONV.
- G-03 One icon per status next to its word (paid: check, pending: clock, failed: cross), from one icon set at 16 to 20px, hidden from screen readers when the word is present (M-04, A-04). Never color alone.
  Why: WCAG 1.4.1 use of color [WCAG, BIR12]. STD.
- G-04 Label the state, not the action: "Paid", "Pending", "Failed" say what is true now; "Pay" and "Fail" say what to do or what happened.
  Why: match with the real world and visibility of system status [NIE94] [DM]. THEORY.
- G-05 The badge never beats the name: its text is not larger or heavier than the name of the item it qualifies. It modifies the item; it is not the item.
  Why: hierarchy by size and weight (V-02) [DM]. CONV.
- G-06 In a dense list or grid of cards, a small colored dot plus one word is enough for status. The word stays (G-03).
  Why: many repeated statuses stay quiet while still not relying on color alone (WCAG 1.4.1 [WCAG]) [DM]. CONV.
- G-07 A list of transactions or events carries three facts on every row: who or what, how much, and which way (a + or - sign and the word, not only a color).
  Why: WCAG 1.4.1 use of color [WCAG]; the banking example shows direction before anything else is read [DM]. STD, PRA.

## Tables and lists

- L-01 Numbers are right-aligned with tabular figures (`font-variant-numeric: tabular-nums`), text is left-aligned, and a header aligns with its column.
  Why: right-aligned digits line up by place value, so a column reads like a receipt and can be compared at a glance [DM, BRI04]. The audit reports `tableNumbersNotRight` and `tableNumbersNotTabular`. CONV.
- L-02 Rows are separated by one hairline and a hover or focus state. No zebra stripes unless the table is very wide (about 12 columns or more).
  Why: stripes compete with the content and make every row shout; a hairline plus hover does the job [DM]. The audit reports `tableZebra`. CONV.
- L-03 Row height is a decision. The default is tall enough that a row holding a control meets A-02 (44px). An opt-in compact density may go down to 32px only if controls stay 24px or more with spacing (WCAG 2.5.8); a comfortable density (about 56px) suits review work. Name the densities after the work (for example Ops, Everyday, Review) in `DESIGN.md`.
  Why: density reads as competence to experts, but cramped rows hurt touch targets [WCAG 2.5.8, DM]. STD (target floor), CONV.
- L-04 An empty cell shows a dash, not a blank, so "missing" differs from zero and from "still loading". Long text truncates to one line with the full text on hover and focus; numbers and IDs never truncate; a row never wraps to a second line.
  Why: a blank cell is a question to the reader; one line per row keeps the grid scannable (visibility of status, heuristic 1 [NIE94]) [DM]. The audit reports `tableEmptyCells`. CONV.
- L-05 Row actions appear on hover and on keyboard focus and are always reachable by keyboard; on touch they sit behind a kebab menu (B-07). There is no permanent column of identical icons, and the sort arrow shows only on the active column.
  Why: fifty rows of identical icons are noise; reveal on focus keeps keyboard users equal to pointer users (A-01 [WCAG]) [DM]. STD (keyboard), CONV.
- L-06 A horizontal list or carousel lets the next card peek (about a third visible) so the swipe is implied; cards that fit exactly hide that more exists.
  Why: closure, the eye completes a shape that is cut off, so a card cut by the edge reads as "more beyond" [WER23]. The reel measured 0% of the next card showing against 32% in its demo; the figure comes from that one demo, so "about a third" is CONV. THEORY (closure), CONV (the number).

## Navigation and information architecture

- N-01 Each set of parallel choices (navigation, filter chips, tabs) contains only what the task needs. When a set grows beyond what can be scanned at a glance (about 5 to 7 items), group it under headings or collapse it.
  Why: decision time grows logarithmically with the number of choices (Hick-Hyman [HIC52, HYM53]), but a 2020 CHI paper argues that the law is often misapplied to interfaces and that choice time can be close to constant when people scan a familiar list [HIC20]; so the law supports a short list, not a number. Grouping supports scanning [WER23]. The number 7 is a CONV threshold only: Miller's 7 plus or minus 2 is about memory, not visible menus, and recent estimates put working memory nearer 4 chunks [MIL56, COW01]. THEORY (principle), CONV (number).
- N-02 The user always knows where they are: active nav state, page title, breadcrumbs when the structure is deep.
  Why: heuristic 1 visibility of system status [NIE94]; WCAG 2.4.2 page titled and 2.4.8 location [WCAG]. STD.
- N-03 Follow conventions users already know (logo links home, magnifier means search, cart top right).
  Why: users spend most of their time on other sites and expect yours to work the same way (Jakob's law [NIE00]). PRA.
- N-04 Every link and button has a real destination or behavior. Unbuilt features are removed or labelled as not available.
  Why: a control is a promise (signifier [NOR13]); broken promises lower credibility [FOG03]. EMP.
- N-05 A toolbar or menu shows the 3 to 5 tools people use every day, gives one of them the accent, puts a word under or beside every icon (except the universally known ones, M-04), moves rare tools behind "More", groups what is left by job, and gives experts keyboard shortcuts. Twelve equal icons make people hunt.
  Why: decision time rises with the number of equal choices (Hick-Hyman [HIC52, HYM53]); labelled icons are recognised better (M-04 [WIE99]) [DM]. EMP, PRA.
- N-06 A dense app (back office, admin) offers keyboard shortcuts for frequent actions, shows each shortcut beside its action (menu or tooltip), and has one command palette (for example Ctrl or Cmd K) that reaches every action.
  Why: accelerators for expert users are heuristic 7 [NIE94]; "the UI answers first" is the Linear pattern [DM]. THEORY, PRA.
- N-07 Where the user chooses between alternatives (plans, car types, options), show about three to five up front with the recommended one marked and the rest behind one "more" control.
  Why: in the jam study 3% of the people who stopped at the 24-jar display bought against 30% at the 6-jar one [IYE00]; a later meta-analysis found the average effect small and dependent on conditions [SCH10], so the numbers are CONV and the full set stays reachable behind "more". Complements N-01. EMP (mixed), CONV.
- N-08 The row of navigation links holds destinations only. A command (Sign out, Delete account, Switch theme aside) belongs where its object lives: the account page or an account menu. A button is never styled to pass for a link inside the nav row.
  Why: a command next to a destination is hit by mistake and looks like navigation, which breaks the same-looks-same-behaves rule (V-07) and the 3 to 5 daily tools of N-05; sign out is rare and costs the user their session. tiketux and tiket.com both keep it under the profile or account area, not in the header row [OBS26]. PRA, CONV.
- N-09 The header is grouped by job. Destinations sit next to the brand; tools (language, theme) and then the account sit at the far right, with the account last and a wider gap between the groups than inside them. The order does not change from page to page.
  Why: items added one by one end up in an arbitrary order, and equal spacing reads as one flat list (proximity, V-04); tiketux.com and tiket.com both keep the account or Sign in at the far right and the destinations near the logo, so users look there first [OBS26]. PRA, CONV.
- N-10 On a phone the header is the brand plus one row of navigation. What does not fit becomes a conventional icon (M-04) or moves to the footer (help, language). A label hidden to save space is hidden visually only, so the accessible name stays; an icon-only link keeps a 44px target and, when it is the current page, a mark that is not text (a 2px underline), because an icon has no text to underline. Measure the number of rows at 375 and at 320px; a wrap at 320px is accepted only without horizontal scroll.
  Why: a header that wraps onto two rows pushes the content down on the screen where height is scarcest, and the reference sites move secondary items into a drawer or a bottom bar instead [OBS26]; hiding a label with display:none would remove the name from assistive tech (A-04). PRA, CONV (the 375px and 320px widths are the project's test sizes).
- N-11 A language switch names the other language in that language ("Bahasa Indonesia", "English") or by its short code ("ID", "EN"), remembers the choice (a cookie or the address), sets the page's `lang` attribute, and sits in the header only when there is room; otherwise it goes in the footer. Its accessible name says what it does ("Switch to Bahasa Indonesia").
  Why: a user who cannot read the current language must still recognise the target, so the label is in the target language; WCAG 3.1.1 and 3.1.2 need the `lang` attribute to follow the content. tiketux.com offers the language beside the account, tiket.com in its utility bar [OBS26]. STD (lang), PRA.
- N-12 A header sticks to the top only where the screen has height to spare: desktop width, about 1024px and up. It has a solid surface and the same border (no transparency over content, no extra shadow level), and the page sets `scroll-padding-top` equal to the header's height so a focused element or an anchor target is never hidden under it. On a phone the header scrolls away.
  Why: a sticky header keeps navigation within reach on long pages, but on a phone a two-row header would take about 15% of an 812px screen and compete with a fixed bottom bar (I-17); WCAG 2.4.11 (Focus Not Obscured) is the reason for the padding. A transparent-then-solid header only makes sense over a large hero image, and a hero is not part of every page, so contrast could not be measured (C-03). tiketux.com fixes a transparent header over its photo; tiket.com's header scrolls with the page [OBS26]. STD (2.4.11), PRA, CONV (the 1024px width).
- N-13 On a phone, 3 to 5 top-level destinations go in a bottom tab bar. Each tab is an icon with a word, the current one is marked by more than color (a heavier weight and a 2px line), every tab is at least 44px, the bar respects the device's safe area, and the page keeps enough bottom padding that nothing sits under it. The bar is left out of task pages (a car, a checkout, a form), which have their own way back and may carry a fixed total bar (I-17). When the destinations pass 5, the last tab is "More" and opens a drawer.
  Why: a destination that is always visible is recognised, not recalled, and costs one tap instead of two; the lower part of the screen is the part the thumb reaches. Hidden navigation behind a menu icon was found to be used less than visible navigation (Nielsen Norman Group, quoted from memory and not re-checked here, so EMP/CONV, not a law), which is why a hamburger is the fallback for many items, not the first choice for few. tiketux.com (3 tabs) and tiket.com (5 tabs) both do this on a phone and hide the bar on task pages [OBS26]. Complements N-10 (the header becomes brand plus tools) and N-02. EMP (mixed), PRA, CONV (the 5 and the 44px).

## Copy

- W-01 Use the user's words, plain language, active voice, sentence case.
  Why: match between system and real world (heuristic 2 [NIE94]); sentence case supports T-04 [TIN63]. THEORY.
- W-02 Buttons are verbs naming the result. One action keeps one name through the whole flow.
  Why: heuristic 4 consistency [NIE94]; WCAG 3.2.4 consistent identification [WCAG]. STD.
- W-03 Errors never blame the user and never show raw codes. They state the cause and the fix.
  Why: heuristic 9 help users recognize, diagnose, and recover from errors [NIE94]; WCAG 3.3.3 [WCAG]. STD.
- W-04 Nothing is stated as fact that was not checked. A number, price, policy, rating, testimonial or person comes from the product's own data or code or from a source you read; the product's behaviour (hold time, refund rule, fees) is read from its code or API description, and general facts about the field (documents, deposits, fuel rules) from public sources whose links are recorded in `DESIGN.md`. A page the product needs (help, FAQ, terms, product descriptions) is not left empty or filled with filler because the facts are unknown: research first, write from what you found, and mark as sample what the owner must confirm for their own business. A project that is only a demonstration may carry full content as long as it was researched. No decorative emoji in UI text.
  Why: the harm is a claim that does not match the real world, which lowers credibility once noticed [FOG03]; an empty page or generic filler costs the same credibility and helps nobody, so the rule demands checking, not silence. This was first written as a ban on content and was corrected by the owner on 2026-11-29. Emoji used as decoration fails M-01 [TUF83]. EMP.
- W-05 No fake urgency or scarcity. A countdown exists only for a real deadline (a booking hold, a sale that really ends) and does not reset on reload. "Only N left" appears only when it is true. A discount is shown only against the lowest price of the last 30 days. A code that "expires tonight" really does.
  Why: invented urgency is a dark pattern that lowers credibility once noticed (W-04 [FOG03]); the 30-day lowest-price comparison is the EU practice the reel cites [DM]. EMP (credibility), CONV (the 30-day rule is jurisdiction-specific).
- W-08 Costs that are not in the price (paid to a third party on the spot, a deposit, fuel, a driver's meal) are stated in their own block before the commit button, with the amount when it is known.
  Why: a cost found after committing reads as a hidden fee; tiket.com lists "These fees must be paid to the vendor/driver: fuel, driver's meal Rp75,000" above the total. Show only costs the data holds (W-04). Observed on tiketux.com and tiket.com (car rentals), 2026-11-29, logged out, one route each; a pattern seen on two live products, not a measured effect, so it is PRA and CONV.
- W-06 The headline and the lead line say what the product does and for whom, in concrete words ("Close the month in one afternoon"). No adjective slogans ("Supercharge your workflow with AI"). Test: the line contains at least one word about the product's real task.
  Why: M-08 forbids generic marketing lines; a headline made of adjectives could belong to any product and says nothing the visitor can check (credibility [FOG03]) [DM]. PRA.
- W-07 Proof is a real, attributable fact: a named quote with a role and a result with its unit ("We closed August in three hours. It used to take a week."), not a bare count such as "trusted by 10,000+ users" that nobody can check. With no real quote, leave the proof out (W-04).
  Why: unverifiable claims lower credibility [FOG03]; one specific, attributable quote is believable [DM]. EMP, PRA.
- W-09 Copy is concise, scannable and objective. Say it in about half the words, give it headings and lists, and replace promotional wording with facts a reader can check.
  Why: in a rewritten tourism site concise text raised measured usability 58%, a scannable layout 47% and objective wording 27%, and all three together 124% (three studies, 81 users) [MOR97]. The study is from 1997 and the site was small, so EMP (older), but the three changes still match how people read [NNG-F].

## Responsive and performance

- R-01 Design for the smallest screen first, then add for larger ones. Test at 320, 768, and 1280 px.
  Why: WCAG 1.4.10 reflow at 320 [WCAG]; mobile-first forces prioritisation of essential content [WRO11]. STD.
- R-02 Every image, video, and embed has dimensions or `aspect-ratio`. Lazy-load only below the fold.
  Why: unreserved space causes layout shift that makes users mis-tap (Cumulative Layout Shift [CWV]). PRA.
- R-03 No render-blocking third-party scripts.
  Why: delayed first render violates the 1 s attention limit [NIE93] and Largest Contentful Paint targets [CWV]. EMP.

Full citations: `references/sources.md`.
