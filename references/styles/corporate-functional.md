# Corporate Functional

Family: Clean and functional. Part of the style catalog in `../styles.md`.

The STD rules in SKILL.md (contrast, target size, focus, reflow) always win over any value here. Values are roles, not final hex: build the palette from the roles, then measure it (C-03, P-01). A style may raise contrast for headings, never lower body text below the SKILL.md rules.

- **Roots**: platform design systems built for product UIs: Material Design (elevation, 8dp grid) and Fluent / Carbon style enterprise systems [MAT].
- **Fits**: dashboards, admin panels, SaaS tools, internal apps, data-heavy screens.
- **Type**: one humanist or neo-grotesque sans (system-ui, Segoe UI, Roboto, Inter). Scale from one ratio starting at 16px (T-05); the 12 and 14px steps of Material are not used for body, helper or table text (T-02).
- **Color**: cool neutral ramp, one brand accent (often blue or teal), full semantic set (error, warning, success, info) used strictly for state.
- **Radius**: 4px controls, 8px cards and dialogs.
- **Border**: 1px neutral on inputs, tables, cards.
- **Shadow**: two elevation levels, each with a meaning: resting card and raised (menu, popover, sticky summary); a third modal level only for dialogs (D-01). Overrides P-03 because elevation is part of the system's meaning [MAT].
- **Density**: compact to medium. Tables, filters, and toolbars are expected.
- **Motion**: functional transitions 100-200ms for menus, dialogs, expansion.
- **Imagery**: icons with labels, charts, empty-state illustrations only if they explain the next action.
- **Signature options**: a well-designed data table; a clear status-color system; a strong primary toolbar.
- **Never**: decorative display fonts, editorial layouts, playful shapes.
- **References**: carbondesignsystem.com (IBM Carbon); m3.material.io (Material 3); primer.style (GitHub Primer); atlassian.design.
