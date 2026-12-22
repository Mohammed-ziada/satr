# Satr brand assets

Approved concept 03, deep teal (#0F766E), generated with image_gen.
Prompt: preserve the approved two rounded writing lines and I-beam cursor; replace purple with deep teal; retain the Arabic lettering; isolate the horizontal logo and matching icon on transparent backgrounds.

- `satr-logo-master.png` and `satr-icon-master.png`: original generated masters, preserved.
- `public/brand/satr-logo.svg`: traced vector silhouette of the approved master, with light/dark color preferences.
- `public/brand/satr-icon.svg`: native vector favicon; `public/brand/apple-touch-icon.png` is rendered from it at 180px.
- The header embeds the same vector paths, with lettering inheriting `--header-text` and mint teal detail for contrast. No backdrop is drawn.
- `tools/vectorize-logo.py` reproducibly generates the logo paths from the approved alpha silhouette.
