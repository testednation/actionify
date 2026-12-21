#!/usr/bin/env python3
"""Actionify icon: navy tile, gold-to-cyan four-point star (Shternware), white play triangle."""
from PIL import Image, ImageDraw
import math, os

def star_points(cx, cy, r_out, r_in):
    pts = []
    for i in range(8):
        r = r_out if i % 2 == 0 else r_in
        a = math.pi / 2 + i * math.pi / 4
        pts.append((cx + r * math.cos(a), cy - r * math.sin(a)))
    return pts

def make(size):
    S = size * 4  # supersample
    img = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # navy rounded tile with vertical gradient
    for y in range(S):
        t = y / S
        r = int(13 + 10 * t); g = int(27 + 18 * t); b = int(62 + 40 * t)
        d.line([(0, y), (S, y)], fill=(r, g, b, 255))
    mask = Image.new('L', (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=255)
    img.putalpha(mask)
    d = ImageDraw.Draw(img)
    # four-point star, gold top to cyan bottom (two halves)
    cx, cy, ro, ri = S * 0.5, S * 0.5, S * 0.40, S * 0.13
    pts = star_points(cx, cy, ro, ri)
    d.polygon(pts, fill=(245, 197, 66, 255))
    # cyan lower half overlay clipped by polygon trick: draw bottom points
    d.polygon([pts[2], pts[3], pts[4], pts[5], (cx, cy)], fill=(34, 197, 222, 255))
    d.polygon([pts[0], pts[1], (cx, cy), pts[7]], fill=(255, 214, 90, 255))
    # white play triangle center
    px, py, ps = cx - S * 0.055, cy, S * 0.13
    d.polygon([(px, py - ps), (px, py + ps), (px + ps * 1.55, py)], fill=(255, 255, 255, 255))
    return img.resize((size, size), Image.LANCZOS)

base = os.path.join(os.path.dirname(__file__), '..')
for size, path in [(512, 'icon.png'), (128, 'extension/icons/icon128.png'),
                   (48, 'extension/icons/icon48.png'), (32, 'extension/icons/icon32.png'),
                   (16, 'extension/icons/icon16.png')]:
    out = os.path.normpath(os.path.join(base, path))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    make(size).save(out)
    print(out)
# .ico for installer/runner
make(256).save(os.path.normpath(os.path.join(base, 'native/actionify.ico')),
               sizes=[(16, 16), (32, 32), (48, 48), (256, 256)])
print('ico done')
