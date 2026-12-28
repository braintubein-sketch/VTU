---
code: BME402
subject: Machining Science and Metrology
scheme: VTU 2022 Scheme
module: 5
title: Gauges, Comparators and Angular Measurements
syllabus: Gauges: Classification of gauges, Taylor's principle, design of GO, NO GO gauges, wear allowance on gauges, types of gauges- plain plug gauges, ring gauges, snap gauge, limit gauge, simple problems. Comparators: Introduction to comparators, classification, characteristics, systems of displacement amplification in mechanical comparators, Reed type, Sigma comparator, Zeiss ultra-optimeter, Solex air gauge, ultrasonic gauges, LVDT. Angular Measurements: Bevel protractor, sine bar, angular gauges, numerical on building of angles.
---

# 5.1 Gauges

A **gauge** is an inspection tool **without a scale**. It does not tell the size of the part. It only tells whether the part is **within the limits** or not. Gauges are quick, cheap and need little skill, so they are used in mass production.

| Measuring instrument | Gauge |
|---|---|
| Has a scale and gives the actual size | Has no scale; accepts or rejects |
| Can be used for many sizes | Usually made for one size |
| Slow; needs a skilled person | Fast; needs little skill |
| Examples: vernier, micrometer | Examples: plug, ring, snap gauge |

## 5.1.1 Classification of gauges

| Basis | Types |
|---|---|
| **By type** | Standard gauges (made to the exact basic size), **limit gauges** (made to the limits of the part: GO and NO GO) |
| **By purpose** | **Workshop gauges** (used by the operator), **inspection gauges** (used by the inspector), **reference (master) gauges** (used only to check the other gauges) |
| **By form of the tested surface** | Plug gauges (holes), snap or gap gauges and ring gauges (shafts) |
| **By design** | Single limit and double limit; single ended and double ended; fixed and adjustable |
| **By application** | Plain, taper, thread, form, depth, height, feeler gauges |

## 5.1.2 Limit gauges

A limit gauge has two parts:

- **GO gauge:** checks the **maximum material limit**. It **must pass** through or over a good part.
- **NO GO gauge:** checks the **minimum material limit**. It **must not pass** a good part.

| Gauge | GO size | NO GO size |
|---|---|---|
| **Plug gauge (for a hole)** | Low limit of the hole | High limit of the hole |
| **Ring or snap gauge (for a shaft)** | High limit of the shaft | Low limit of the shaft |

**Maximum material limit** means that the part has the most metal: the smallest hole and the largest shaft.

# 5.2 Taylor's Principle of Gauge Design

William Taylor (1905) gave two rules:

1. The **GO gauge** should check the **maximum material condition** of **as many dimensions as possible at the same time**: size **and form** (roundness, straightness, position). So it should have the **full form** of the mating part, and its length should be equal to the length of engagement.
2. The **NO GO gauge** should check the **minimum material condition** of **only one dimension at a time**. So it should be small and touch at two points only, and a separate gauge is needed for each dimension.

:::fig Taylor's principle
type: draw
size: 460 117
poly 30 85.6 30 67.6 36.2 68.8 42.5 69.9 48.8 70.9 55 71.8 61.2 72.6 67.5 73.1 73.8 73.5 80 73.6 86.2 73.5 92.5 73.1 98.8 72.6 105 71.8 111.2 70.9 117.5 69.9 123.8 68.8 130 67.6 130 85.6 thin fill=grey
poly 30 35.6 30 49.6 36.2 50.8 42.5 51.9 48.8 52.9 55 53.8 61.2 54.6 67.5 55.1 73.8 55.5 80 55.6 86.2 55.5 92.5 55.1 98.8 54.6 105 53.8 111.2 52.9 117.5 51.9 123.8 50.8 130 49.6 130 35.6 thin fill=grey
text 80 19 "short GO plug: passes" center bold size=7
poly 69 56.8 91 56.8 91 72.4 69 72.4 thin fill=blue
line 91 64.6 152 61.6 thin
poly 185 85.6 185 67.6 191.2 68.8 197.5 69.9 203.8 70.9 210 71.8 216.2 72.6 222.5 73.1 228.8 73.5 235 73.6 241.2 73.5 247.5 73.1 253.8 72.6 260 71.8 266.2 70.9 272.5 69.9 278.8 68.8 285 67.6 285 85.6 thin fill=grey
poly 185 35.6 185 49.6 191.2 50.8 197.5 51.9 203.8 52.9 210 53.8 216.2 54.6 222.5 55.1 228.8 55.5 235 55.6 241.2 55.5 247.5 55.1 253.8 54.6 260 53.8 266.2 52.9 272.5 51.9 278.8 50.8 285 49.6 285 35.6 thin fill=grey
text 235 19 "full-length GO plug: stops" center bold size=7
poly 134 50.8 190 50.8 190 66.4 134 66.4 thin fill=blue
text 162 56.2 "GO" center size=6.8
text 188 95 "" center size=6
circle 395.0 59.6 40.0 thin fill=grey
poly 425 59.6 424.7 62.5 423.8 65.4 422.4 68.1 420.4 70.7 418 73.1 415.1 75.2 411.8 77 408.2 78.5 404.3 79.6 400.2 80.3 396 80.6 391.9 80.5 387.7 80 383.8 79.1 380 77.8 376.5 76.1 373.4 74.2 370.7 71.9 368.5 69.5 366.8 66.8 365.7 64 365.1 61.1 365.1 58.1 365.7 55.2 366.8 52.4 368.5 49.7 370.7 47.3 373.4 45 376.5 43.1 380 41.4 383.8 40.1 387.7 39.2 391.9 38.7 396 38.6 400.2 38.9 404.3 39.6 408.2 40.7 411.8 42.2 415.1 44 418 46.1 420.4 48.5 422.4 51.1 423.8 53.8 424.7 56.7 425 59.6 thin fill=white
poly 367 57.1 423 57.1 423 62.1 367 62.1 thin fill=pink
circle 369.0 59.6 2.5 thin fill=pink
circle 421.0 59.6 2.5 thin fill=pink
text 395 7 "pin NO GO: finds an oval hole" center bold size=7
text 158 99 "bent hole" center italic size=7.2
text 395 105 "oval hole" center italic size=7.2
:::

**Example.** A slightly **bent hole** (bush) can pass a short GO plug but not a full-length GO plug. The full-length plug finds the error, because the real shaft would also not enter. An **oval hole** may stop a full-round NO GO plug at its small diameter although its large diameter is over the limit. A pin-type NO GO gauge that touches at two points enters along the large diameter and finds the error.

**In a rectangular hole** the GO gauge checks length and width together in one full-form block, and two separate NO GO gauges check the length and the width one by one.

# 5.3 Design of GO and NO GO Gauges

