"""홈 화면 아이콘(PNG)을 만든다. 원본 그림 icons/source.png 를 크기별로 줄여 저장한다.
실행: python tools/make_icons.py  → icons/icon-192.png, icon-512.png, maskable-512.png, apple-touch-icon.png
"""
import os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "icons")
src = Image.open(os.path.join(OUT, "source.png")).convert("RGB")
BG = src.getpixel((4, 4))   # 그림의 바탕색


def rounded(size):
    """모서리를 둥글게 한 아이콘 (바탕이 투명한 모서리)."""
    img = src.resize((size, size), Image.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size - 1, size - 1], radius=size // 5, fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(img, mask=mask)
    return out


def maskable(size):
    """바탕을 꽉 채우고, 원형으로 잘려도 그림이 남도록 가운데 안전 영역에 90% 크기로 둔다."""
    img = Image.new("RGB", (size, size), BG)
    inner = int(size * 0.9)
    small = src.resize((inner, inner), Image.LANCZOS)
    off = (size - inner) // 2
    img.paste(small, (off, off))
    return img


rounded(192).save(os.path.join(OUT, "icon-192.png"))
rounded(512).save(os.path.join(OUT, "icon-512.png"))
maskable(512).save(os.path.join(OUT, "maskable-512.png"))
src.resize((180, 180), Image.LANCZOS).save(os.path.join(OUT, "apple-touch-icon.png"))   # iOS 가 모서리를 둥글게 해 준다
print("icons:", sorted(os.listdir(OUT)))
