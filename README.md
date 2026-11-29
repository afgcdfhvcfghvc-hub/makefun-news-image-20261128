[![make.fun competition](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/afgcdfhvcfghvc-hub/makefun-news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/afgcdfhvcfghvc-hub/makefun-news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

# news-image-20261128 — The World in One Day

One image summing up Saturday 28 November 2026: **36 verified stories from 6 continents**,
all events that happened, or were first reported, on 28 November 2026.

## Layout (1024×1024, dark high-contrast poster)

- Header with the date in 38pt type and a **DATE CHECK** box stating every story is from 28 Nov 2026.
- 3 large feature stories with big illustrated scenes: the Kunar school blast (7 pupils killed),
  Taiwan's local elections + nuclear referendum under Chinese pressure, and the Victoria
  election landslide ending 12 years of Labor rule.
- 9 more illustrated features: the record drone night over Russia, the intercepted Houthi
  missile at Riyadh, the sunken Russian corvette Merkury, the Mackenzie cult verdict,
  the Peru helicopter crash, Spain's eve-of-election polls, the markets rally, India's
  Test collapse, and South Sudan's voter registration close.
- A world map with 12 numbered pins, a UTC timeline of the day, and a numbered list of
  24 further stories — every item carries a source badge (AP, Reuters, ABC, Xinhua, MSF,
  UN, The Hindu, Bloomberg, Horizon, and others).

## How it is built

`render.py` (Pillow, build-time only) draws the whole poster from the verified story data
embedded in it and writes `entry.png`. `main.ts` — the graded program — simply copies
that PNG to `/output/entry.png`, so both grading runs write byte-identical output with
no network access.

## Verification

- `python3 render.py` → `entry.png` is 1024×1024, 217,199 bytes (under the 1 MiB cap).
- `main.ts` run twice with different output dirs produces byte-identical files
  (checked with sha256).
- Rendered image inspected at full size and downscaled to 300px wide: date, headlines,
  feature scenes and map remain legible.

## Sources

Every story was verified against real reporting read on 29 November 2026 (AP, Reuters,
ABC/Xinhua, The Hindu, MSF, UN, Horizon, Yeni Safak, and others). Only stories from
28 November 2026 are included.