Gauges are also made by machines, so they need their own tolerance. The GO gauge rubs against every good part, so it also needs an allowance for wear.

## 5.3.1 Gauge maker's tolerance

It is the tolerance allowed to the maker of the gauge. It is normally **10% of the work tolerance** (one-tenth, the 10 to 1 rule).

## 5.3.2 Wear allowance

The **GO** gauge enters every good part, so its surface wears. An extra amount of metal, the **wear allowance**, is given to it: it is **added to the GO plug gauge** and **subtracted from the GO ring or snap gauge**.

- It is usually **5% to 10% of the work tolerance**.
- It is given only when the work tolerance is **more than about 0.09 mm** (0.1 mm in some books). For smaller tolerances it is left out.
- The **NO GO gauge gets no wear allowance**, because it seldom enters a part and hardly wears.

## 5.3.3 Position of the gauge tolerance zones

:::fig Gauge tolerance and wear allowance (present system)
type: draw
size: 460 134.4
line 30.0 53 215.0 53 navy
line 30.0 111 215.0 111 navy
poly 50.0 53 94.0 53 94.0 111 50.0 111 thin fill=blue
text 72.0 83.9 "work" center size=6.8
text 72.0 75.3 "tolerance" center size=6.8
poly 118.0 62 150.0 62 150.0 69 118.0 69 thin fill=green
poly 118.0 53 150.0 53 150.0 62 118.0 62 thin fill=cream
poly 168.0 111 200.0 111 200.0 118 168.0 118 thin fill=pink
text 26.0 50.4 "low" right size=6.6
text 26.0 108.4 "high" right size=6.6
text 134.0 73.4 "GO" center bold size=7
text 184.0 122.4 "NO GO" center bold size=7
text 120.0 28.4 "Plug gauge for a hole" center bold size=7.4
line 272.0 53 450.0 53 navy
line 272.0 111 450.0 111 navy
poly 292.0 53 336.0 53 336.0 111 292.0 111 thin fill=blue
text 314.0 83.9 "work" center size=6.8
text 314.0 75.3 "tolerance" center size=6.8
poly 360.0 95 392.0 95 392.0 102 360.0 102 thin fill=green
poly 360.0 102 392.0 102 392.0 111 360.0 111 thin fill=cream
poly 410.0 46 442.0 46 442.0 53 410.0 53 thin fill=pink
text 268.0 50.4 "low" right size=6.6
text 268.0 108.4 "high" right size=6.6
text 376.0 85.4 "GO" center bold size=7
text 426.0 58.4 "NO GO" center bold size=7
text 362.0 28.4 "Snap gauge for a shaft" center bold size=7.4
poly 64.0 7 76.0 7 76.0 15 64.0 15 thin fill=cream
text 80.0 8.4 "wear allowance" left size=6.8
poly 164.0 7 176.0 7 176.0 15 164.0 15 thin fill=green
text 180.0 8.4 "gauge tolerance (GO)" left size=6.8
poly 294.0 7 306.0 7 306.0 15 294.0 15 thin fill=pink
text 310.0 8.4 "gauge tolerance (NO GO)" left size=6.8
:::

Three systems are in use:

1. **First system:** the workshop gauge tolerance lies inside the work limits, and the inspection gauge tolerance lies outside. Some parts may be rejected by the workshop gauge and accepted by the inspection gauge.
2. **Revised system:** the tolerance zone of the NO GO inspection gauge is reduced.
3. **Present British system (used in India):** the tolerance zone of the **GO gauge lies inside** the work tolerance zone, and that of the **NO GO gauge lies outside** it. The wear allowance is given on the GO side. The same gauge can be used for workshop and inspection.

**Rules for solving problems (present system)**

| Gauge | Limits |
|---|---|
| **GO plug** | From (low limit of hole + wear allowance) up by the gauge tolerance |
| **NO GO plug** | From the high limit of hole up by the gauge tolerance |
| **GO snap or ring** | From (high limit of shaft − wear allowance) down by the gauge tolerance |
| **NO GO snap or ring** | From the low limit of shaft down by the gauge tolerance |

:::note Example 1 (plug gauge)
Design a plug gauge for a hole of 40 mm with the limits +0.10 mm and 0. Take the gauge tolerance and the wear allowance as 10% of the work tolerance each.
Work tolerance = 0.10 mm. Gauge tolerance = 0.01 mm. Wear allowance = 0.01 mm.
**GO plug:** low limit = 40.00 + 0.01 = 40.01 mm; high limit = 40.01 + 0.01 = 40.02 mm. Size **40.01 to 40.02 mm**.
**NO GO plug:** from the high limit of the hole, 40.10, to 40.10 + 0.01. Size **40.10 to 40.11 mm**.
:::

:::note Example 2 (gauges for a 60 H8/f7 fit)
Design the GO and NO GO gauges for the hole and the shaft of a 60 H8/f7 pair. The hole is 60.000 to 60.046 mm and the shaft is 59.940 to 59.970 mm. Take the gauge tolerance as 10% of the work tolerance. The wear allowance is not given, because the tolerances are small.
**Hole:** tolerance 0.046 mm, gauge tolerance 0.0046 mm.
GO plug: **60.0000 to 60.0046 mm**. NO GO plug: **60.0460 to 60.0506 mm**.
**Shaft:** tolerance 0.030 mm, gauge tolerance 0.003 mm.
GO snap: from 59.970 down to 59.967, that is **59.967 to 59.970 mm**. NO GO snap: from 59.940 down to 59.937, that is **59.937 to 59.940 mm**.
:::

:::note Example 3 (snap gauge with wear allowance)
A shaft of 75 mm has the limits −0.05 and −0.17 mm. Find the sizes of the GO and NO GO snap gauges. Gauge tolerance 10% and wear allowance 5% of the work tolerance.
High limit = 74.95 mm, low limit = 74.83 mm. Work tolerance = 0.12 mm. Gauge tolerance = 0.012 mm. Wear allowance = 0.006 mm.
**GO snap:** high limit = 74.950 − 0.006 = 74.944 mm; low limit = 74.944 − 0.012 = 74.932 mm. Size **74.932 to 74.944 mm**.
**NO GO snap:** from 74.830 down to 74.818. Size **74.818 to 74.830 mm**.
:::

## 5.3.4 Materials for gauges

A gauge material must be **hard and wear resistant**, stable in size, free from corrosion, easy to machine to a high finish, and of low thermal expansion. Used: **high-carbon and alloy tool steel** (hardened), chromium-plated steel, **cemented carbide** for long life, glass (for freedom from corrosion and heat), and Invar for masters.

# 5.4 Types of Limit Gauges

