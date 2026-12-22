# Satr brand assets

Approved concept 03, recolored deep teal (#0F766E).

- `satr-logo.png`: transparent horizontal lockup, Arabic سَطر and Latin Satr.
- `satr-icon.png`: white writing lines and text cursor on a teal rounded square.

Generated with the built-in image_gen tool from concept 03.
Prompt: preserve the approved two rounded writing lines and I-beam cursor; replace purple with deep teal #0F766E; retain near-black Arabic lettering; isolate the horizontal logo and matching standalone icon on transparent backgrounds.

The header uses the logo alpha as a CSS mask, with its lettering inheriting `--header-text` and mint teal details for contrast on the dark header in both application themes. No backdrop is drawn. On a light surface, the same mask can use `--logo-ink: #111827` and `--logo-accent: #0F766E`. Original logo pixels are preserved.
