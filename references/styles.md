# Design styles

Twelve styles in four families. The user picks one per project (rule S-01 in SKILL.md). Read only the file of the chosen style, not the others.

Each style file gives roots, tokens (type, color roles, radius, border, shadow, density, motion), imagery, signature options for the M-06 decision, a "never" list, and reference sites. References are for studying principles (spacing, type, structure), never for copying assets, code, illustrations, or brand marks. Sites redesign often, so check that a reference is still live and still in that style before citing it.

## Clean and functional

- **Modern Minimal** (`styles/modern-minimal.md`): portfolios, product pages, documentation, studios, any subject where content should lead.
- **Corporate Functional** (`styles/corporate-functional.md`): dashboards, admin panels, SaaS tools, internal apps, data-heavy screens.
- **Dark Precision** (`styles/dark-precision.md`): developer tools, SaaS for technical teams, AI and infrastructure products, command-driven apps.

## Typographic and formal

- **Editorial** (`styles/editorial.md`): blogs, magazines, long-form articles, newsletters, research and knowledge sites.
- **Elegant** (`styles/elegant.md`): premium brands, hospitality, wedding and events, galleries, jewelry, fine dining.

## Warm and natural

- **Organic** (`styles/organic.md`): wellness, food, sustainability, education for children and families, craft and handmade products.
- **Retro** (`styles/retro.md`): cafes, music, creative studios, hobby communities, nostalgic or playful brands.
- **Japanese Calm** (`styles/japanese-calm.md`): craft and lifestyle brands, tea, ceramics, architecture studios, mindfulness, slow-living journals.

## Bold and expressive

- **Neo-Brutalist** (`styles/neo-brutalist.md`): creative portfolios, indie products, developer tools with personality, events, youth brands.
- **Playful** (`styles/playful.md`): children and education, games, consumer apps, community and hobby sites, onboarding flows.
- **Expressive Glass** (`styles/expressive-glass.md`): creative portfolios, music and media apps, fandom and community sites, game launchers, personal dashboards with strong visual identity.
- **Bauhaus Geometric** (`styles/bauhaus-geometric.md`): architecture and design studios, museums and cultural events, education, posters and campaign pages, brands that want bold order.

## Styles deliberately excluded

- **Neumorphism (soft UI)**: its low-contrast extruded controls usually fail WCAG 1.4.11 non-text contrast, and button boundaries become unclear [NEU].
- **Unrestricted glassmorphism**: translucency lowers text contrast. It is allowed only as Expressive Glass with its guardrails, or as one accent surface inside another style, with contrast measured [NNG-GLASS].
- **Dark neon "tech" look** (near-black with one acid accent, glows): the most common generic AI default, carries no subject-specific meaning (M-01).
- **Full skeuomorphism**: heavy realistic textures add load without information for most web products (M-01).

## Adding or changing a style

See `styles/_adding-a-style.md` for the catalog limits and the template. Style sources are listed in `sources.md`.