:::fig Common limit gauges
type: draw
size: 460 94.6
poly 15 53.6 61 53.6 61 73.6 15 73.6 thin fill=blue
text 38 61.1 "GO" center size=7
poly 61 57.6 123 57.6 123 69.6 61 69.6 thin fill=grey
text 92 61.2 "25 H7" center size=6.6
poly 123 53.6 149 53.6 149 73.6 123 73.6 thin fill=pink
text 136 61.3 "NO" center size=6.4
text 90 7 "Plug gauge" center bold size=7.4
text 38 39 "long end" center size=6.4
text 136 39 "short end" center size=6.4
circle 205.0 63.6 25.0 thin fill=blue
circle 205.0 63.6 12.0 thin fill=white
text 205 29 "GO" center bold size=6.8
circle 265.0 63.6 25.0 thin fill=pink
circle 265.0 63.6 12.0 thin fill=white
text 265 29 "NO GO" center bold size=6.8
text 235 7 "Ring gauges" center bold size=7.4
poly 327 87.6 443 87.6 443 72.6 407 72.6 407 54.6 443 54.6 443 39.6 327 39.6 327 53.6 363 53.6 363 73.6 327 73.6 thin fill=blue
text 343 61 "GO" center bold size=6.8
text 428 61 "NO GO" center bold size=6.2
text 385 61 "25 h6" center size=6.4
text 385 7 "Snap gauge (double ended)" center bold size=7.4
:::

**1. Plain plug gauge.** A cylinder with ground ends, for checking **holes**. The GO end is longer than the NO GO end, so that they can be recognised at once. Types: solid double-ended, single-ended, renewable-end, **progressive** (GO and NO GO on the same side, quicker) and shell type for large sizes. The size, the tolerance and the words GO and NO GO are marked on the handle.

**2. Ring gauge.** A ring with an accurate hole, for checking **shafts**. The GO ring has the high limit and the NO GO ring has the low limit of the shaft. The NO GO ring has a groove (or a red mark) on its outside. Two rings are needed.

**3. Snap (gap or calliper) gauge.** A C-shaped frame with two flat parallel jaws, for checking **shafts, lengths and thicknesses**. It is quicker than a ring gauge and can be used while the work is between centres. Types: solid double-ended, solid progressive and **adjustable** (the anvils are set with slip gauges).

**4. Taper gauges.** Plug and ring gauges with a taper. Two lines or a step show the limits: the end of a good part must lie between them.

**5. Thread gauges.** Thread plug gauges for nuts and thread ring gauges for bolts. The GO gauge has the full thread form; the NO GO gauge checks only the effective diameter.

**6. Other gauges.** Feeler gauges (gaps), radius and fillet gauges, screw pitch gauges, depth and height gauges, position gauges.

# 5.5 Comparators

A **comparator** compares the size of a part with a **standard** (usually slip gauges). It does not give the full size; it shows the small **difference** from the standard, **magnified** many times.

**Use:** the instrument is set to zero with slip gauges of the basic size. The gauges are removed and the part is placed under the plunger. The pointer shows the deviation (+ or −).

**Essential parts:** the sensing unit (plunger), the **magnifying system** and the indicating unit (scale and pointer).

## 5.5.1 Characteristics of a good comparator

1. **Robust** design, which is not affected by normal use.
2. **Linear scale** with a wide enough range.
3. **High magnification** and sensitivity.
4. **Quick reading:** the pointer comes to rest quickly without vibration (dead beat).
5. **No backlash,** low friction and small inertia of the moving parts.
6. **Small and uniform measuring pressure.**
7. **Compensation for temperature.**
8. Can be used for different kinds of work.
9. Hard, wear-resistant contact point.

**Uses:** checking of parts in mass production, checking newly bought gauges, as laboratory standards for setting working gauges, and as working gauges to prevent spoiled work.

## 5.5.2 Classification

| Type | Principle of magnification | Examples |
|---|---|---|
| **Mechanical** | Levers, gears, racks, strips, reeds | Dial indicator, Johansson mikrokator, reed type, Sigma |
| **Optical** | Reflection or projection of light | Zeiss optimeter |
| **Mechanical-optical** | Lever and light beam | Zeiss ultra-optimeter, Eden-Rolt |
| **Electrical and electronic** | Change of inductance, resistance or voltage | LVDT, strain gauge type |
| **Pneumatic** | Change of air pressure or flow | Solex air gauge |
| **Others** | Fluid displacement, ultrasonic, projection | Prestwich gauge, profile projector |

## 5.5.3 Systems of displacement amplification in mechanical comparators

- **Rack and pinion:** the plunger has a rack that turns a pinion and the pointer.
- **Gear train:** large gears drive small gears, as in the dial indicator.
- **Cam and gear train:** a cam turns the first gear.
- **Lever with toothed sector:** a lever turns a toothed sector and a pinion.
- **Compound levers:** magnification = product of the lever ratios.
- **Twisted taut strip:** pulling a twisted strip makes its middle turn (Johansson mikrokator).
- **Lever and band wrapped round a drum:** as in the Sigma comparator.
- **Flexible reeds:** as in the reed type comparator.

**Advantages of mechanical comparators:** cheap, no outside supply, usually a linear scale, robust, small and easy to carry.

**Disadvantages:** more moving parts, so more friction and inertia; wear and backlash reduce the accuracy; limited range; parallax error of the pointer.

# 5.6 Mechanical Comparators

## 5.6.1 Reed type comparator

:::fig Reed type comparator
type: draw
size: 460 209.4
poly 147 29 193 29 193 99 147 99 thin fill=grey
text 170 65.8 "fixed" center size=7
text 170 57.2 "block A" center size=7
poly 247 29 293 29 293 99 247 99 thin fill=blue
text 270 65.8 "floating" center size=7
text 270 57.2 "block B" center size=7
poly 193 84.8 247 84.8 247 87.2 193 87.2 thin fill=cream
poly 193 40.8 247 40.8 247 43.2 193 43.2 thin fill=cream
poly 266 7 274 7 274 29 266 29 thin fill=cream
arrow 286 8 286 28 red
text 292 15.4 "plunger" left size=6.8
pline 191.0 99 196.0 124 212.0 142 navy
pline 249.0 99 238.0 124 214.0 144 navy
poly 210 141.5 218 141.5 218 146.5 210 146.5 thin fill=white
line 214 146 204 190 red
pline 240.0 189 236.0 191.1 231.8 192.9 227.5 194.2 223.0 195.2 218.5 195.8 214.0 196 209.5 195.8 205.0 195.2 200.5 194.2 196.2 192.9 192.0 191.1 188.0 189 navy
line 234.3 187.5 237.2 193.8 thin
line 225.6 190.6 227.3 197.4 thin
line 216.5 191.9 216.9 198.9 thin
line 207.3 191.5 206.3 198.5 thin
line 198.4 189.4 196.1 196 thin
line 190 185.6 186.5 191.6 thin
line 243 116 300 134 thin
dot 243.0 116
text 303 131.4 "vertical reeds, joined at the top" left size=6.8
line 220 86 330 106 thin
dot 220.0 86
text 333 103.4 "horizontal reeds" left size=6.8
line 206 180 140 170 thin
dot 206.0 180
text 137 167.4 "pointer" right size=6.8
text 252 197.4 "scale" left size=6.8
:::

