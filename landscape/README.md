# A year in six ridges

[Back to my profile](https://github.com/Sukumar-Elley/) · [Sunrise](./dawn.svg) · [Night](./dusk.svg)

I wanted the cover of my profile to tell a story about the code underneath it. The tallest peak in the distance started with two days in October. On the 10th, GitHub recorded 110 contributions. The next day, it recorded 31.

<img width="100%" src="./dawn.svg" alt="Sukumar Elley. The October peak rises behind Pixel, the black cat on the ridge.">

## Reading the landscape

I used a [snapshot of my public contribution calendar](https://github.com/Sukumar-Elley/Sukumar-Elley/blob/1b16d5224692267832635009871c6a9abb006a3a/docs/contributions.json) from **3 January 2026 through 2 January 2027**. The four active months account for all 221 contributions.

| Month | May | September | October | December |
| --- | ---: | ---: | ---: | ---: |
| Contributions | 29 | 35 | 145 | 12 |

I kept every day within those months, including the quiet ones, and placed the four months side by side. That puts the end of May beside the start of September. The cover is a stylized view of activity. For exact dates, [open the rolling calendar](https://sukumar-elley.github.io/Sukumar-Elley/).

1. **Smooth the counts.** Each active day adds a bell curve whose height depends on its contribution count. Close dates add up to form a wider peak.
2. **Keep small peaks visible.** I use `log1p` to compress the range so the October spike leaves room for quieter months.
3. **Draw six views.** I vary the smoothing width from 2.35 to 7 days, then scale, tilt and shift each outline for perspective. Wider curves merge nearby peaks. Narrower curves show separate bursts.
4. **Add the scene.** The sky, shadows, trees and Pixel are illustrations. The six ridge outlines are calculated from the calendar.

## Reproduce the ridges

Download [the saved JSON](https://github.com/Sukumar-Elley/Sukumar-Elley/blob/1b16d5224692267832635009871c6a9abb006a3a/docs/contributions.json) and [ridges.py](./ridges.py) into the same directory. The script uses only the Python standard library.

```sh
python3 ridges.py contributions.json > mountains.svg
```

Open `mountains.svg` in a browser. It contains the same six paths as the two covers. Try changing the third number in one row of `LAYERS` to see how smoothing changes the peaks.

<img width="100%" src="./dusk.svg" alt="The same six ridges under a night sky.">

## Why the cat?

Pixel first appeared in [The 23:59 Local](../express/ride.md), a short mystery set on the Hyderabad metro. The train’s number, **SE-221**, comes from this same year of contributions. In the [original version](https://github.com/Sukumar-Elley/Sukumar-Elley/blob/1b16d5224692267832635009871c6a9abb006a3a/README.md#a-year-in-221-lights), I drew one lit window for each contribution.
