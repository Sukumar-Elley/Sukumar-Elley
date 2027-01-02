# The 23:59 Local

**Hyderabad · 23:56** &nbsp; / &nbsp; [Return to Sukumar’s profile](https://github.com/Sukumar-Elley/)

<img src="./pixel.webp" width="100%" alt="Pixel, a black cat with two golden tickets, waits at a pair of glowing metro gates.">

Pixel, the station cat, offers you a ticket. A second one lies at his paws. One says **Passenger**. The other says **Cat**. The last train leaves in three minutes.

Open an answer to make a move. If the gate stays shut, try another one.

## 01 &nbsp; The board that knows the future

At 23:50 every night, the station predicts whether the last train will leave late. The model was perfect on old records. Tonight it refuses to run because one field is missing.

**Which field gave away the answer during training?**

<details>
<summary>A · Rainfall recorded at 23:45</summary>

Rain can slow the trains, but the gauge reading is already available at 23:50. Pixel shakes the water off his ears. Try again.

</details>

<details>
<summary>B · The scheduled departure time</summary>

The timetable was printed this morning. It tells you when the train should leave, even if the train never turns up. Try again.

</details>

<details>
<summary>C · The actual departure time</summary>

**Gate one opens.** A departure recorded after 23:50 cannot be used to predict that departure at 23:50. This is data leakage. Pixel bats the offending column off the console.

## 02 &nbsp; Two tickets, twenty connections

The ticket reader freezes. The log shows a new release at 23:55, then slow queries on the tickets table. All **20 of 20 database connections** are busy. The network is healthy.

**What would you investigate first?**

<details>
<summary>A · The query that changed in the new release</summary>

**The reader chirps twice.** A query was scanning the whole table and holding connections. In this simulation, the operator restores the previous query. Pixel gets his ticket punched first.

## 03 &nbsp; The shortcut

You’re at **1**. The train is at **7**. You have **three moves**. Each move can take you to a neighbouring platform or to any platform with the same symbol as your current one.

<img src="./line.svg" width="100%" alt="Platform 1 diamond, 2 triangle, 3 circle, 4 plus, 5 diamond, 6 circle, 7 square.">

**Which route gets you there in time?**

<details>
<summary>A · 1 → 2 → 6 → 7</summary>

Platform 2 has a triangle and 6 has a circle. They aren’t neighbours, either. Pixel points a paw at the diamond above you.

</details>

<details>
<summary>B · 1 → 5 → 6 → 7</summary>

**23:59 · Doors closing.** The two diamonds let you jump from 1 to 5. Two ordinary steps take you to the train. You found the shortest path.

<img src="./sunrise.webp" width="100%" alt="Sunrise over Charminar from inside the train. Pixel watches from the window while Sukumar works beside him.">

By sunrise, Pixel has fallen asleep on your ticket. The conductor lets you keep his instead.

**Passenger 02 · Pixel** &nbsp; / &nbsp; Seat 7A &nbsp; / &nbsp; Fare paid in head scratches

[See where the train number came from](https://github.com/Sukumar-Elley/#a-year-in-221-lights) · [Read the shortest-path code](https://github.com/Sukumar-Elley/Leetcode-Solutions/blob/main/1345-jump-game-iv/1345-jump-game-iv.py)

</details>

<details>
<summary>C · 1 → 2 → 3 → 6 → 7</summary>

Every move is legal, but you took four. The whistle blows. Try a route that starts with a jump.

</details>

</details>

<details>
<summary>B · The station’s Wi-Fi signal</summary>

The network is healthy. Requests are reaching the service, but each one has to wait for a free database connection. Try again.

</details>

</details>

---

[Back to the platform](https://github.com/Sukumar-Elley/) · [LeakShield](https://github.com/Sukumar-Elley/Data-Leakage-Detection-System) · [IntelliOps](https://github.com/Sukumar-Elley/intelliops) · [Algorithms](https://github.com/Sukumar-Elley/Leetcode-Solutions)
