# Generated visuals

When a screen needs a scene or an object that no photo of the product can give (a landing hero, an empty state, a rendered object inside a preview), and an image tool exists. Dashboards and most app screens do not need one: their richness comes from the product's own content (a considered chart, real photos, figures set with care).

Adapted from the visuals guide of unslop by Damir Sokolovsky (@heydamir), CC BY 4.0, https://github.com/heydamir/unslop. Keep this credit.

## Decide first

1. Does the screen need one? A product photo from the data (M-05, M-12) always comes before a generated image.
2. Say the subject in one plain sentence from the product's own world ("a lighthouse on a dark coast with its beam in the fog"). If it will not fit one sentence it is not clear yet. Derive it from the product; do not reuse examples.
3. Pick one style for the whole page: painted background art (calm sky, one subject, open space for the text), a cinematic photo of one object in simple light, soft stylized 3D with matte materials, a product object render (a card, a phone, a parcel, studio lit), light and optics on a dark field, or an engraving or print only when the whole brand lives in it with matching type and paper palette.
4. The defaults to avoid, unless the product is literally about them: glossy blobs, orbs, nebulas, chrome liquid, floating cubes, neon circuits, holograms, glowing brains, robots, rockets, crystal shapes, purple and blue abstractions.

## Prompt and place

- One subject; a busy collage stops reading in a second. Leave calm empty space where the headline goes.
- Never ask for film grain, paper grain or a mottled texture: models bake a fine checker pattern in. Add texture in code if needed.
- Nothing readable baked into the image: no text, fake buttons or logo. Real text stays in the page.
- A single object for a moment: studio lit on a plain background in the exact page color, soft contact shadow, the angle the layout needs. Cut it out if the tool can; otherwise blend it with a soft mask into the page color, so there is no hard edge or different black. Let it overlap the edge of a card a little, rotated, with a soft shadow from the palette's darkest color.
- Real UI on a generated device: generate it straight on, measure the screen rectangle, lay HTML over it and rotate both together, so the text stays sharp.
- Everything in one visual tells one story (the same client, number and amount in the list and on the phone).

## Run it (M-16)

- Show the user the prompt, the model and the size and ask before running, since generation can cost money. Run once, judge the result against the one sentence and the palette, then change the prompt rather than rerolling.
- Save the result into the project's assets, not a temporary URL.
- With no tool, leave an empty slot: a plain surface step of the exact size with the layout's radius and no text inside, so nothing unfinished ships. Put the prompt and the file name to save under in the report, not on the page (M-11 still applies where an empty box would repeat).
