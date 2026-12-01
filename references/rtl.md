# Right to left

Rules for a screen in Arabic, Persian, Urdu or Hebrew, or any screen with `dir="rtl"`. Read it before the passes when the screen is right to left. Where it differs from a rule in `SKILL.md`, this file wins for that screen.

Most RTL faults are a left to right screen with the words swapped: the text runs one way and everything around it runs the other. Fix the direction first, then apply the other rules.

Adapted from the RTL guide of unslop by Damir Sokolovsky (@heydamir), CC BY 4.0, https://github.com/heydamir/unslop. Keep this credit.

## Direction (X-01)

- The root carries `dir="rtl"` and the right `lang` (`<html lang="ar" dir="rtl">`). Without them the browser aligns text left, picks wrong fallback fonts and breaks punctuation at line ends.
- Use logical properties everywhere so the layout flips by itself: `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `text-align: start`, `border-start-start-radius`; in Tailwind `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `text-start`, `rounded-s-*`. A hard `left`, `right`, `ml-*`, `mr-*` or `text-left` is a bug waiting for the other direction.
- The whole screen mirrors: the sidebar goes right, the logo sits top right, the first action of a pair comes first from the right, back points right. Progress bars, sliders and steppers fill from the right. Never flip a container with `scaleX(-1)`: it mirrors the text too.
- Mirror icons that show direction or order (back, forward, chevrons, undo, redo, indent, reply, send, sidebar toggle). Do not mirror play and media controls, a clock, a checkmark, a search glass, a phone, a download arrow, logos, or anything with Latin letters.
- Mixed text: Latin words, numbers, code, emails and links inside an Arabic sentence go in `<bdi>` or `unicode-bidi: isolate`. Signed numbers (`+12%`, `-3`) go in `<bdi dir="ltr">`, or the sign jumps to the far side. User-typed names and titles go in `<bdi>`. Put `dir="auto"` on an inline element, never on a table cell. Inputs for email, URL, phone and codes stay `dir="ltr"` with `text-align: end`.

## Type, numbers and copy (X-02)

- Use a family drawn for the script with real weights, paired with a Latin family of the same design, not a Latin font that falls back to a system Arabic font. For example IBM Plex Sans Arabic with IBM Plex Sans (precise), Noto Sans Arabic with Noto Sans (neutral), Readex Pro (warm), Vazirmatn (Persian), Noto Naskh Arabic or Amiri for reading text and headlines. Hebrew: Noto Sans Hebrew, Heebo or Rubik. Cairo or Tajawal on everything is the Arabic Inter nobody chose.
- Letter spacing on Arabic is always 0, large display text included: tracking pulls joined letters apart. Arabic has no capitals and no italic (a slanted fake reads as broken): hierarchy comes from size, weight and color.
- Arabic looks smaller at the same size: body 15 to 17px (and never below 16px where T-05 applies), captions at least 13px. Line height 1.6 to 1.8 for body, 1.3 to 1.4 for headings, because dots and vowel marks clip at Latin leading. Do not justify and do not stretch words with tatweel.
- One digit system per screen: Western (0 to 9), Arabic-Indic or Persian forms, never mixed. Format with `Intl.NumberFormat("ar-EG")`, `"ar-SA"`, or `"ar"` with `numberingSystem: "latn"`, not by hand. Tabular figures stay on, and a column of numbers aligns to its end.
- Arabic punctuation: `،` `؛` `؟`, no space before, one after; quotes `«»`, chosen once. Copy reads as one register (Modern Standard Arabic unless the brand really speaks a dialect), not translated English word order. W-10 and W-11 hold: no exclamation, no greeting headline, no hype words (ثوري، سحري، مذهل، بلا حدود، بضغطة زر).
- Quoted scripture, hadith and poetry are copied exactly from a verified source, with their marks, and never rewritten, shortened or invented; where the source is missing, leave a labelled slot and say so. Set it in a face made for reading (Amiri Quran or a mushaf font), apart from the interface family, with no gradient, glow, outline or animation. Mark a verse end with ۝ (U+06DD) and its number in the screen's digits.