**Construction:** a **fixed block A** and a **floating block B** are connected by **two horizontal flat steel strips (reeds)**. The measuring **plunger (spindle)** is fixed to block B. Two **vertical reeds** are fixed to A and B, and their upper ends are joined. The pointer is fixed at this joint.

**Working:** when the plunger moves up, block B moves up parallel to block A. The vertical reed on B is pushed up, but it is joined with the reed on A, so it cannot slide past it. The two vertical reeds therefore **bend and swing** to one side, and the pointer sweeps over a scale.

- Mechanical magnification is about 100 times or less. With an additional **optical lever** (a light beam and a shadow of the target on the scale) the total magnification can be 500 to 1000 times or more.
- There are **no sliding parts, so there is no friction and no backlash**.

## 5.6.2 Sigma comparator

:::fig Sigma comparator (simplified)
type: draw
size: 460 246.6
poly 144.0 19 156.0 19 156.0 111 144.0 111 thin fill=blue
pline 122.0 101 178.0 101 gold
pline 122.0 31 178.0 31 gold
poly 114.5 95 121.5 95 121.5 107 114.5 107 thin fill=grey
poly 178.5 95 185.5 95 185.5 107 178.5 107 thin fill=grey
poly 114.5 25 121.5 25 121.5 37 114.5 37 thin fill=grey
poly 178.5 25 185.5 25 185.5 37 178.5 37 thin fill=grey
arrow 150.0 7 150.0 18 red
poly 156.0 71 156.0 59 169.0 65 thin fill=pink
poly 173.0 66 199.0 66 199.0 88 173.0 88 thin fill=cream
poly 173.0 40 199.0 40 199.0 54 173.0 54 thin fill=grey
line 177.0 66 196.0 54 red
line 196.0 66 177.0 54 red
line 186.0 88 216.0 141 navy
pline 230.0 175 216.0 141 252.0 155 navy
circle 247.0 171 8.0 thin fill=green
line 230.0 175 240.5 176 red
line 252.0 155 253.0 165.5 red
line 247.0 171 313.0 211 thick
pline 326.2 182.1 325.3 187.6 323.9 193.1 322.2 198.4 320.1 203.5 317.6 208.6 314.8 213.4 311.7 218 308.3 222.4 304.5 226.6 300.5 230.5 296.3 234 291.7 237.3 navy
line 321.3 186.8 329.2 188.5 thin
line 317.0 200.7 324.3 203.8 thin
line 310.0 213.5 316.6 218 thin
line 300.7 224.7 306.4 230.4 thin
line 289.5 234 294.0 240.6 thin
line 150.0 41 96.0 53 thin
dot 150.0 41
text 93.0 50.4 "plunger" right size=6.8
line 162.0 65 96.0 77 thin
dot 162.0 65
text 93.0 74.4 "knife edge" right size=6.8
line 128.0 101 96.0 117 thin
dot 128.0 101
text 93.0 114.4 "slit diaphragm" right size=6.8
line 194.0 79 242.0 89 thin
dot 194.0 79
text 245.0 86.4 "moving block" left size=6.8
line 186.0 60 242.0 63 thin
dot 186.0 60
text 245.0 60.4 "crossed strips (hinge)" left size=6.8
line 186.0 45 242.0 39 thin
dot 186.0 45
text 245.0 36.4 "fixed block" left size=6.8
line 204.0 120 180.0 137 thin
dot 204.0 120
text 177.0 134.4 "forked arm, length L" right size=6.8
line 247.0 167 292.0 141 thin
dot 247.0 167
text 295.0 138.4 "drum, radius r" left size=6.8
line 234.0 175.5 206.0 195 thin
dot 234.0 175.5
text 203.0 192.4 "bronze band" right size=6.8
line 280.0 191 244.0 217 thin
dot 280.0 191
text 241.0 214.4 "pointer, length R" right size=6.8
text 330.0 228.4 "scale" left size=6.8
:::

**Construction and working**

1. The **plunger** is held by a pair of slit diaphragms, so that it moves vertically without friction.
2. A **knife edge** is fixed on the plunger. It presses on the **moving block** of a **crossed-strip hinge** at a small distance x from the hinge.
3. The crossed-strip hinge has a fixed block and a moving block, connected by thin flexible strips at right angles to each other. The knife edge makes the moving block turn about the hinge.
4. The moving block carries a light metal **Y-shaped (forked) arm** of effective length L.
5. A thin **phosphor bronze band** is fixed to the two ends of the forked arm and is **wrapped round a small drum** of radius r. When the arm swings, the band turns the drum and the **pointer** of length R.
6. An eddy-current disc and a magnet stop the vibration of the pointer (dead beat).

**Magnification = (L/x) × (R/r)**

It can be changed by moving the knife edge (x) or by changing the drum (r). Magnifications of 300 to 5000 times are possible.

**Advantages:** safe, because the knife edge simply leaves the block if the plunger is pressed too far; dead-beat reading; no parallax with a mirror scale; constant measuring pressure by a magnet. **Disadvantages:** wear of the moving parts; less sensitive than optical and electrical types.

:::note Example 4 (magnification of a Sigma comparator)
In a Sigma comparator the forked arm is 60 mm long, the knife edge is 1.5 mm from the hinge, the drum radius is 2 mm and the pointer is 75 mm long. Find the magnification. How far does the pointer move for a change of size of 0.001 mm?
Magnification = (60/1.5) × (75/2) = 40 × 37.5 = **1500**.
Movement = 1500 × 0.001 = **1.5 mm**.
:::

# 5.7 Zeiss Ultra-Optimeter

This is an optical comparator of high magnification. It uses a **double reflection** of light.

