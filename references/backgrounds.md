# Background treatments: a vocabulary, and the limits on using it

Read this file when a page, hero or empty state is described as "flat" and someone wants texture, pattern or depth behind it. The rule is C-24 in `SKILL.md`. This is a vocabulary of treatments with the styles they belong to and what each one costs; it is not evidence that a textured page works better than a flat one. No source found shows that, and several of the rules below (M-01, C-07, C-15) point the other way.

## 1. Where the list comes from

A short reel by Charles Liu, "22 Backgrounds to Make Designs Less Flat" (Facebook, viewed 2026-11-29 [LIU]), names 22 treatments in 30 seconds. It gives no rules, no numbers and no evidence, and its caption is hashtags only. The names are used here as a vocabulary, and each is mapped to the skill's styles (`references/styles/`) and to the rules it touches. "Less flat" is a practitioner's opinion; the skill's position is that a flat page is fine when the hierarchy is clear, and that texture is a style decision with a reason (S-03, M-06).

## 2. The 22 treatments

| # | Treatment | Fits these styles | What it costs or needs |
|---|---|---|---|
| 1 | Felt texture | Organic, Japanese Calm, Retro | Keep contrast low and the pattern fine; a tiled noise or a small texture file |
| 2 | Fluted glass | Expressive Glass | Backdrop blur is expensive on phones; text over it is measured at its lightest and darkest stripe (C-15) |
| 3 | Thermal gradients | Expressive Glass, Playful | A gradient: oklch interpolation, a middle stop, grain, text checked at the weakest point (C-12) |
| 4 | Water ripples | Organic, Japanese Calm | If it moves it needs `prefers-reduced-motion` and a pause (A-06); a still image is enough |
| 5 | Speckled graphite | Neo-Brutalist, Retro, Modern Minimal | Speckles under text lower legibility; keep text on a solid card |
| 6 | Single-hue landscapes | Editorial, Elegant, Japanese Calm | Fits a travel or place subject; one hue keeps it quiet (C-17) |
| 7 | Blueprint grids | Dark Precision, Corporate Functional, Bauhaus Geometric | Cheap (CSS lines); fits technical products; keep lines near the page tone |
| 8 | Halftone | Retro, Neo-Brutalist, Bauhaus Geometric | Dots can vibrate against text; use for shapes and images, not under paragraphs |
| 9 | Grainy gradients | Expressive Glass, Playful | As 3; grain as a small tiled image or SVG noise |
| 10 | Grass texture | Organic | Subject-specific (nature, garden, sport); a photo, so check weight (R-02) |
| 11 | Dithered images | Retro, Neo-Brutalist, Dark Precision | The dither also lightens the file; text goes on a card, not on the dither |
| 12 | Paper texture | Editorial, Elegant, Organic, Japanese Calm | Fine and low contrast; a very light tile |
| 13 | Contour lines | Organic, Editorial, Dark Precision | Fits maps, terrain and outdoor products; an SVG; keep it faint |
| 14 | Cloud sky | Playful, Organic, Modern Minimal | Fits weather, travel and flights; a photo or a gradient; text needs a scrim (C-15) |
| 15 | Pixel mosaics | Retro, Neo-Brutalist, Playful | Strong pattern; keep it to the hero edge |
| 16 | Lens distortion | Expressive Glass, Playful | Heavy effect, best as a still image; no text on the distorted part |
| 17 | Stippled gradients | Retro, Editorial, Bauhaus Geometric | As halftone; print-like |
| 18 | Square dot grids | Dark Precision, Corporate Functional, Modern Minimal | Cheap (CSS radial gradients); quiet; fits tools and canvases |
| 19 | Blurred photos | Modern Minimal, Elegant | The photo must show the real subject (M-05); a scrim for text (C-15) |
| 20 | Iridescent shapes | Expressive Glass, Playful | Several hues at once; it breaks C-09 unless the shapes are the product's identity |
| 21 | Impressionist paintings | Elegant, Editorial | Needs a licence for the painting; take the idea, never someone else's asset (S-05) |
| 22 | ASCII and pixels | Dark Precision, Retro, Neo-Brutalist | A developer-culture signal; monospace and a text alternative if it carries words (A-04) |

## 3. Using one

1. **Decide whether the page needs it.** If the hierarchy already works, leave it flat. If the page feels empty, first check the content (U-03, M-08), not the background.
2. **Pick from the chosen style's row.** A treatment from another style breaks S-03. Write the choice and the reason in `DESIGN.md`; it can be the M-06 signature, but only one.
3. **Put it on one region**: the hero, an empty state or a page edge. Never directly behind body text, a form or a table; body text sits on a solid card (C-08 keeps the page and the card as separate zones).
4. **Measure at the busiest point.** The audit does not see background images. Sample the lightest and the darkest spot under any text and check C-03 there, or put a scrim under the text (C-15). Do it in both themes (C-06); a texture built for the light theme usually fails in the dark one.
5. **Keep it light.** Prefer CSS, SVG and tiled noise to full-size photos; give images dimensions and lazy-load those below the fold (R-02); do not block rendering on them (R-03).
6. **Keep it decorative.** The background carries no information: an empty `alt` or a CSS background, no meaning that exists only in the pattern (A-04, M-01).
7. **Check motion.** An animated background needs `prefers-reduced-motion` and a way to pause it after 5 seconds (A-06).
