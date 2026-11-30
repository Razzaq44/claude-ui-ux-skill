# Color: method, evidence, meanings and starting palettes

Read this file whenever a palette is chosen or changed (Q-01: a palette change is never quick mode). The rules are C-01 to C-23 in `SKILL.md`; this file gives the method behind them, what the research does and does not support, and measured starting points. Everything here is a starting point to be shifted (C-11), never a finished brand palette.

Evidence tags as in `rules.md`: STD, EMP (study), THEORY, PRA (practitioner), CONV (convention). Sources are in `sources.md`.

## 1. Method

1. **Write the brief in `DESIGN.md`**: the subject, who uses it, in which country, and the mood (calm, urgent, formal, playful). Without a brief no hue can be justified.
2. **Collect hue candidates from the subject itself** (signage, uniforms, tools, packaging, a regulator's marks), then from the product type in section 5. Record the starting hue as an angle (oklch hue, 0 to 360) and its source (C-11).
3. **Budget lightness and chroma before hue** (C-17). Large areas get low chroma; one small area gets high chroma. Saturation and brightness move feeling more than hue does [VAL94, WIL18].
4. **Shift the start.** Move the hue by at least 10 degrees, or change the chroma visibly, away from the nearest library default (C-11). Write the start and the shift.
5. **Build each ramp by tone** in a perceptual space (oklch, or HCT as in Material 3), at fixed lightness steps, with chroma tapered at both ends and clamped to the display gamut (C-18). Typical oklch lightness steps: 0.97, 0.94, 0.88, 0.80, 0.70, 0.62, 0.52, 0.44, 0.36, 0.26, 0.17. Name roles, not steps (bg, surface, text, muted, line, accent, on-accent).
6. **Fix the accent's lightness by the text on it.** In the light theme an accent near oklch lightness 0.55 to 0.62 usually gives 5:1 against white text; in the dark theme, 0.66 to 0.75 against dark text. Measure; do not estimate (C-03).
7. **Keep the semantic hues fixed** (section 4) and check them for color vision deficiency (C-20).
8. **Derive the dark theme from the same hues** (C-06): neutral lightness about 0.17 for the page and 0.21 for cards, text near 0.94, a lighter accent with dark text on it. Re-measure every pair.
9. **Verify**: contrast of every role pair, the painted colors, `hueFamilies` and the accent count with the audit (C-08, C-09), the contrast bands (C-26), the blur test, and a color-vision-deficiency simulation (C-20).

A palette is delivered as roles with the measured contrast of each pair, never as a row of swatches (C-18); see section 7 for why.

## 2. What the research supports

| Finding | Source | What it means for the work | Tag |
|---|---|---|---|
| Color-emotion associations share a common core across 30 nations (4,598 people, 22 languages, mean pattern correlation r = .88), and nation adds variation on top, larger between distant languages and regions | [JON20] | Meanings are a good first hypothesis, not a rule: check them with users of the market (C-21) | EMP |
| Saturation and brightness have strong, consistent effects on pleasure, arousal and dominance; hue matters less. In the fitted model pleasure rises with brightness and saturation, arousal rises with saturation and falls with brightness | [VAL94], later work [WIL18] | Keep large surfaces light or dark and low in chroma; spend chroma on one accent (C-17) | EMP |
| Hue effects are small and depend on context. Red in achievement settings tends to push toward avoidance and blue toward alertness, but several red findings are contested | [ELL14], [ELL15] | Do not justify a choice with "red makes people act"; use red for error because the convention is learned (C-02), not for a psychology claim | EMP (mixed) |
| Liking for a color follows how people feel about the things that have that color (sky and water for blues, rotten food for browns); the model explains about 80% of the variance in the authors' data | [PAL10] | Blue and green are broadly liked, brown and olive broadly not; a brown product needs a reason and a clean neutral beside it | EMP |
| In brand logos red reads as exciting and blue as competent | [LAB12] | Use as a hypothesis for a logo or hero, not as a UI rule; the studies are marketing studies on logos | EMP (marketing) |
| Visual preference differs by age, gender, country and education (2.4 million ratings of 430 websites, about 40,000 people) | [REI14] | No palette fits everyone; for a broad public stay moderate in colorfulness and test with the target group (C-16) | EMP |
| For pairs of colors, perceived harmony follows hue similarity; analogous pairs are preferred over complementary pairs; there is no support for "harmony of contrast"; Itten's gray-mixing criterion has not been tested | [SCH11] | Surfaces in one hue family; contrast is for the one thing to notice (C-19). Do not write "complementary scheme" as a reason | EMP, THEORY |
| About 8% of men and 0.4% of women of European origin have red-green deficiency; a palette of eight colors (Okabe and Ito) was designed to be told apart by all color vision types; color alone can never be fully safe | [BIR12], [OKA08] | Never encode state by hue alone; differ in lightness and add an icon or word (C-20) | EMP, STD |
| Category colors can be assigned from how strongly a term is tied to a color name (a banana is yellow) | [SET15] | For chart series and status names, pick the hue people already attach to the word (C-23) | EMP |
| WCAG 2 contrast ratios overstate contrast for dark colors; APCA gives a signed Lc value that depends on font size and weight and is a candidate for WCAG 3, with no consensus yet | [APCA] | Keep WCAG 2 as the standard (STD); in the dark theme also check APCA as a cross-check and tag it CONV | STD, CONV |
| Oklab and oklch separate lightness, chroma and hue well enough to make ramps and gradients; whether oklch lightness is the best axis for a scale is debated (Material 3 uses CAM16 tone); gamut limits apply | [OTT20], [MAT] | Use either; always clamp to gamut and measure the result | PRA |

Not supported by the sources found: that complementary or triadic schemes are harmonious, that a given hue raises sales or conversion, and that a hue has one fixed meaning everywhere.

## 3. Meaning of the main hue families

Use meaning for choosing a start and for explaining the choice; never as proof. "Convention" means learned, stable in the market and worth keeping.

| Hue family | Usual meaning in an interface | Evidence and caution | Tag |
|---|---|---|---|
| Red | Error, danger, stop, urgency; also love and excitement | Strongest learned convention for state (C-02). Draws attention fast, so keep it rare. Avoid red as a primary action color in products where red also means error | CONV, EMP (mixed) |
| Orange, amber | Warning, energy, warmth | Amber needs dark text (white on amber fails contrast). Good second signal after red | CONV |
| Yellow | Caution, highlight | Among the least pleasant hues in the emotion data [VAL94]; keep it for small marks, never for text or a large surface | EMP |
| Green | Success, go, growth, nature, money | Broadly liked [PAL10, VAL94]. The red-green pair is the one most people with deficiency cannot separate (C-20) | CONV, EMP |
| Blue | Trust, competence, calm, information | Broadly liked [PAL10], tied to competence in logos [LAB12], but it is the default of banks, hospitals and governments, so it costs distinctiveness (C-11) | EMP, CONV |
| Teal, cyan | Clean, medical, fresh | Pleasant in the emotion data [VAL94]; a good move away from default blue | CONV |
| Purple, violet | Creative, premium, imaginative | Pleasant in the emotion data [VAL94]; the meaning is weak and varies by market | CONV |
| Pink, magenta | Playful, youthful, expressive | Meaning is strongly tied to audience and market; test it | CONV |
| Brown, olive | Earth, craft, coffee, wood | Broadly disliked as a color of its own [PAL10]; use it only when the subject is brown, beside a clean neutral | EMP |
| Black, white, gray | Neutral, formal, minimal | Carry the structure, not the brand (C-01, C-10) | CONV |
| Gold, bronze | Premium, heritage | No evidence beyond convention; keep chroma low so it reads as metal, not as yellow | CONV |

Cultural note: the cross-national study found a common core with variation tied to language and geography [JON20]. When the market is one country, ask a handful of its users what the main hue means to them before it is fixed.

## 4. The semantic set (fixed)

Four hues, four meanings (G-01), always with a word or an icon (C-02, G-03). Measured values, text on the card color (white in the light theme, oklch lightness 0.21 in the dark theme):

| Meaning | Light text | Ratio on white | Dark text | Ratio on dark card |
|---|---|---|---|---|
| Success (green, oklch hue 155) | `#016035` | 7.7 | `#72D699` | 9.9 |
| Warning (amber, hue 75) | `#6C4701` | 8.3 | `#E7B369` | 9.3 |
| Danger (red, hue 28) | `#892A24` | 8.7 | `#FFA194` | 9.1 |
| Neutral (the muted text role) | from the palette | 7.3 or more | from the palette | 8.7 or more |

For tinted badges (G-02) use about 12% of the hue over the card color and re-measure the text on it.

## 5. Starting palettes by product type

Each row is a generated starting point, not a brand: hue and chroma in oklch, a neutral family tinted with the same hue (C-10), one accent, and the dark-theme counterpart. Every pair was measured with the WCAG 2 ratio: body text on the page 14.2 or more (light) and 16.0 or more (dark), muted text 7.3 or more (light) and 8.7 or more (dark), border on card 3.1 or more, accent against white text 5.0 or more, dark accent against dark text 7.0 or more. The hue families are chosen from the evidence in section 2 and the meanings in section 3, so every entry is CONV. To use one: take the hue, shift it (C-11), and write the start and the shift in `DESIGN.md`.

| Product type | Why this hue family | Light: page, text, muted, line, accent | Dark: page, card, text, accent | Hue, accent chroma |
|---|---|---|---|---|
| Transport, rental, navigation | Road-information blue is already read as "go this way"; broadly liked | `#EFF6FD` `#192532` `#495766` `#89939E` `#0271C2` | `#0B1015` `#14191E` `#E6ECF2` `#3BA1FF` | 250, 0.17 |
| Health and clinics | Teal reads clean and calm and avoids the default blue of hospitals | `#ECF8F8` `#10282A` `#425B5C` `#839595` `#017B80` | `#091111` `#121A1A` `#E4EDEE` `#20ACB3` | 200, 0.11 |
| Finance and insurance | Deep blue for competence; low chroma so it reads serious | `#F1F5FE` `#1C2433` `#4C5666` `#8A919D` `#3D6CC6` | `#0D0F15` `#15181E` `#E7EBF2` `#689BF9` | 262, 0.15 |
| Food and restaurants | Warm red-orange for appetite and energy (the appetite claim is weak evidence) | `#FDF3EF` `#311F19` `#645049` `#9E8E89` `#C2460D` | `#140E0B` `#1D1714` `#F2E9E6` `#F77647` | 40, 0.17 |
| Education and children | Violet is pleasant and unclaimed by banks; higher chroma for energy | `#F5F4FD` `#252131` `#565265` `#93909E` `#8054D6` | `#100E14` `#19171D` `#EBEAF1` `#AA88FF` | 295, 0.19 |
| Wellness and nature | Green for growth, low chroma so it stays calm | `#F0F8F1` `#19281C` `#4A5A4D` `#88948A` `#2A7D43` | `#0C110D` `#141A15` `#E7EDE8` `#5DAD70` | 150, 0.12 |
| Luxury and hospitality | Bronze-gold at low chroma reads as metal; the neutral carries the page | `#F9F4EC` `#2C2213` `#5E5443` `#999185` `#8E691F` | `#120F0A` `#1B1812` `#EFEBE4` `#BD9650` | 80, 0.10 |
| Developer and AI tools | Indigo-blue on near-black suits long reading sessions; dark is often the default theme | `#F2F5FD` `#202333` `#505466` `#8E929F` `#5964D4` | `#0E0F15` `#17181E` `#E9EBF2` `#8394FE` | 275, 0.17 |
| Games and entertainment | Saturated violet on near-black for atmosphere; keep body text on the neutral | `#F7F3FC` `#272030` `#595163` `#958F9C` `#924CD2` | `#110E14` `#1A171D` `#EDEAF1` `#BE7DFF` | 305, 0.20 |
| Government and public service | Mid blue at moderate chroma for plainness and trust | `#F0F6FD` `#1A2532` `#4A5666` `#8A939F` `#346FB8` | `#0C1015` `#15191E` `#E7ECF2` `#639FEC` | 255, 0.13 |

Notes: the card is white (`#FFFFFF`) in every light theme and the on-accent text is white; in the dark theme the on-accent text is the page color. Three rows sit in the blue family (250, 255, 262); that is the market's habit, and it is a reason to shift the hue, not to copy the row.

## 6. Categorical colors for charts and legends

- Use at most eight hues, and a different lightness as well as a different hue (C-20, C-23). The Okabe and Ito set is a safe default for categories: `#E69F00`, `#56B4E9`, `#009E73`, `#F0E442`, `#0072B2`, `#D55E00`, `#CC79A7` and black (recalled; confirm at jfly.uni-koeln.de/color [OKA08]).
- Label the series directly or add a pattern or marker; do not rely on a legend of similar hues.
- When the categories are named things, give each the hue people already attach to the word [SET15]; keep that hue stable across the product.

## 7. What a swatch list leaves out (a measured example)

A widely shared kind of palette post shows six swatches as a stack: three steps of one dark hue, one pale tint, one cream and one warm vivid color. One such post seen on 2026-11-29 [FTU] gave `#0B132B`, `#1C2541`, `#3A506B`, `#5BC0DE`, `#F4D6B0` and `#D97706`. Measured with the WCAG 2 ratio, only some pairs can carry text or a border:

- Good: cream (`#F4D6B0`) on the darkest navy 13.2, cyan (`#5BC0DE`) on the darkest navy 8.8, amber (`#D97706`) on the darkest navy 5.8, cream on the slate (`#3A506B`) 5.9.
- Not usable: amber on cream 2.3, cyan on cream 1.5, the slate against the darkest navy 2.2 (a border would be invisible), the two darkest navies 1.2.

So the post is a mood board. It names no roles, no pairs and no contrast, which is what turns swatches into a palette (C-18). The structure itself is sound for a dark theme: a cool dark family with one warm accent, the warm hue standing apart so it is noticed (isolation effect).

## 8. Roles, scales and scheme candidates (C-08, C-19)

**The five roles** (as Realtime Colors uses them [RTC]):

| Role | Used for |
|---|---|
| Text | body and headings |
| Background | the page |
| Primary | the main action and the main sections; may fill large areas |
| Secondary | quieter buttons, info cards, panels, tinted surfaces |
| Accent | highlights, links, check marks, small marks |

**One scale per hue**, 9 to 12 steps from light to dark (Radix: 1-2 backgrounds, 3-5 components, 6-8 borders, 9-10 solids, 11-12 text [RDX]). Build each scale by tone in oklch (C-18). A product with two brand colors makes every other color as a shade of them. Three to five colors with their shades; no more than six hue families.

**Scheme candidates.** Take the base hue H from the brief (C-11), make the brand color at the step the zone needs, and take the other hues from a scheme. The offsets are the conventional wheel positions (CONV), and the research does not promise that a scheme is beautiful (rule C-19). Show the candidates on the real screen and let the user choose, then measure every pair.

| Scheme | Other hues | What it gives |
|---|---|---|
| Monochromatic | none; shades of H | calm and cohesive; hierarchy comes from lightness and weight |
| Analogous | H and H +/- 30 | cohesive; the action separates by lightness and chroma |
| Complementary | H and H + 180 | the clearest contrast; use the second hue small |
| Split-complementary | H, H + 150, H + 210 | contrast with less tension |
| Double-split-complementary | H, H + 30, H + 150, H + 210 | colorful; keep one hue for the accent only |
| Triadic | H, H + 120, H + 240 | lively and balanced |
| Square | H, H + 90, H + 180, H + 270 | bold; needs a strong neutral |
| Rectangle | H, H + 60, H + 180, H + 240 | balanced and dynamic |
| Compound | two or more non-adjacent hues | bold and unusual; check every pair |
| Achromatic | black, white, gray | plain and formal; the brand then lives in type and photos |

**Fit to the subject** (C-26): put the candidate beside the real photos and the product's own colors before choosing.

## 9. Checks before delivery

- Every role pair measured, in both themes (C-03, C-06).
- Area split and accent count from the audit; the blur test shows large shapes with one clearly strongest (C-08), and the palette beside the real photos (C-26).
- Color-vision-deficiency simulation of the semantic and chart colors; every state also has a word or an icon (C-20).
- The start hue, its source, the shift and the evidence tag are written in `DESIGN.md` (C-11, C-16).
- No palette copied from a brand and no library default (C-11).