:::fig Zeiss ultra-optimeter (simplified)
type: draw
size: 460 227
poly 67.0 150 93.0 150 93.0 168 67.0 168 thin fill=cream
text 80.0 156.6 "lamp" center size=6.6
poly 115.0 147 121.0 147 121.0 171 115.0 171 thin fill=green
poly 140.0 173 145.0 159 140.0 145 135.0 159 thin fill=blue
poly 160.5 146 163.5 146 163.5 172 160.5 172 thin fill=grey
line 93.0 159 216.0 159 gold
line 204.0 171 228.0 147 thick
line 216.0 159 216.0 73 gold
poly 198.0 121 216.0 126 234.0 121 216.0 116 thin fill=blue
line 190.0 61 244.0 77 thick
line 216.0 69 282.0 107 gold
line 272.0 117 290.0 95 thick
poly 187.5 21 196.5 21 196.5 57 187.5 57 thin fill=blue
poly 172.0 13 212.0 13 212.0 21 172.0 21 thin fill=pink
text 192.0 14.7 "work" center size=6.4
poly 162.0 7 222.0 7 222.0 13 162.0 13 thin fill=grey
circle 237.0 71 2.6 thin fill=white
line 216.0 159 216.0 213 gold
poly 199.0 193.5 233.0 193.5 233.0 196.5 199.0 196.5 thin fill=pink
poly 205.0 209 227.0 209 227.0 221 205.0 221 thin fill=blue
line 118.0 167 100.0 195 thin
dot 118.0 167
text 97.0 192.4 "green filter" right size=6.8
line 140.0 149 128.0 127 thin
dot 140.0 149
text 125.0 124.4 "condenser" right size=6.8
text 162.0 136.4 "index" center size=6.6
line 224.0 152 272.0 159 thin
dot 224.0 152
text 275.0 156.4 "half-silvered mirror" left size=6.8
line 228.0 121 272.0 137 thin
dot 228.0 121
text 275.0 134.4 "objective lens" left size=6.8
line 200.0 64 160.0 83 thin
dot 200.0 64
text 157.0 80.4 "movable mirror M1" right size=6.8
line 282.0 106 312.0 101 thin
dot 282.0 106
text 315.0 98.4 "fixed mirror M2" left size=6.8
line 230.0 195 272.0 195 thin
dot 230.0 195
text 275.0 192.4 "graticule with scale" left size=6.8
line 224.0 215 272.0 215 thin
dot 224.0 215
text 275.0 212.4 "eyepiece" left size=6.8
line 192.0 33 160.0 43 thin
dot 192.0 33
text 157.0 40.4 "plunger" right size=6.8
line 237.0 71 272.0 67 thin
dot 237.0 71
text 275.0 64.4 "pivot" left size=6.8
:::

**Construction and working**

1. Light from a lamp passes through a green filter, which removes the heat and gives light that is not tiring for the eye.
2. A condenser sends the light through an **index mark** on a glass plate. A half-silvered mirror turns it down through an objective, which makes the rays parallel.
3. The light falls on the **movable mirror M_{1}**, which is tilted by the plunger. It is reflected to a **fixed mirror M_{2}** and back again to M_{1}. So the light is reflected **twice from the moving mirror**, which doubles the magnification.
4. The light returns through the objective and the half-silvered mirror and forms an image of the index mark on a **graticule with a scale**. It is seen through an eyepiece.

When the plunger moves by a small distance h at a distance d from the pivot, the mirror turns through θ = h/d. A single reflection turns the ray by 2θ, and the double reflection by 4θ.

**Advantages:** very high accuracy (reading to 0.2 μm), few moving parts, no parallax, weightless light beam as a pointer. **Disadvantages:** needs a lamp and a dark place, expensive, heat of the lamp may cause errors, and continuous use tires the eye. It is a laboratory instrument for checking slip gauges.

# 5.8 Solex Air Gauge

This is a **pneumatic comparator** of the **back-pressure** type.

:::fig Solex air gauge (simplified)
type: draw
size: 460 179.4
poly 88.0 7 172.0 7 172.0 97 88.0 97 thin fill=white
poly 89.0 7.5 171.0 7.5 171.0 80.5 89.0 80.5 thin fill=blue
poly 104.0 22 112.0 22 112.0 132 104.0 132 thin fill=white
circle 102.0 32 2.0 thin fill=white
circle 114.0 38 2.0 thin fill=white
circle 100.0 48 2.0 thin fill=white
circle 117.0 52 2.0 thin fill=white
circle 103.0 64 2.0 thin fill=white
poly 34.0 137 344.0 137 344.0 151 34.0 151 thin fill=cream
arrow 14.0 144 34.0 144 red
text 12.0 153.4 "air supply" left size=6.6
poly 57.0 133 63.0 133 63.0 155 57.0 155 thin fill=pink
poly 104.0 131 112.0 131 112.0 139 104.0 139 thin fill=cream
poly 198.0 137 202.0 137 202.0 151 198.0 151 thin fill=white
poly 198.0 151 202.0 151 202.0 146 198.0 146 thin fill=grey
poly 198.0 137 202.0 137 202.0 142 198.0 142 thin fill=grey
poly 228.0 37 236.0 37 236.0 137 228.0 137 thin fill=white
poly 228.5 37.5 235.5 37.5 235.5 70.5 228.5 70.5 thin fill=blue
poly 160.0 12 236.0 12 236.0 20 160.0 20 thin fill=blue
poly 334.0 83 344.0 83 344.0 137 334.0 137 thin fill=cream
poly 327.0 60 353.0 60 353.0 84 327.0 84 thin fill=green
poly 310.0 56 310.0 88 324.0 88 324.0 56 thin fill=grey
poly 356.0 56 356.0 88 370.0 88 370.0 56 thin fill=grey
line 60.0 150 70.0 170 thin
dot 60.0 150
text 73.0 167.4 "flow valve" left size=6.8
line 200.0 150 210.0 170 thin
dot 200.0 150
text 213.0 167.4 "control orifice" left size=6.8
line 108.0 112 86.0 120 thin
dot 108.0 112
text 83.0 117.4 "dip tube" right size=6.8
line 130.0 22 80.0 16 thin
dot 130.0 22
text 77.0 13.4 "water tank" right size=6.8
line 234.0 104 256.0 108 thin
dot 234.0 104
text 259.0 105.4 "manometer tube" left size=6.8
line 344.0 72 382.0 112 thin
dot 344.0 72
text 385.0 109.4 "measuring head with jets" left size=6.8
line 363.0 62 382.0 52 thin
dot 363.0 62
text 385.0 49.4 "work (bore)" left size=6.8
dim 158.0 22 158.0 80.5 ""
text 162.0 51.4 "H" left bold size=7
dim 248.0 70.5 248.0 80.5 ""
text 252.0 72.9 "h" left bold size=7
line 172.0 80.5 250.0 80.5 dash
:::

**Construction:** filtered air at high pressure passes through a **flow valve** into a chamber. A **dip tube** goes down into a tank of water to a depth H (usually 500 mm). Extra air escapes from the bottom of the tube as bubbles, so the pressure stays **constant at H** of water. The air then passes through a **control orifice** to the **measuring head**, which has small jets. A **manometer tube** with a scale is connected between the control orifice and the measuring head. Its other end is the water in the tank.

**Working**

