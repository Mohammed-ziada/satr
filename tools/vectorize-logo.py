"""Trace the approved raster silhouette into compact SVG paths (dev-only Pillow/numpy)."""
from pathlib import Path
import re
from PIL import Image
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
im = Image.open(ROOT / 'design/brand/satr-logo-master.png').convert('RGBA')
opaque = np.asarray(im)[:, :, 3] >= 128
height, width = opaque.shape
y, x = np.indices(opaque.shape)
regions = {
    'symbol': opaque & (x < 900),
    'latin': opaque & (x >= 1100) & (y >= 470),
}
regions['word'] = opaque & ~regions['symbol'] & ~regions['latin']

def simplify(points, tolerance=1.6):
    if len(points) < 3:
        return points
    a, b = np.array(points[0]), np.array(points[-1])
    arr = np.array(points)
    direction = b - a
    norm = np.linalg.norm(direction)
    distance = np.abs(direction[0] * (arr[:, 1] - a[1]) - direction[1] * (arr[:, 0] - a[0])) / norm if norm else np.linalg.norm(arr - a, axis=1)
    i = int(distance.argmax())
    if distance[i] <= tolerance:
        return [points[0], points[-1]]
    return simplify(points[:i + 1], tolerance)[:-1] + simplify(points[i:], tolerance)

def trace(mask):
    edges = {}
    padded = np.pad(mask, 1)
    neighbours = [padded[:-2, 1:-1], padded[1:-1, 2:], padded[2:, 1:-1], padded[1:-1, :-2]]
    for side, other in enumerate(neighbours):
        ys, xs = np.where(mask & ~other)
        for yy, xx in zip(ys.tolist(), xs.tolist()):
            a, b = [((xx, yy), (xx + 1, yy)), ((xx + 1, yy), (xx + 1, yy + 1)), ((xx + 1, yy + 1), (xx, yy + 1)), ((xx, yy + 1), (xx, yy))][side]
            edges.setdefault(a, []).append(b)
    paths = []
    while edges:
        start = next(iter(edges))
        points = [start]
        current = start
        while current in edges:
            following = edges[current].pop()
            if not edges[current]: del edges[current]
            points.append(following)
            current = following
            if current == start: break
        if len(points) < 16: continue
        far = int(np.linalg.norm(np.array(points) - np.array(start), axis=1).argmax())
        result = simplify(points[:far + 1])[:-1] + simplify(points[far:])[:-1]
        if len(result) >= 3:
            paths.append('M' + ' '.join(f'{px},{py}' for px, py in result) + 'Z')
    return ''.join(paths)

paths = {key: trace(mask) for key, mask in regions.items()}
groups = ''.join(f'<path fill="var(--logo-{ "ink" if key == "word" else "accent"}, {"#111827" if key == "word" else "#0f766e"})" fill-rule="evenodd" d="{value}"/>' for key, value in paths.items())
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title"><title id="title">سَطر | Satr</title><style>@media(prefers-color-scheme:dark){{:root{{--logo-ink:#f1f5f9;--logo-accent:#2dd4bf}}}}</style>{groups}</svg>'
(ROOT / 'public/brand/satr-logo.svg').write_text(svg)
html = ROOT / 'index.html'
text = html.read_text()
markup = f'<svg class="logo" viewBox="0 0 {width} {height}" aria-hidden="true">{groups}</svg>'
text = text.replace('<span class="logo" aria-hidden="true"></span>', markup)
text = re.sub(r'<svg\s+class="logo".*?</svg>', lambda _: markup, text, count=1, flags=re.S)
if '        /* Reuse the approved transparent silhouette;' in text:
    start = text.index('        /* Reuse the approved transparent silhouette;')
    end = text.index('        flex: none;', start)
    text = text[:start] + text[end:]
text = text.replace('href="assets/satr-icon.png?v=1"', 'href="assets/satr-icon.svg?v=2"', 1).replace('rel="icon" type="image/png"','rel="icon" type="image/svg+xml"')
html.write_text(text)
print('Logo SVG:', len(svg.encode()), 'bytes; inline logo uses explicit themed fills.')
