#!/usr/bin/env python3
"""Ikoner för Kotten och luckan: en rad med tre brickor där mitten är tom
(frågetecken). Två former + luckan, tjocka konturer – läses även vid 48 px."""
from PIL import Image, ImageDraw

ACCENT = (47, 125, 140)   # appens blågröna accent
PAPER = (251, 247, 239)
GULD = (224, 164, 55)


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), ACCENT)
    d = ImageDraw.Draw(im)

    def tile(x0, y0, x1, y1, fyll, kant, bred):
        d.rounded_rectangle([x0, y0, x1, y1], radius=int(S * 0.07),
                            fill=fyll, outline=kant, width=bred)

    # tre brickor i en rad; mitten är luckan (streckad kant, tomt)
    y0, y1 = S * 0.34, S * 0.66
    h = (y1 - y0) * 0.78
    cy = (y0 + y1) / 2
    w = S * 0.20
    gap = S * 0.055
    xs = [S * 0.085, S * 0.085 + w + gap, S * 0.085 + 2 * (w + gap)]
    for i, x0 in enumerate(xs):
        x1 = x0 + w
        ty0, ty1 = cy - h / 2, cy + h / 2
        if i == 1:
            # luckan: streckad kontur, frågetecknet är mittdelen av tre streck
            tile(x0, ty0, x1, ty1, ACCENT, PAPER, max(3, int(S * 0.030)))
            d.rounded_rectangle([x0 + w * 0.30, cy - h * 0.09,
                                 x0 + w * 0.70, cy + h * 0.09],
                                radius=h * 0.05, fill=PAPER)
        elif i == 0:
            tile(x0, ty0, x1, ty1, PAPER, PAPER, max(3, int(S * 0.030)))
            # triangel: tre tjocka hörn, inga tunna streck
            t = w * 0.30
            d.polygon([(x0 + w / 2, ty0 + (ty1 - ty0) * 0.18),
                       (x0 + w / 2 - t, ty1 - (ty1 - ty0) * 0.18),
                       (x0 + w / 2 + t, ty1 - (ty1 - ty0) * 0.18)], fill=ACCENT)
        else:
            tile(x0, ty0, x1, ty1, PAPER, PAPER, max(3, int(S * 0.030)))
            r = w * 0.22
            d.ellipse([x0 + w / 2 - r, cy - r, x0 + w / 2 + r, cy + r], fill=ACCENT)

    # guldprick under luckan: "här ska något in"
    r = S * 0.030
    d.ellipse([xs[1] + w / 2 - r, y1 + S * 0.035 - r,
               xs[1] + w / 2 + r, y1 + S * 0.035 + r], fill=GULD)

    im = im.resize((size, size), Image.LANCZOS)
    if maskable:
        full = Image.new("RGB", (size, size), ACCENT)
        inner = im.resize((int(size * 0.72), int(size * 0.72)), Image.LANCZOS)
        full.paste(inner, (int(size * 0.14), int(size * 0.14)))
        return full
    return im


BASE = "/opt/data/projects/skolappar-next/kottenluckan/public"
for s in (192, 512):
    draw(s).save(f"{BASE}/icon-{s}.png")
draw(512, True).save(f"{BASE}/icon-maskable-512.png")
draw(180).save(f"{BASE}/apple-touch-icon.png")
draw(48).save(f"{BASE}/favicon-48.png")
print("klart")
