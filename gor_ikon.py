#!/usr/bin/env python3
"""Ikoner för Hela ordet: två ordbitar som möts och bildar ett ord.
Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

BG = (63, 107, 79)      # accentgrön
PAPER = (251, 247, 239)
GUL = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BG)
    d = ImageDraw.Draw(im)
    # två bitar + gul fog: en "vinterjacka"-fri, enkel komposition
    bh = S * 0.30
    y0 = S * 0.5 - bh / 2
    # vänster bit
    d.rounded_rectangle([S * 0.16, y0, S * 0.46, y0 + bh], radius=S * 0.06, fill=PAPER)
    # höger bit, urskiljbar genom guld
    d.rounded_rectangle([S * 0.54, y0, S * 0.84, y0 + bh], radius=S * 0.06, fill=GUL)
    # gul fog mitt emellan (fog-ljudets plats)
    if maskable:
        S2 = S * 0.78
        im2 = Image.new("RGB", (S, S), BG)
        im2.paste(im.crop((int((S - S2) / 2), int((S - S2) / 2),
                           int((S + S2) / 2), int((S + S2) / 2))),
                  (int((S - S2) / 2), int((S - S2) / 2)))
        im = im2
        d = ImageDraw.Draw(im)
    d.rectangle([S * 0.46, y0 + bh * 0.18, S * 0.54, y0 + bh * 0.82], fill=GUL)
    # maskable: fyll hela ytan (safe zone redan inräknad via inkopiering)
    return im.resize((size, size), Image.LANCZOS)


for namn, size, mask in [("icon-512.png", 512, False), ("icon-192.png", 192, False),
                         ("apple-touch-icon.png", 180, True), ("favicon-48.png", 48, False)]:
    draw(size, mask).save(os.path.join(PUB, namn))
# SVG-favicon: samma motiv
svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<rect width="512" height="512" rx="96" fill="#3F6B4F"/>
<rect x="82" y="192" width="154" height="128" rx="30" fill="#FBF7EF"/>
<rect x="276" y="192" width="154" height="128" rx="30" fill="#E8B94A"/>
<rect x="236" y="216" width="40" height="80" fill="#E8B94A"/>
</svg>
"""
open(os.path.join(PUB, "favicon.svg"), "w").write(svg)
print("ikoner klara")
