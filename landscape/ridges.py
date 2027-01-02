"""Plot the four active months of Sukumar's GitHub calendar as six ridges.

Run with Python 3.9+ and a copy of the pinned contributions.json.
The output is the data layer of the cover, without the type or scenery.
"""
import json
import math
from pathlib import Path
import sys

# (horizontal origin, pixels/day, smoothing in days, base y, height, slope)
LAYERS = [
    (625, 5.50, 6.5, 319, 179, 0.10),
    (530, 6.05, 3.2, 344, 156, 0.08),
    (728, 5.35, 2.35, 347, 124, 0.135),
    (504, 5.5, 5.0, 395, 134, 0.07),
    (645, 5.90, 3.5, 402, 125, 0.11),
    (537, 5.65, 7.0, 456, 113, 0.09),
]
COLORS = ["#c6b7ce", "#939fd6", "#6989ce", "#3c67bd", "#204793", "#122a60"]


def active_days(calendar):
    days = sorted(calendar["contributions"], key=lambda d: d["date"])
    months = {d["date"][:7] for d in days if d["count"]}
    series = [d["count"] for d in days if d["date"][:7] in months]
    return [(i, count) for i, count in enumerate(series) if count]


def ridge(days, layer):
    """Return the top edge, in the cover's 1200 by 410 coordinate space."""
    origin, step, sigma, base, height, slope = layer
    samples = []
    for x in range(410, 1201, 2):
        t = (x - origin) / step
        density = sum(count * math.exp(-0.5 * ((t - day) / sigma) ** 2)
                      for day, count in days)
        samples.append((x, math.log1p(density)))
    peak = max(value for _, value in samples) or 1
    return [(x, base - slope * (x - 500) - height * value / peak)
            for x, value in samples]


def outline(points):
    path = " ".join(f"{x},{y:.1f}" for x, y in points)
    return f"M{path} V490 H410 Z"


def plot(calendar):
    days = active_days(calendar)
    print('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 410">')
    for layer, color in zip(LAYERS, COLORS):
        print(f'<path fill="{color}" d="{outline(ridge(days, layer))}"/>')
    print("</svg>")


if __name__ == "__main__":
    plot(json.loads(Path(sys.argv[1]).read_text(encoding="utf-8")))
