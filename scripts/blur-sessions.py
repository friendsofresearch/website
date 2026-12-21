"""
Turn raw session screenshots into clean, publishable call tiles.

Each person on a call becomes a separate 4:3 tile. Speakers and the FoR team stay sharp.
Attendees are blurred beyond recognition (face and name), so they read only as "someone
on the call". A shared slide or screen becomes a separate "stage" image. The website then
re-composes the tiles into one tidy call window (src/components/CallWindow.tsx), so no
raw screenshot, browser tab, taskbar or chat pop-up is ever published.

Usage:
  python scripts/blur-sessions.py <screenshots folder> <cv frame png>
Writes public/sessions/<session>/*.jpg. Boxes are (left, top, right, bottom) in source pixels.
"""

import sys
from pathlib import Path
from PIL import Image, ImageFilter

SHOTS = Path(sys.argv[1])
CV_FRAME = Path(sys.argv[2])
OUT = Path(__file__).resolve().parent.parent / "public" / "sessions"

# No face from a screenshot is ever published. Founders appear on the site through their own
# headshots (public/founders), and guest speakers with a headshot in public/team the same way,
# so neither is cut out here. Guest speakers and attendees are
# blurred. avatar = partner logo. stage = shared screen, with optional boxes inside it to blur.
SESSIONS = {
    "medsrt-2026": (SHOTS / "1.webp", [
        ("blur", "a1", (1100, 240, 1480, 525)),
        ("blur", "a2", (700, 220, 1020, 460)),
        ("blur", "a3", (1560, 220, 1880, 460)),
    ]),
    "srfp-2027": (SHOTS / "3.webp", [
        ("blur", "oshin", (620, 155, 1400, 740)),
        ("avatar", "smak", (1652, 832, 1748, 924)),
        ("blur", "a1", (480, 812, 700, 960)),
        ("blur", "a2", (1300, 812, 1540, 960)),
    ]),
    "cv-building": (CV_FRAME, [
        ("stage", "slide", (132, 84, 2806, 1588), [(1996, 238, 2686, 1352), (2560, 84, 2806, 200)]),
    ]),
    "neuro-cohort": (SHOTS / "6.webp", [
        ("stage", "slide", (303, 277, 1306, 840)),
        ("blur", "a1", (1420, 210, 1660, 390)),
        ("blur", "a2", (1660, 210, 1895, 390)),
        ("blur", "a3", (1420, 430, 1660, 610)),
        ("blur", "a4", (1660, 430, 1895, 610)),
    ]),
    "neuro-mesh": (SHOTS / "5.webp", [
        ("stage", "screen", (127, 316, 1261, 900)),
    ]),
}


def attendee(img: Image.Image) -> Image.Image:
    # Pixelate, then blur twice: colour and light survive, identity does not.
    w, h = img.size
    img = img.resize((max(1, w // 28), max(1, h // 28)), Image.BILINEAR).resize((w, h), Image.BILINEAR)
    return img.filter(ImageFilter.GaussianBlur(max(w, h) / 14)).filter(ImageFilter.GaussianBlur(8))


for slug, (src, parts) in SESSIONS.items():
    if not src.exists():
        print("missing", src)
        continue
    im = Image.open(src).convert("RGB")
    folder = OUT / slug
    folder.mkdir(parents=True, exist_ok=True)
    for kind, name, box, *inner in parts:
        base = im
        if inner:  # blur regions inside a shared screen first (e.g. a photo on a slide)
            base = im.copy()
            for b in inner[0]:
                base.paste(attendee(im.crop(b)), b[:2])
        tile = base.crop(box)
        if kind == "blur":
            tile = attendee(tile)
        if tile.width > 1600:
            tile = tile.resize((1600, round(tile.height * 1600 / tile.width)), Image.LANCZOS)
        tile.save(folder / f"{name}.jpg", quality=86, optimize=True, progressive=True)
        print(slug, name, tile.size)
