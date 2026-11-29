# Reading, scanning, input and learning: what the research adds

Read this file when a rule about text, scanning, touch targets, motion, forms, icons, onboarding or progress needs a reason, or before overruling one. The rules are in `SKILL.md`; the reasons are in `rules.md`; this file lists what the research says, how strong it is, and what it changed. Sources are in `sources.md`. Evidence tags as in `rules.md`.

Status column: **confirms** (the existing rule already holds), **refines** (the rule's wording or reason changed), **new** (a rule was added), **limits** (the evidence is weaker than a rule might suggest).

## 1. Summary

| Topic | What the research says | Strength | Status | Rule |
|---|---|---|---|---|
| Print size | Reading speed rises with print size up to a critical size, then plateaus; typographers measure physical size, vision scientists angular size, and the viewing distance of a phone differs from a desktop [LEG11] | Review | refines | T-02 |
| Choice of font | In 352 readers and 16 fonts the fastest font beat the slowest by about 35% for the same person, comprehension stayed near 90%, no font suited everyone, and the font a person said they preferred was often not their fastest [WAL22] | Large online study | refines | T-09 |
| Fonts and dyslexia | In 48 readers with dyslexia and 12 fonts, sans serif, monospaced and roman styles beat serif, proportional and italic ones; special "dyslexia" fonts were not easier in later studies; larger text and wider spacing helped people with and without dyslexia [REL13] | One experiment, later mixed | new | T-12 |
| Line length | Longer lines were often read faster on screen and ease judgments did not match performance [DYS01, SHA05]; one study found no effect | Mixed | limits | T-03, T-08 |
| Margins | Margins around text improved reading speed and comprehension in one small study (20 people); leading changed preference, not performance; a "20% better comprehension" figure repeated online has no primary source [CHA04] | Small | limits | T-08 |
| Scanning | People read the web in an F, an E or an inverted L by default and in a "layer cake" of headings when the page allows; 232 users, thousands of pages [NNG-F] | Eye tracking | new | T-11 |
| Concise writing | A rewritten tourism site: concise text +58% measured usability, scannable layout +47%, objective wording +27%, all three +124% (81 users, 1997) [MOR97] | Old, three studies | new | W-09 |
| Working memory and choice | About 4 chunks, not 7; Miller's 7 was a rough figure [COW01]. Hick's law is robust as "more options slow choice" but is argued to be misapplied to interfaces, because people scan familiar lists instead of checking each item [HIC20] | Review, debate | refines | N-01 |
| Touch targets | One-handed thumb use needed about 9.2 mm for discrete and 9.6 mm for serial tasks; a replication found 6.8 mm enough on a small screen [PAR06]. A 44 CSS px target is about 11.6 mm on the reference pixel | Experiment, replicated | confirms | A-02 |
| Animation duration | Most UI animations take 100 to 500 ms; simple feedback about 100 ms, a panel or dialog 200 to 300 ms; too long is more common than too short [NNG-ANIM]. Animation has roles beyond decoration: keeping context, teaching, data encoding [CHE16] | Practitioner research, review | refines | I-06 |
| Motion sensitivity | Non-essential movement can cause dizziness and nausea in people with vestibular disorders (WCAG 2.3.3, level AAA); "reduce" should not mean "remove": replace movement with a fade or an instant change [WCAG] | Standard, practitioner | refines | A-06 |
| Inline validation | Validating when the user finishes a field improved success 22%, cut completion time 42% and errors 22%; validating while typing did worst; 22 people, 2009 [WRO09] | Small, old | confirms | F-03 |
| Icons | Concreteness helps people grasp an icon's meaning at first; complexity keeps costing search time afterwards [MCD99] | Norms plus experiments | refines | M-04 |
| Tutorials | Readers of tutorials and skippers had the same task success (91% and 94%), readers were not faster and found the tasks harder; 70 people, four simple apps [NNG-TUT]. Tips in context work better than a tour | One study | new | I-19 |
| Progress | A card with two stamps already given was redeemed by 34% against 19% for an empty card (secondary summaries of a field study); the effect is a head start, so it is only honest for progress the user really made [NUN06] | Field study, secondary | refines | I-15 |

## 2. What changed in the skill

New rules:

- **T-11** descriptive headings, short paragraphs and key words at the start of lines and list items, so the scanning patterns find the content.
- **T-12** upright body text in a common sans or a well made serif, no special "dyslexia" font, and room for larger text and spacing.
- **W-09** concise, scannable, objective copy.
- **I-19** teaching in context instead of a first-run tour.

Reasons added or sharpened (no new rule): T-02 (print size), T-03 and T-08 (the evidence is mixed), T-09 (no font is best for everyone), A-02 (thumb target studies), A-06 and I-06 (duration table, reduce not remove), F-03 (the numbers), N-01 (4 chunks, Hick's law contested), M-04 (concrete, simple icons), I-15 (real progress only).

## 3. What the research does not support

- That a given line length (55, 66 or 75 characters) is the best for comprehension. The 45 to 75 range stays as a comfort convention (T-03).
- That one font is the most readable for everyone, or that a dyslexia-specific font helps.
- That whitespace raises comprehension by a fixed percentage.
- That Hick's law proves "fewer options is always faster" in a real interface.
- That an artificial head start on a progress bar is harmless: it is a nudge with a documented effect, and showing progress the user did not make breaks the spirit of W-05.

## 4. Gaps that remain

Layout grids and spacing systems have little experimental evidence beyond Gestalt grouping; images and illustration; right-to-left and other scripts; settings and permissions flows; and data visualization, which has its own skill. Each should be researched the same way before a rule is written.
