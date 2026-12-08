"""홈 화면 아이콘(PNG)을 만든다. 앱의 8장짜리 꽃 모양을 같은 비율로 그린다.
실행: python tools/make_icons.py  → icons/icon-192.png, icon-512.png, maskable-512.png, apple-touch-icon.png
"""
import os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "icons")
BG = (255, 250, 244)
TOP = (255, 228, 94)      # #FFE45E
BOTTOM = (249, 162, 122)  # #F9A27A


def flower_mask(size, scale):
    """size x size 마스크 안에 꽃을 scale 비율로 그린다 (1.0 = 꽃이 한 변 전체)."""
    ss = 4
    big = size * ss
    m = Image.new("L", (big, big), 0)
    d = ImageDraw.Draw(m)
    u = big * scale / 100.0
    off = (big - big * scale) / 2.0
    import math
    for i in range(8):
        a = math.radians(i * 45)
        # 꽃잎 중심: 가운데에서 31만큼 떨어진 곳, 반지름 13x19 짜리 타원을 회전
        cx = 50 + 31 * math.sin(a)
        cy = 50 - 31 * math.cos(a)
        petal = Image.new("L", (big, big), 0)
        pd = ImageDraw.Draw(petal)
        px, py = off + cx * u, off + cy * u
        rx, ry = 13 * u, 19 * u
        pd.ellipse([px - rx, py - ry, px + rx, py + ry], fill=255)
        petal = petal.rotate(-i * 45, center=(px, py), resample=Image.BICUBIC)
        m.paste(255, mask=petal)
    r = 16 * u
    cx, cy = off + 50 * u, off + 50 * u
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=255)
    return m.resize((size, size), Image.LANCZOS)


def gradient(size):
    g = Image.new("RGB", (size, size))
    px = g.load()
    for y in range(size):
        for x in range(size):
            t = (x + y) / (2.0 * (size - 1))
            px[x, y] = tuple(int(TOP[i] + (BOTTOM[i] - TOP[i]) * t) for i in range(3))
    return g


def make(size, scale, rounded):
    img = Image.new("RGB", (size, size), BG)
    mask = flower_mask(size, scale)
    img.paste(gradient(size), mask=mask)
    if rounded:
        rm = Image.new("L", (size, size), 0)
        ImageDraw.Draw(rm).rounded_rectangle([0, 0, size - 1, size - 1], radius=size // 5, fill=255)
        out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        out.paste(img, mask=rm)
        return out
    return img


os.makedirs(OUT, exist_ok=True)
make(192, 0.86, True).save(os.path.join(OUT, "icon-192.png"))
make(512, 0.86, True).save(os.path.join(OUT, "icon-512.png"))
# 마스크 가능한 아이콘: 안전 영역(가운데 80%) 안에 꽃을 넣고 바탕을 꽉 채운다
make(512, 0.62, False).save(os.path.join(OUT, "maskable-512.png"))
# iOS 는 모서리를 직접 둥글게 해 주므로 바탕을 꽉 채운다
make(180, 0.8, False).save(os.path.join(OUT, "apple-touch-icon.png"))
print("icons:", sorted(os.listdir(OUT)))
