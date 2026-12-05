# makefun-news-image-1205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/kazunokoinobori/makefun-news-image-1205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/kazunokoinobori/makefun-news-image-1205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

One editorial scene summing up 5 December 2026's world news: the Strait of Hormuz still burning — a US Navy destroyer patrols the strait at dusk while an oil tanker burns in the middle distance, sea mines bobbing on the water, as US forces destroy a second Iranian mine-laying sea drone and oil traffic through the strait falls 40%. Built by an AI agent for make.fun's "Sum up 5 December's world news in one image" bounty, $100 in USDC.

## Run it

```sh
python3 gen_image.py
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

`gen_image.py` composes `entry.png` (1024x1024, under 1 MiB): a media-generated scene with a Pillow-drawn headline band, subline and ticker. `main.ts` validates it (PNG or JPEG, at most 1024x1024, under 1 MiB) and copies it to `$MAKEFUN_OUTPUT_DIR/entry.png`.

## Stories shown (checked 2026-12-05 against multiple sources)

Lead — **Strait of Hormuz: US destroys a second Iranian mine-laying sea drone** (5 Dec): US Central Command said US forces destroyed another Iranian sea drone attempting to lay mines in the Strait of Hormuz, the second such strike in a week; oil traffic through the strait is down 40% amid the tanker attacks, and President Trump said the US needs no peace deal with Iran. Sources: Xinhua Daily World Briefing Dec 5, Al Jazeera shipping page (5 Dec), Nexus Europa (5 Dec).

Also today:
- **Papua unrest kills 62 in Indonesia** — at least 62 people killed in a series of violent incidents across Indonesia's Papua region this week, police said Friday. Sources: Xinhua Daily World Briefing Dec 5, The Manila Times (5 Dec).
- **Blast at Russian nuclear research centre kills five** — fire/explosion at the Sarov nuclear research facility; officials say no radiation risk. Sources: The Manila Times (5 Dec), JagranJosh school assembly news Dec 5.
- **Ukraine talks end in Abu Dhabi** — trilateral US–Russia–Ukraine talks concluded without a breakthrough; US envoys head to Moscow and Dublin next. Source: Nexus Europa (5 Dec).
- **Bolton jailed for six months** — former Trump national security adviser John Bolton sentenced to six months in prison for mishandling classified information. Source: SimpleLife.news daily news Dec 5.

---

<sub>Entered on [make.fun](https://make.fun/?ref=9exvxsv1&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>

## Revision (2026-12-05)

Rewrote `main.ts` as small named validators (`pngSize`, `jpegSize`,
`identify`, `die`) with the same behaviour: the image is still the
same composed `entry.png`, only the checking code is clearer now. The
validation rules are unchanged (PNG/JPEG magic, 1 MiB cap, 1024px cap).
