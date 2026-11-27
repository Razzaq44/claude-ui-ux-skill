# Adding or changing a style

Only read this when adding a new style or editing the catalog.

## Catalog limits

- At most 4 families and at most 4 styles per family (16 in total).
  Why: the choice is asked through AskUserQuestion, which allows 4 options per question; decision time also grows with the number of options (Hick-Hyman [HIC52]). Choice overload findings are mixed in replications [IYE00, SCH10], so the limit is a usability safeguard, not a proven threshold. CONV.
- A new style is added only through the Style template below, with every field filled, at least one verifiable reference, and a rendered panel in the gallery that passes contrast and 320px measurement.
- A new style may not duplicate an existing one. If its traits overlap more than half of an existing preset, it becomes a variant note inside that preset instead.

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