- The measuring head is placed in the bore. The air escapes through the small **gap** between the jets and the surface of the bore.
- A **large bore** gives a larger gap, so more air escapes and the back pressure falls. A **small bore** gives a smaller gap, and the back pressure rises.
- The change of the pressure h is seen as a change of the water level in the manometer tube. The scale is first set with two master rings.
- By turning and moving the head along the bore, **ovality and taper** are also found.

**Advantages**

- **No metal contact** with the work, so no wear and no scratches; soft and thin parts can be measured.
- High magnification (up to 30000 times), and very few moving parts.
- The air jet cleans the surface. Several dimensions can be checked at once.
- Best method for long bores, and for ovality and taper.

**Disadvantages:** needs a compressed air supply that is clean and of constant pressure; the scale is not uniform; not portable; a different measuring head is needed for each size; slower response.

# 5.9 LVDT (Linear Variable Differential Transformer)

The LVDT is an **electrical comparator (transducer)** that changes a straight movement into a voltage.

:::fig LVDT: construction and output
type: draw
size: 460 128
poly 55 76.6 105 76.6 105 94.6 55 94.6 thin fill=blue
text 80 83.1 "S1" center size=7
poly 55 28.6 105 28.6 105 46.6 55 46.6 thin fill=blue
text 80 35.1 "S1" center size=7
poly 110 76.6 170 76.6 170 94.6 110 94.6 thin fill=cream
text 140 83.1 "P" center size=7
poly 110 28.6 170 28.6 170 46.6 110 46.6 thin fill=cream
text 140 35.1 "P" center size=7
poly 175 76.6 225 76.6 225 94.6 175 94.6 thin fill=blue
text 200 83.1 "S2" center size=7
poly 175 28.6 225 28.6 225 46.6 175 46.6 thin fill=blue
text 200 35.1 "S2" center size=7
poly 98 53.6 182 53.6 182 69.6 98 69.6 thin fill=grey
text 140 59.2 "soft iron core" center size=6.6
line 182 61.6 262 61.6 thick
arrow 236 49.6 256 49.6 red
arrow 236 49.6 216 49.6 red
text 262 47 "movement" left size=6.6
text 268 61 "plunger" left size=6.6
pline 128.0 94.6 128.0 111.6 152.0 111.6 152.0 94.6 navy
text 140 116 "a.c. input" center size=6.8
pline 66.0 28.6 66.0 9.6 104.0 9.6 navy
pline 214.0 28.6 214.0 9.6 176.0 9.6 navy
pline 94.0 28.6 94.0 19.6 186.0 19.6 186.0 28.6 navy
text 140 7 "output e1 − e2" center size=6.8
arrow 308 57.6 436 57.6 navy
arrow 370 11.6 370 109.6 navy
line 326 93.6 370 57.6 red
line 370 57.6 414 93.6 red
text 436 46 "core position" right size=6.6
text 374 109 "output" left size=6.6
text 330 99 "towards S1" center size=6.2
text 414 99 "towards S2" center size=6.2
:::

**Construction:** a **primary coil P** is in the middle and two equal **secondary coils S_{1} and S_{2}** are on its sides, all on one hollow tube. A **soft iron core** moves inside the tube and is connected to the plunger. The two secondary coils are connected in **series opposition**.

**Working:** an alternating current in P induces voltages e_{1} and e_{2} in the two secondary coils. The output is **e_{o} = e_{1} − e_{2}**.

- **Core at the centre (null position):** e_{1} = e_{2}, so the output is **zero**.
- **Core moved towards S_{1}:** e_{1} > e_{2}, so there is an output in phase with the input.
- **Core moved towards S_{2}:** e_{2} > e_{1}, so there is an output of opposite phase.

The **size** of the output is proportional to the movement, and its **phase** shows the direction. The graph is a straight line within the linear range.

**Advantages:** no contact between the core and the coils, so no friction and a long life; very high resolution; linear; strong output; magnification up to 10000 and more; can be read at a distance and recorded. **Disadvantages:** affected by magnetic fields, vibration and temperature; needs an a.c. supply and an electronic circuit.

# 5.10 Ultrasonic Gauges

An **ultrasonic gauge** measures the **thickness** of a part from **one side only** with sound waves of high frequency (about 1 to 20 MHz).

:::fig Ultrasonic thickness gauge
type: draw
size: 460 86
poly 35 14.6 225 14.6 225 54.6 35 54.6 thin fill=blue
text 62 32 "part" center size=7.2
poly 113 56.6 147 56.6 147 76.6 113 76.6 thin fill=cream
text 130 64.2 "probe" center size=6.8
poly 113 54.4 147 54.4 147 56.8 113 56.8 thin fill=pink
arrow 124 52.6 124 16.6 red
arrow 136 16.6 136 52.6 navy
dim 246.0 14.6 246.0 54.6 ""
text 252 32 "T" left bold size=7.4
line 144 55.6 176 76.6 thin
dot 144.0 55.6
text 179 74 "couplant" left size=6.8
text 116 32 "pulse" right size=6.4
text 142 32 "echo" left size=6.4
arrow 296 18.6 440 18.6 navy
arrow 300 14.6 300 78.6 navy
text 438 7 "time" right size=7.2
line 320 18.6 320 66.6 red
line 396 18.6 396 48.6 navy
dim 320.0 72.6 396.0 72.6 "t"
text 324 36 "pulse" left size=6.4
text 400 36 "echo" left size=6.4
:::

**Working:** a **piezoelectric crystal** in the probe sends a short pulse into the part. A thin layer of oil or gel (**couplant**) is needed between the probe and the surface. The pulse is reflected at the opposite face and returns to the probe. The instrument measures the time t between the two pulses.

**Thickness T = V t/2**, where V is the speed of sound in the material (about 5900 m/s in steel).

**Uses:** wall thickness of pipes, tanks, ship hulls, castings and plastic; corrosion; internal cracks. **Advantages:** needs only one side, does not damage the part, quick, portable. **Limitations:** needs a couplant and a smooth surface; must be calibrated for each material; difficult for coarse-grained castings.

:::note Example 5 (ultrasonic thickness)
The echo from a steel plate returns after 6.8 μs. The speed of sound in steel is 5900 m/s. Find the thickness.
T = V t/2 = 5900 × 6.8 × 10^{−6}/2 = 0.02006 m = **20.1 mm**.
:::

# 5.11 Angular Measurement

The unit of angle is the **degree**: 1° = 60 minutes ( ′ ) and 1′ = 60 seconds ( ″ ). The SI unit is the radian: 1 rad = 57.2958°.

## 5.11.1 Vernier bevel protractor

