# claude-ui-ux-skill

A skill for Claude Code that makes it build interfaces with some discipline: one design style per project, every decision written down with a reason, and a check at the end that measures the page instead of trusting the model's own report.

I made it because AI-generated UI tends to look fine in a screenshot and fall apart when you measure it. Low contrast on the main button, links that are 24px tall, a search box pushed out of line by its helper text, a "check your inbox" message on a form that sends nothing. This skill is my attempt to stop those things from shipping.

## What is in here

| Path | What it is |
|---|---|
| `SKILL.md` | The part Claude reads every time: a five-step workflow, 209 one-line rules, and a delivery checklist |
| `references/rules.md` | The same rules with the reason and evidence behind each one |
| `references/color.md` | How to choose a palette (method, what the research supports, meanings of hue families, ten measured starting palettes, chart colors) |
| `references/reading-and-interaction.md` | What the research adds on reading, scanning, input, motion, icons and onboarding: a table of findings, their strength and the rule each one touches |
| `references/backgrounds.md` | The 22 background treatments from a reel, mapped to the styles, with what each costs and the limits on using one |
| `references/styles.md` | A short index of the twelve styles. Each style has its own file in `references/styles/` with roots, tokens, a "never" list, and reference sites, so only the chosen one is read |
| `references/rtl.md` | Rules for Arabic, Persian, Urdu and Hebrew screens: direction, icons, mixed text, type, digits, punctuation, scripture (X-01, X-02) |
| `references/generated-visuals.md` | When and how to use a generated image: the one-sentence subject, styles that work, prompts, objects, consent and fallback (M-16) |
| `references/sources.md` | Citations, with a note on which ones I actually verified |
| `references/signatures-log.md` | The signature decision logged for each project and style, so one is not reused (M-09) |
| `scripts/audit.js` | A script you run in the rendered page. It reports contrast, control sizes, horizontal overflow, misaligned form rows, the fonts, radii, borders and shadows actually used, and (added November 2026) the number of accent-colored elements, distinct font sizes and weights, heading leading, off-grid spacing, shadow levels, inputs with text under 16px and disabled controls with no stated reason, plus (added after a restyle in November 2026) the painted colors with their areas and hue families (`palette`) and the contrast in three bands (`contrast.bands`), the elements painted with the accent token (`accent`), the focus ring of the focused controls (`focusRing`), and both themes in one call (`window.__auditThemes`) |
| `assets/gallery.html` | Open it in a browser to see all twelve styles side by side, then pick one |

## How it works

1. **Pick a style once per project.** Claude shows you the gallery and asks. The answer goes into a `DESIGN.md` in your project, and every later screen has to use the tokens from that file.
2. **Plan before building.** State the screen's one job, three details that only this product would have, and one deliberate "signature" decision.
3. **Build with the rules.** Each rule has an ID (`A-02`, `F-06`, ...) and an evidence tag: a standard (WCAG), a study, established theory, practitioner research, or plain convention. Conventions are marked as such, so a taste rule never gets passed off as a law.
4. **Run the checklist.** For a small change to an existing screen there is a quick mode (rule `Q-01`): it skips the planning and the full checklist and only measures what the change could affect.
5. **Measure.** Items marked MEASURE need real numbers from `audit.js`. If there is no browser, the honest answer is "not measured", not "yes".

The twelve styles: Modern Minimal, Corporate Functional, Dark Precision, Editorial, Elegant, Organic, Retro, Japanese Calm, Neo-Brutalist, Playful, Expressive Glass, Bauhaus Geometric.

## Install

Clone it into your Claude Code skills folder under the name `ui-ux-rules`:

```bash
git clone https://github.com/razzaq44/claude-ui-ux-skill ~/.claude/skills/ui-ux-rules
```

For one project only, clone it to `.claude/skills/ui-ux-rules` inside that project instead. After that, Claude loads it when you ask for any UI work, or you can call it directly with `/ui-ux-rules`.

On Windows the global folder is `C:\Users\<you>\.claude\skills\ui-ux-rules`.

## Using the audit script

Open your page in a browser, then paste the contents of `scripts/audit.js` into the console, or run it through whatever browser tool your agent has. It returns JSON. Set `window.__auditThemes = ['light', 'dark']` first to measure both themes in one call, and run it once at a 320px viewport. Two things to know:

- It reports which theme was actually active. Browsers sometimes switch back on their own, so check that field.
- It ignores background images. Text sitting on a photo needs a manual check against the darkest and lightest part of the image.

## What I have and have not tested

I tested it by building a handful of small pages with it, mostly blogs plus a few screens of an internal web app, and comparing against the same brief built without the skill. It caught real problems (low contrast, small tap targets, mismatched fonts and radii) and I tightened rules each time it missed something. That is the whole evidence base: one person, one model, a small number of runs.

Be careful with these:

- It does not replace testing with actual users. It only enforces the parts that can be checked by rules and measurements.
- A page can pass every rule and still feel flat. The "signature" and "three details" rules push against that, but taste is not something a checklist can guarantee.
- Some citations are from secondary sources. `references/sources.md` says which ones I checked and which I did not.
- The reference sites listed for each style change over time. Check one is still live and still in that style before relying on it.

## Credits and copyright

This repo contains my own text, code and design tokens. It does not include anyone else's assets, images, logos, fonts, or page code. Reference sites are plain links for studying principles, and the studies and standards are cited, not copied. The gallery loads fonts from Google Fonts at view time; those fonts have their own open licences. Product and company names (Linear, Vercel, Raycast, IBM Carbon, Material Design, Apple, MUJI, and so on) belong to their owners, and nothing here is affiliated with or endorsed by them. See [NOTICE.md](NOTICE.md).

## Contributing

Issues and pull requests are welcome, especially:

- a rule that was too vague and let something bad through (that is how `A-02` and `F-06` got written),
- a source that is wrong or outdated,
- a style that is missing, as long as it fills in the template in `references/styles/_adding-a-style.md`.

## Licence

MIT. See [LICENSE](LICENSE).

## Credits

Rules M-14 to M-16, T-13, T-14, W-10, W-11, I-25, L-07, G-08, V-13, X-01 and X-02, and the two files `references/rtl.md` and `references/generated-visuals.md`, adapt ideas from unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licensed CC BY 4.0: https://github.com/heydamir/unslop.
