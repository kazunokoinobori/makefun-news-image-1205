#!/usr/bin/env python3
"""Compose the 5 December 2026 world-news image: one editorial scene.

Scene (media-generated, verified by reading it): the Strait of Hormuz
at dusk — a US Navy destroyer patrols in the foreground while an oil
tanker burns in the middle distance, black smoke over a bruised sky,
sea mines bobbing on the water. Layout is a newspaper front page:
headline band on top, the scene in the middle, a subline and a
ticker of the day's other stories at the bottom. All text is drawn
with Pillow, so no text errors are possible.

Facts shown (verified 2026-12-05 against multiple sources):
- Lead: US forces destroyed a second Iranian sea drone suspected of
  laying mines in the Strait of Hormuz (CENTCOM, announced Friday
  4 Dec, in the 5 Dec briefings); Hormuz oil traffic down 40 percent
  amid the tanker attacks (Al Jazeera, 5 Dec); Trump said the US
  needs no peace deal with Iran (Nexus Europa / multiple, 5 Dec).
  Sources: Xinhua Daily World Briefing Dec 5, Al Jazeera shipping
  page 5 Dec, Nexus Europa 5 Dec.
- Ticker: at least 62 killed in unrest in Indonesia's Papua region
  (police, Friday; Xinhua / Manila Times, 5 Dec); five dead in a
  blast at Russia's Sarov nuclear research centre (Manila Times /
  JagranJosh, 5 Dec); US-Russia-Ukraine talks in Abu Dhabi ended
  without a breakthrough, US envoys heading to Moscow and Dublin
  (Nexus Europa, 5 Dec); former Trump national security adviser
  John Bolton sentenced to six months in prison for mishandling
  classified information (SimpleLife.news daily, 5 Dec).
Output: 1024x1024 PNG, under 1 MiB (falls back to JPEG bytes in
entry.png if the PNG is over the cap — the rules allow either).
"""

from PIL import Image, ImageDraw, ImageFont
import os

W = H = 1024
SRC = "media-generation-news1205-hormuz-scene-0-9b868d93-1fe6-40be-9709-ac0fa0880189.webp"
OUT = "entry.png"

NAVY = (10, 16, 24)
GOLD = (255, 214, 130)
ORANGE = (232, 106, 28)
WHITE = (244, 242, 235)
GREY = (180, 190, 198)


def font(size, bold=True):
    for path in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
        if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ):
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


scene = Image.open(SRC).convert("RGB")
# 1920x1280 scene -> crop to 16:9, then 1024x576 band in the middle.
sw, sh = scene.size
crop_h = int(sw * 9 / 16)
top = (sh - crop_h) // 2
scene = scene.crop((0, top, sw, top + crop_h)).resize((1024, 576), Image.LANCZOS)

img = Image.new("RGB", (W, H), NAVY)
img.paste(scene, (0, 200))
d = ImageDraw.Draw(img, "RGBA")

# ------------------------------------------------------------------ top band
d.text((48, 24), "SATURDAY 5 DECEMBER 2026", font=font(30), fill=GOLD)
d.text((48, 60), "THE STRAIT STILL BURNS", font=font(60), fill=WHITE)
d.rectangle([48, 148, 280, 154], fill=ORANGE)

# --------------------------------------------------------------- bottom band
d.rectangle([0, 776, W, H], fill=NAVY)
d.text((48, 796),
       "US sinks a second Iranian mine-drone",
       font=font(30), fill=WHITE)
d.text((48, 834),
       "as Hormuz oil traffic falls 40%",
       font=font(30), fill=WHITE)
d.rectangle([48, 880, W - 48, 882], fill=(60, 72, 86))
d.text((48, 894),
       "ALSO TODAY: Papua unrest kills 62 in Indonesia  ·",
       font=font(22, bold=False), fill=GREY)
d.text((48, 924),
       "Blast at Russian nuclear centre kills five  ·",
       font=font(22, bold=False), fill=GREY)
d.text((48, 954),
       "Ukraine talks end in Abu Dhabi  ·  Bolton jailed 6 months",
       font=font(22, bold=False), fill=GREY)

img.save(OUT, "PNG", optimize=True)
size = os.path.getsize(OUT)
print("wrote", OUT, size, "bytes")
if size > 1024 * 1024:
    img.save(OUT, "JPEG", quality=88, optimize=True)
    print("PNG over cap; rewrote as JPEG bytes:", os.path.getsize(OUT), "bytes")