:::fig Vernier bevel protractor
type: draw
size: 460 139.4
poly 75 7 265 7 265 21 75 21 thin fill=grey
text 170 11.5 "stock (base)" center size=7
poly 185 20 215 20 215 40 185 40 thin fill=grey
circle 200.0 60 38.0 thin fill=blue
poly 149.8 26.5 308.8 111 303.1 121.6 144.2 37.1 thin fill=cream
circle 200.0 60 26.0 thin fill=white
line 234 60 238 60 thin
line 232.8 68.8 236.7 69.8 thin
line 229.4 77 232.9 79 thin
line 224 84 226.9 86.9 thin
line 217 89.4 219 92.9 thin
line 208.8 92.8 209.8 96.7 thin
line 200 94 200 98 thin
line 191.2 92.8 190.2 96.7 thin
line 183 89.4 181 92.9 thin
line 176 84 173.1 86.9 thin
line 170.6 77 167.1 79 thin
line 167.2 68.8 163.3 69.8 thin
line 166 60 162 60 thin
line 167.2 51.2 163.3 50.2 thin
line 170.6 43 167.1 41 thin
line 176 36 173.1 33.1 thin
line 183 30.6 181 27.1 thin
line 191.2 27.2 190.2 23.3 thin
line 200 26 200 22 thin
line 208.8 27.2 209.8 23.3 thin
line 217 30.6 219 27.1 thin
line 224 36 226.9 33.1 thin
line 229.4 43 232.9 41 thin
line 232.8 51.2 236.7 50.2 thin
line 215.7 75.4 218.6 78.2 red
line 213.5 77.3 216 80.5 red
line 211.1 79 213.2 82.4 red
line 208.5 80.3 210.1 84 red
line 205.8 81.2 206.8 85.1 red
line 202.9 81.8 203.4 85.8 red
line 200 82 200 86 red
line 197.1 81.8 196.6 85.8 red
line 194.2 81.2 193.2 85.1 red
line 191.5 80.3 189.9 84 red
line 188.9 79 186.8 82.4 red
line 186.5 77.3 184 80.5 red
line 184.3 75.4 181.4 78.2 red
circle 200.0 60 5.0 thin fill=grey
line 288.3 106.9 350 130 thin
dot 288.3 106.9
text 353 127.4 "adjustable blade" left size=6.8
line 166 70 116 90 thin
dot 166.0 70
text 113 87.4 "main scale (degrees)" right size=6.8
line 192 83 140 116 thin
dot 192.0 83
text 137 113.4 "vernier scale" right size=6.8
line 200 60 284 52 thin
dot 200.0 60
text 287 49.4 "locking nut" left size=6.8
text 290 11.4 "least count = 5 minutes" left bold size=7
:::

**Construction:** a **stock** with a flat working edge is fixed to a circular **main scale** divided in degrees (0 to 90 to 0 to 90). A **turret** with the **vernier scale** turns on it and carries the **adjustable blade**, about 150 or 300 mm long, which can be moved lengthwise and clamped. An **acute-angle attachment** is used for small angles.

**Least count:** the vernier has **12 divisions on each side of zero**, and they cover **23 degrees** of the main scale.

One vernier division = 23°/12 = 1° 55′. Two main scale divisions = 2°.

**Least count = 2° − 1° 55′ = 5′**

**Reading** = main scale degrees + (number of the vernier line that coincides) × 5′, read in the same direction from zero.

**Uses:** angles of V-blocks, bevel gears, tapers, inclined faces and the tool angles.

:::note Example 6 (reading of a bevel protractor)
The zero of the vernier lies between 28° and 29° on the main scale, and the 7th vernier line coincides with a main scale line. Find the angle.
Angle = 28° + 7 × 5′ = **28° 35′**.
:::

## 5.11.2 Sine bar

:::fig Sine bar on slip gauges: sin θ = h/L
type: draw
size: 460 138.9
poly 65 7 395 7 395 17 65 17 thin fill=grey
text 230 9.6 "surface plate" center size=6.6
poly 105.6 24 313.9 116.7 307.4 131.3 99.1 38.6 thin fill=blue
circle 120.0 26 9.0 thin fill=cream
circle 302.7 107.3 9.0 thin fill=cream
poly 285.7 17 319.7 17 319.7 37.3 285.7 37.3 thin fill=white
poly 285.7 37.3 319.7 37.3 319.7 57.7 285.7 57.7 thin fill=green
poly 285.7 57.7 319.7 57.7 319.7 78 285.7 78 thin fill=white
poly 285.7 78 319.7 78 319.7 98.3 285.7 98.3 thin fill=green
line 120 26 302.7 107.3 center
line 120 26 212 26 dash
pline 180.0 26 179.9 29.1 179.7 32.3 179.3 35.4 178.7 38.5 178.0 41.5 177.1 44.5 176.0 47.5 174.8 50.4 navy
text 186 36.4 "θ" left bold size=8
dim 336.7 17 336.7 98.3 ""
text 342.7 55.1 "h = slip gauges" left size=7
dim 108.6 51.6 291.3 132.9 ""
text 193.1 95.3 "L" center bold size=8
line 116 24 70 44 thin
dot 116.0 24
text 67 41.4 "roller" right size=6.8
:::

A **sine bar** is a hardened, ground and stabilised steel bar with **two rollers of equal diameter** fixed at its ends. The distance L between the centres of the rollers is exact: **100, 200, 250 or 300 mm**. The upper surface is parallel to the line through the roller centres.

**Principle:** one roller rests on a surface plate and the other on slip gauges of height h. Then

**sin θ = h/L**

**Use 1: setting to a known angle.** Calculate h = L sin θ, build this height with slip gauges, and place it under one roller. The bar then makes the angle θ with the surface plate.

**Use 2: measuring an unknown angle.** The work is placed on the bar and clamped to an angle plate. A dial indicator is moved along the upper surface of the work, and the slip gauges are changed until the reading is **the same at both ends**. Then θ = sin^{−1}(h/L). For **large and heavy work** the sine bar is placed on the work, and the heights of the two rollers are measured with a height gauge: sin θ = (H_{2} − H_{1})/L.

**Requirements:** the rollers must have the same diameter and be truly round; their centres must be at exactly L; their axes must be parallel to each other and to the upper face; the upper face must be flat.

**Limitation: why it is not used above 45°.** From h = L sin θ, the error of the angle is

**dθ = tan θ (dh/h − dL/L)**

As θ increases, tan θ rises quickly. A small error in h or L then gives a large error in the angle. The bar is also hard to hold at a steep angle. For angles above 45° the **complementary angle** is set, or angle gauges are used.

**Related tools:** **sine centre** (a sine bar with two centres, for conical work), **sine table** (larger, for heavy work) and compound sine table (two directions).

:::note Example 7 (height of the slip gauges)
A 200 mm sine bar is to be set to 27° 30′. Find the height of the slip gauges, and build it with the M 87 set to the nearest 0.005 mm.
h = 200 × sin 27.5° = 200 × 0.46175 = **92.350 mm**.
92.350 − 1.35 = 91.000; − 1.0 = 90; − 90 = 0.
**1.35 + 1 + 90 = 92.35 mm** (3 gauges).
:::

:::note Example 8 (unknown angle)
A 200 mm sine bar is level with the work when the slip gauges are 54.464 mm high. Find the angle.
sin θ = 54.464/200 = 0.27232. θ = **15° 48′ 8.5″**.
:::

:::note Example 9 (error at larger angles)
The slip gauges of a 200 mm sine bar have an error of 0.01 mm. Find the error of the angle at 30° and at 60°.
From h = L sin θ, dh = L cos θ dθ, so dθ = dh/(L cos θ).
At 30°: dθ = 0.01/(200 × 0.866) = 5.77 × 10^{−5} rad = **11.9″**.
At 60°: dθ = 0.01/(200 × 0.5) = 1 × 10^{−4} rad = **20.6″**.
The error is much larger at the steep angle.
:::

## 5.11.3 Angle gauges

**Angle gauges** (Dr. Tomlinson, NPL, 1939) are hardened steel wedges, about 75 mm long and 16 mm wide, with lapped faces. They can be **wrung together** like slip gauges. The angles can be **added** (thick ends on the same side) or **subtracted** (one gauge reversed). So a few gauges give any angle.

:::fig Adding and subtracting angle gauges
type: draw
size: 460 95.1
poly 60 27.6 170 27.6 162 68.8 thin fill=blue
poly 60 27.6 162 68.8 151.2 89.1 thin fill=cream
text 142 39 "27°" center size=7
text 134 69 "9°" center size=7
text 110 7 "added: 27° + 9° = 36°" center bold size=7.4
poly 290 27.6 400 27.6 392 68.8 thin fill=blue
poly 392 68.8 290 27.6 283.7 49.7 thin fill=cream
text 368 39 "27°" center size=7
text 312 47 "9°" center size=7
text 344 7 "subtracted: 27° − 9° = 18°" center bold size=7.4
:::

**Set of 13 gauges (with a square block of 90°)**

| Series | Gauges |
|---|---|
| **Degrees** | 1°, 3°, 9°, 27°, 41° |
| **Minutes** | 1′, 3′, 9′, 27′ |
| **Seconds** | 3″, 6″, 18″, 30″ |

(The seconds are often given as 0.05′, 0.1′, 0.3′ and 0.5′.) Any angle from 0° to 90° can be built in steps of 3″, and with the square block up to 360°.

**Method:** build the degrees first, then the minutes, then the seconds. Use + and − signs.

:::note Example 10 (build 57° 34′ 9″)
**Degrees:** 41° + 27° = 68°; 68° − 9° = 59°; 59° − 3° = 56°; 56° + 1° = **57°**. Each gauge is used only once.
**Minutes:** 34′ = 27′ + 9′ − 3′ + 1′ = **34′**.
**Seconds:** 9″ = 6″ + 3″.
**57° 34′ 9″ = (41° + 27° − 9° − 3° + 1°) + (27′ + 9′ − 3′ + 1′) + (6″ + 3″)**
:::

:::note Example 11 (build 32° 15′ 33″)
**Degrees:** 27° + 9° − 3° − 1° = **32°**.
**Minutes:** 27′ − 9′ − 3′ = **15′**.
**Seconds:** 30″ + 3″ = **33″**.
**32° 15′ 33″ = (27° + 9° − 3° − 1°) + (27′ − 9′ − 3′) + (30″ + 3″)**
:::

:::note Example 12 (build 102° 8′ 42″)
Use the 90° square block.
**Degrees:** 90° + 9° + 3° = **102°**.
**Minutes:** 9′ − 1′ = **8′**.
**Seconds:** 30″ + 18″ − 6″ = **42″**.
**102° 8′ 42″ = 90° + (9° + 3°) + (9′ − 1′) + (30″ + 18″ − 6″)**
:::

**Advantages over a sine bar:** quick, small, suitable for angles above 45°, no calculation. **Limitations:** the small wringing error of each gauge adds up, and the gauges wear.

# 5.12 Practice (with answers)

:::panel
1. **Which limit does the GO plug gauge check?** The low limit of the hole.
2. **Which gauge gets a wear allowance?** Only the GO gauge.
3. **Hole 30.00 to 30.20, gauge tolerance 10%, wear allowance 10%. Find the GO plug.** 30.02 to 30.04 mm.
4. **For the same hole find the NO GO plug.** 30.20 to 30.22 mm.
5. **A 100 mm sine bar is set to 30°. Find h.** 50 mm.
6. **h = 100 mm and L = 200 mm. Find θ.** 30°.
7. **Which comparator does not touch the work?** The Solex air gauge.
8. **What is the output of an LVDT at the null position?** Zero.
9. **Least count of a vernier bevel protractor?** 5′.
10. **Build 37° 9′ 18″.** 27° + 9° + 1°, 9′, 18″.
:::

# Quick Revision

:::panel
- Gauge: no scale; accepts or rejects. GO = maximum material, NO GO = minimum material.
- Taylor: GO has full form and checks many dimensions. NO GO checks one dimension.
- Gauge tolerance 10% of the work tolerance. Wear allowance 5 to 10%, only on GO.
- Plug: holes. Ring and snap: shafts.
- Comparator: shows the magnified difference from a standard.
- Sigma: magnification = (L/x)(R/r). Reed type: no friction, no backlash.
- Zeiss: double reflection. Solex: back pressure of air, no contact. LVDT: e_{o} = e_{1} − e_{2}.
- Ultrasonic: T = V t/2, from one side.
- Sine bar: sin θ = h/L; not above 45°. Angle gauges: add and subtract.
:::

# 5.13 Important Exam Questions

:::panel
1. Define a gauge. Classify gauges. Differentiate between a gauge and a measuring instrument.
2. State and explain Taylor's principle of gauge design with sketches.
3. Explain the gauge maker's tolerance and the wear allowance with a diagram.
4. Design GO and NO GO gauges for given hole and shaft limits.
5. Explain plug, ring and snap gauges with sketches.
6. What is a comparator? State its characteristics, uses and classification.
7. List the systems of displacement amplification in mechanical comparators.
8. Explain the reed type comparator with a sketch.
9. Explain the Sigma comparator with a sketch and derive its magnification.
10. Explain the Zeiss ultra-optimeter with a sketch.
11. Explain the Solex air gauge with a sketch. State its advantages.
12. Explain the construction and working of an LVDT.
13. Write a note on ultrasonic gauges.
14. Explain the vernier bevel protractor and its least count.
15. Explain the sine bar, its uses and its limitation above 45°.
16. Build given angles with angle gauges and find slip gauge heights for a sine bar.
:::
