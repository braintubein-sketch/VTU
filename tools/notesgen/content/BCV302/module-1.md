---
code: BCV302
subject: Engineering Survey
scheme: VTU 2022 Scheme
module: 1
title: Introduction to Surveying and Distance Measurement
syllabus: Engineering surveying: definition and importance for civil engineers. Types: control, topographical, construction, cadastral, hydrographic and underground survey. Surveying through the ages: chain surveying, compass surveying and plane table surveying (concepts and limitations). Measurement of distance: types of tapes, laser distance meter, distance measuring wheel, electronic distance measurement, GPS.
---

# 1.1 Engineering Surveying

**Surveying** is the science and art of finding the **relative positions** of points on, above or below the surface of the earth by measuring distances, angles and heights, and of showing them on a **map or plan**. The opposite work, putting points of a plan on the ground, is called **setting out**.

**Importance for civil engineers**

- Maps and levels are necessary before the design of roads, railways, canals, dams, pipelines and buildings
- It fixes the boundaries and the area of land
- It gives the quantity of earthwork and so the cost
- Position, line and level of every part of a structure are set out by survey
- Movement and settlement of dams, bridges and buildings are observed

## 1.1.1 Principles of surveying

**1. Work from the whole to the part.** First a few **control points** are fixed over the whole area with high accuracy. The space between them is then filled with less exact work. Errors stay small and local.

**2. Fix every new point from at least two reference points** by two measurements (two distances, two angles, or one of each).

:::fig The two principles of surveying
type: draw
size: 460 120.6
line 40.0 33.6 150.0 27.6 navy
line 40.0 33.6 108.0 67.6 navy
line 150.0 27.6 186.0 83.6 navy
line 150.0 27.6 108.0 67.6 navy
line 186.0 83.6 110.0 109.6 navy
line 186.0 83.6 108.0 67.6 navy
line 110.0 109.6 36.0 87.6 navy
line 110.0 109.6 108.0 67.6 navy
line 36.0 87.6 40.0 33.6 navy
line 36.0 87.6 108.0 67.6 navy
line 40.0 33.6 82.0 41.6 dash
line 108.0 67.6 82.0 41.6 dash
circle 82.0 41.6 2.0 thin fill=cream
line 186.0 83.6 156.0 87.6 dash
line 110.0 109.6 156.0 87.6 dash
circle 156.0 87.6 2.0 thin fill=cream
poly 35.0 30.6 45.0 30.6 40.0 38.6 thin fill=pink
poly 145.0 24.6 155.0 24.6 150.0 32.6 thin fill=pink
poly 181.0 80.6 191.0 80.6 186.0 88.6 thin fill=pink
poly 105.0 106.6 115.0 106.6 110.0 114.6 thin fill=pink
poly 31.0 84.6 41.0 84.6 36.0 92.6 thin fill=pink
poly 103.0 64.6 113.0 64.6 108.0 72.6 thin fill=pink
text 194.0 81 "control point" left size=6.8
text 112.0 7 "1 whole to part" center bold size=7
line 280.0 37.6 400.0 37.6 navy
line 280.0 37.6 352.0 97.6 dash
line 400.0 37.6 352.0 97.6 dash
poly 275.0 34.6 285.0 34.6 280.0 42.6 thin fill=pink
poly 395.0 34.6 405.0 34.6 400.0 42.6 thin fill=pink
circle 352.0 97.6 3.0 thin fill=cream
text 274.0 35 "A" right bold size=7.4
text 406.0 35 "B" left bold size=7.4
text 352.0 106 "new point C" center size=7
text 306.0 71 "a" center size=7
text 386.0 69 "b" center size=7
text 340.0 7 "2 two reference points" center bold size=7
:::

## 1.1.2 Plane and geodetic surveying

| Point | Plane surveying | Geodetic surveying |
|---|---|---|
| Shape of the earth | Regarded as flat | Curvature is used |
| Area | Below about 250 km^{2} | Large areas |
| Triangles | Plane, sum of angles 180° | Spherical, sum is larger than 180° |
| Accuracy | Normal | Very high |
| Use | Buildings, roads, canals | National control points |

# 1.2 Types of Surveying

:::fig Types of surveying by purpose
type: draw
size: 460 93
poly 160 67 300 67 300 87 160 87 thin fill=blue
text 230 74.3 "Types of surveying" center size=7.4
line 38 51 423 51 navy
line 230 67 230 51 navy
poly 1.5 7 74.5 7 74.5 39 1.5 39 thin fill=cream
text 38 26.4 "Control" center bold size=6.8
text 38 15.4 "reference points" center size=6.2
arrow 38 51 38 40 navy
poly 78.5 7 151.5 7 151.5 39 78.5 39 thin fill=cream
text 115 26.4 "Topographical" center bold size=6.8
text 115 15.4 "features, heights" center size=6.2
arrow 115 51 115 40 navy
poly 155.5 7 228.5 7 228.5 39 155.5 39 thin fill=cream
text 192 26.4 "Construction" center bold size=6.8
text 192 15.4 "line and level" center size=6.2
arrow 192 51 192 40 navy
poly 232.5 7 305.5 7 305.5 39 232.5 39 thin fill=cream
text 269 26.4 "Cadastral" center bold size=6.8
text 269 15.4 "land boundaries" center size=6.2
arrow 269 51 269 40 navy
poly 309.5 7 382.5 7 382.5 39 309.5 39 thin fill=cream
text 346 26.4 "Hydrographic" center bold size=6.8
text 346 15.4 "water, depth" center size=6.2
arrow 346 51 346 40 navy
poly 386.5 7 459.5 7 459.5 39 386.5 39 thin fill=cream
text 423 26.4 "Underground" center bold size=6.8
text 423 15.4 "tunnels, pipes" center size=6.2
arrow 423 51 423 40 navy
:::

| Type | Purpose | Example |
|---|---|---|
| **Control survey** | Exact horizontal and vertical positions of reference points | GTS stations, bench marks |
| **Topographical survey** | Natural and artificial features and the heights (contours) | Survey of India maps |
| **Construction survey** | Line, level and position for a structure; control during the work | Setting out columns, road levels |
| **Cadastral survey** | Boundaries and areas of land property | Village maps, layout of plots |
| **Hydrographic survey** | Depth, shore line, flow of rivers, lakes and seas | Harbours, reservoirs |
| **Underground survey** | Positions below the ground | Tunnels, mines, metro lines, buried pipes |

**Hydrographic work** uses soundings (depth measurement) by rod, line or **echo sounder**. **Underground work** needs the transfer of line and level through a shaft, by plumb wires or laser. Buried pipes and cables are found with **ground penetrating radar**.

**By instrument:** chain, compass, plane table, levelling, theodolite, tacheometric, total station, GPS, drone.

## 1.2.1 Stages of a survey

1. **Reconnaissance:** the area is visited, stations are chosen.
2. **Field work:** measurement and field book.
3. **Office work:** calculation, checking, drawing.
4. **Setting out** of the project.

## 1.2.2 Scale of a map

Scale = distance on the map ÷ distance on the ground. 1 cm = 50 m means the **representative fraction (RF)** 1 : 5000.

:::note Example 1 (scale)
A line of 6.4 cm on a map stands for 320 m. Find the RF. What is the real area of a plot of 5 cm × 4 cm on this map?
RF = 6.4 cm/32 000 cm = **1 : 5000**, so 1 cm = 50 m.
Area = (5 × 50) × (4 × 50) = 250 × 200 = 50 000 m^{2} = **5 hectares**.
:::

## 1.2.3 Errors

| Error | Cause | Treatment |
|---|---|---|
| **Mistake (blunder)** | Wrong reading or booking | Check measurements |
| **Systematic (cumulative)** | Wrong tape length, temperature | Correction by calculation |
| **Accidental (compensating)** | Small, by chance, + and − | Repeat and take the mean |

# 1.3 Surveying through the Ages

## 1.3.1 Chain surveying

**Principle: triangulation by distances.** The area is divided into triangles. Only **lengths** are measured, no angles. A triangle is fixed by its three sides. The angles should be between 30° and 120° (**well-conditioned triangle**).

:::fig Framework of a chain survey
type: draw
size: 460 161.4
line 80.0 49 370.0 43 red
line 80.0 49 250.0 141 navy
line 370.0 43 250.0 141 navy
line 250.0 141 212.0 46.3 dash
line 156.5 90.4 201.8 46.5 gold
poly 288.0 7 326.0 7 326.0 27 288.0 27 thin fill=grey
line 292.0 27 292.4 44.6 thin
line 322.0 27 322.4 44 thin
poly 75.0 46 85.0 46 80.0 54 thin fill=pink
text 73.0 46.4 "A" right bold size=7.4
poly 365.0 40 375.0 40 370.0 48 thin fill=pink
text 377.0 40.4 "B" left bold size=7.4
poly 245.0 138 255.0 138 250.0 146 thin fill=pink
text 250.0 149.4 "C" center bold size=7.4
text 130.0 34.4 "base line" center size=6.8
line 226.0 79 270.0 79 thin
dot 226.0 79
text 273.0 76.4 "check line" left size=6.8
line 179.2 68.4 116.0 119 thin
dot 179.2 68.4
text 113.0 116.4 "tie line" right size=6.8
line 322.3 36 370.0 23 thin
dot 322.3 36
text 373.0 20.4 "offsets" left size=6.8
text 307.0 14.4 "house" center size=6.4
:::

| Term | Meaning |
|---|---|
| **Survey station** | Corner point of the triangles |
| **Base line** | Longest line, basis of the framework |
| **Check (proof) line** | Tests the accuracy of the triangle |
| **Tie line** | Joins two points on the main lines to take details |
| **Offset** | Short side distance from the line to an object; perpendicular or oblique |

**Instruments:** chain or tape, arrows, ranging rods, offset rod, cross staff, pegs, field book. **Ranging** means to put intermediate points exactly on the line.

**Limitations:** only small, open and nearly level areas; many obstacles (buildings, trees, ponds) make it impossible; slow; no angles, so errors of length grow; low accuracy.

## 1.3.2 Compass surveying

**Principle: traversing.** A series of connected lines is measured. The **length** is measured by tape and the **direction (bearing)** by a magnetic compass.

**Bearing** = horizontal angle between a line and a reference direction (meridian). Meridians: true, magnetic, arbitrary. **Magnetic declination** = angle between the true and the magnetic meridian. **Dip** = angle of the needle with the horizontal.

:::fig The same line as whole circle bearing and quadrantal bearing
type: draw
size: 460 155
arrow 108.0 31.6 108.0 145.6 navy
line 52.0 87.6 164.0 87.6 navy
text 113.0 143 "N" left bold size=7.4
text 168.0 85 "E" left size=7.2
text 48.0 85 "W" right size=7.2
text 113.0 28 "S" left size=7.2
line 108.0 87.6 73.5 43.5 red
text 69.8 36.1 "P" center bold size=7.4
pline 108.0 107.6 113.3 106.9 118.2 104.8 122.4 101.5 125.6 97.2 127.5 92.2 128.0 86.9 127.1 81.6 124.8 76.7 121.3 72.7 116.9 69.7 111.8 68 106.5 67.7 101.3 68.8 96.5 71.2 gold
pline 98.6 69.9 98.4 70.1 98.2 70.2 98.0 70.3 97.7 70.4 97.5 70.6 97.3 70.7 97.1 70.8 96.9 71 96.7 71.1 96.5 71.2 96.3 71.4 96.1 71.5 95.9 71.7 95.7 71.8 gold
arrow 98.0 70.3 95.7 71.8 gold
text 132.0 101 "218°" left size=7
arrow 330.0 31.6 330.0 145.6 navy
line 274.0 87.6 386.0 87.6 navy
text 335.0 143 "N" left bold size=7.4
text 390.0 85 "E" left size=7.2
text 270.0 85 "W" right size=7.2
text 335.0 28 "S" left size=7.2
line 330.0 87.6 295.5 43.5 red
text 291.8 36.1 "P" center bold size=7.4
pline 330.0 63.6 328.9 63.6 327.7 63.7 326.6 63.8 325.5 64 324.4 64.3 323.3 64.6 322.2 64.9 321.1 65.3 320.1 65.7 319.1 66.2 318.1 66.8 317.1 67.4 316.1 68 315.2 68.7 gold
text 317.0 54 "38°" center size=7
text 108.0 7 "WCB = 218°" center bold size=7
text 330.0 7 "QB = S 38° W" center bold size=7
:::

| Point | Whole circle bearing (WCB) | Quadrantal (reduced) bearing (QB) |
|---|---|---|
| Measured from | North, clockwise | North or South, to East or West |
| Range | 0° to 360° | 0° to 90° |
| Instrument | **Prismatic compass** | **Surveyor's compass** |
| Example | 135° | S 45° E |

**Fore bearing and back bearing** differ by exactly 180°. If the difference is not 180°, there is **local attraction** (iron, electric lines, steel structures) at one or both stations.

:::note Example 2 (change of bearings)
Change into QB: a) 57°30′, b) 135°30′, c) 218°15′, d) 312°45′. Find the back bearing of line b).
a) **N 57°30′ E**. b) 180° − 135°30′ = **S 44°30′ E**. c) 218°15′ − 180° = **S 38°15′ W**. d) 360° − 312°45′ = **N 47°15′ W**.
Back bearing of b) = 135°30′ + 180° = **315°30′**.
:::

:::note Example 3 (local attraction)
Find the stations with local attraction and the correct bearings of the closed traverse ABCD.
| Line | Observed FB | Observed BB | Difference | Correct FB | Correct BB |
|---|---|---|---|---|---|
| AB | 44°30′ | 226°30′ | 182°00′ | **45°15′** | **225°15′** |
| BC | 124°30′ | 303°15′ | 178°45′ | **123°15′** | **303°15′** |
| CD | 181°00′ | 1°00′ | 180°00′ | **181°00′** | **1°00′** |
| DA | 289°30′ | 108°45′ | 180°45′ | **289°30′** | **109°30′** |
CD has a difference of 180°, so **C and D are free** from local attraction.
FB of DA (read at D) is right: 289°30′. BB must be 109°30′, observed 108°45′. Correction at A = **+0°45′**.
FB of AB (read at A) = 44°30′ + 0°45′ = 45°15′. BB must be 225°15′, observed 226°30′. Correction at B = **−1°15′**.
FB of BC (read at B) = 124°30′ − 1°15′ = 123°15′. BB = 303°15′, as observed at C: check.
:::

**Limitations:** low accuracy (readings to 30′), influence of iron and electric lines, the magnetic meridian changes with time, not possible in towns and near steel structures.

## 1.3.3 Plane table surveying

**Principle: parallelism.** Field work and plotting are done **at the same time**. The table is always kept parallel to its first position (**orientation**). The rays on the paper are parallel to the lines on the ground.

:::fig Plane table with accessories
type: draw
size: 460 142
poly 110 96.6 300 96.6 306 102.6 104 102.6 thin fill=cream
poly 190 84.6 220 84.6 220 96.6 190 96.6 thin fill=grey
line 205 84.6 150 18.6 thick
line 205 84.6 205 18.6 thick
line 205 84.6 260 18.6 thick
poly 150 102.6 250 102.6 250 106.6 150 106.6 thin fill=blue
poly 152 106.6 155 106.6 155 122.6 152 122.6 thin fill=blue
poly 245 106.6 248 106.6 248 122.6 245 122.6 thin fill=blue
poly 262 102.6 282 102.6 282 107.6 262 107.6 thin fill=green
poly 122 102.6 142 102.6 142 107.6 122 107.6 thin fill=pink
pline 100.0 104.6 94.0 104.6 94.0 78.6 130.0 78.6 navy
line 130 78.6 130 34.6 thin
poly 126 34.6 134 34.6 130 26.6 thin fill=grey
line 200 104.6 220 132.6 thin
dot 200.0 104.6
text 223 130 "alidade" left size=6.8
line 272 105.6 330 122.6 thin
dot 272.0 105.6
text 333 120 "spirit level" left size=6.8
line 132 105.6 90 126.6 thin
dot 132.0 105.6
text 87 124 "trough compass" right size=6.8
line 298 99.6 330 100.6 thin
dot 298.0 99.6
text 333 98 "drawing board, paper" left size=6.8
line 94 88.6 80 88.6 thin
dot 94.0 88.6
text 77 86 "plumbing fork" right size=6.8
line 240 40.6 330 44.6 thin
dot 240.0 40.6
text 333 42 "tripod" left size=6.8
line 60 16.6 350 16.6 thick
text 130 7 "station" center size=6.6
:::

**Equipment:** drawing board on a tripod, **alidade** (plain or telescopic) for sighting and drawing rays, spirit level, trough compass (north line), **plumbing fork** (puts the point on the paper over the point on the ground), paper.

:::fig Methods of plane table surveying
type: draw
size: 460 109.6
text 60.0 7 "radiation" center bold size=7
poly 48.0 53.6 72.0 53.6 72.0 73.6 48.0 73.6 thin fill=cream
line 60.0 63.6 99.5 75.2 red
circle 99.5 75.2 2.0 thin fill=pink
line 60.0 63.6 56.3 97.5 red
circle 56.3 97.5 2.0 thin fill=pink
line 60.0 63.6 20.5 75.2 red
circle 20.5 75.2 2.0 thin fill=pink
line 60.0 63.6 33.0 37.6 red
circle 33.0 37.6 2.0 thin fill=pink
line 60.0 63.6 87.0 37.6 red
circle 87.0 37.6 2.0 thin fill=pink
poly 57.0 61.8 63.0 61.8 60.0 66.6 thin fill=pink
text 174.0 7 "intersection" center bold size=7
poly 130.0 27.6 152.0 27.6 152.0 45.6 130.0 45.6 thin fill=cream
poly 196.0 27.6 218.0 27.6 218.0 45.6 196.0 45.6 thin fill=cream
line 141.0 36.6 207.0 36.6 navy
line 141.0 36.6 164.0 91.6 red
line 207.0 36.6 164.0 91.6 red
circle 164.0 91.6 2.0 thin fill=pink
line 141.0 36.6 190.0 83.6 red
line 207.0 36.6 190.0 83.6 red
circle 190.0 83.6 2.0 thin fill=pink
text 174.0 27 "base" center size=6.4
text 288.0 7 "traversing" center bold size=7
pline 248.0 33.6 272.0 75.6 306.0 53.6 330.0 93.6 red
poly 241.0 27.6 255.0 27.6 255.0 39.6 241.0 39.6 thin fill=cream
dot 248.0 33.6
poly 265.0 69.6 279.0 69.6 279.0 81.6 265.0 81.6 thin fill=cream
dot 272.0 75.6
poly 299.0 47.6 313.0 47.6 313.0 59.6 299.0 59.6 thin fill=cream
dot 306.0 53.6
poly 323.0 87.6 337.0 87.6 337.0 99.6 323.0 99.6 thin fill=cream
dot 330.0 93.6
text 402.0 7 "resection" center bold size=7
poly 391.0 31.6 413.0 31.6 413.0 49.6 391.0 49.6 thin fill=cream
line 362.0 87.6 402.0 40.6 red
poly 358.0 85.2 366.0 85.2 362.0 91.6 thin fill=pink
text 355.0 85 "A" right size=6.8
line 404.0 99.6 402.0 40.6 red
poly 400.0 97.2 408.0 97.2 404.0 103.6 thin fill=pink
text 397.0 97 "B" right size=6.8
line 444.0 83.6 402.0 40.6 red
poly 440.0 81.2 448.0 81.2 444.0 87.6 thin fill=pink
text 437.0 81 "C" right size=6.8
text 417.0 36 "P" left bold size=7
:::

| Method | Work | Use |
|---|---|---|
| **Radiation** | Rays from one station; distances are measured and drawn to scale | Small open areas |
| **Intersection** | Rays from two stations; the crossing point is the object; only the base is measured | Points that cannot be reached |
| **Traversing** | Table goes from station to station | Roads, rivers |
| **Resection** | Finds the position of the table from known points (two-point, three-point problem) | New station |

**Advantages:** no field book, no missing measurements, quick, irregular objects are drawn while they are seen. **Limitations:** not possible in rain and strong wind, heavy equipment, low accuracy, a map with another scale is difficult to make, no numbers for calculations.

| Point | Chain | Compass | Plane table |
|---|---|---|---|
| Measured | Lengths | Lengths and bearings | Rays and lengths |
| Principle | Triangulation | Traversing | Parallelism |
| Plotting | Office | Office | Field |
| Area | Small, open | Larger, with obstacles | Small, open |
| Accuracy | Low to medium | Low | Low |

# 1.4 Measurement of Distance

:::fig Methods of distance measurement
type: draw
size: 460 88
poly 155 62 305 62 305 82 155 82 thin fill=blue
text 230 69.3 "Measurement of distance" center size=7.4
line 75 48 385 48 navy
line 230 62 230 48 navy
poly 13 7 137 7 137 37 13 37 thin fill=cream
text 75 24.9 "Direct" center bold size=7
text 75 13.9 "tape, chain, wheel" center size=6.6
arrow 75 48 75 38 navy
poly 168 7 292 7 292 37 168 37 thin fill=cream
text 230 24.9 "Optical" center bold size=7
text 230 13.9 "tacheometer" center size=6.6
arrow 230 48 230 38 navy
poly 323 7 447 7 447 37 323 37 thin fill=cream
text 385 24.9 "Electronic" center bold size=7
text 385 13.9 "laser meter, EDM, GPS" center size=6.6
arrow 385 48 385 38 navy
:::

## 1.4.1 Types of tapes

| Tape | Material and property | Use |
|---|---|---|
| **Cloth or linen** | Light, changes with moisture | Rough work, offsets |
| **Fibreglass** | Strong, does not conduct electricity, no rust | General work |
| **Metallic** | Cloth with metal wires | Offsets, details |
| **Steel** | Exact, can rust and break; 10, 20, 30, 50 m | Accurate work |
| **Invar** (steel with 36 % nickel) | Expansion about 1/10 of steel; expensive, soft | Base lines |

## 1.4.2 Tape corrections

:::fig Sag and slope of a tape
type: draw
size: 460 87
poly 36.0 23.6 44.0 23.6 44.0 69.6 36.0 69.6 thin fill=grey
poly 196.0 23.6 204.0 23.6 204.0 69.6 196.0 69.6 thin fill=grey
pline 40.0 69.6 45.3 66.8 50.7 64.1 56.0 61.7 61.3 59.4 66.7 57.4 72.0 55.5 77.3 53.9 82.7 52.4 88.0 51.1 93.3 50 98.7 49.2 104.0 48.5 109.3 48 114.7 47.7 120.0 47.6 125.3 47.7 130.7 48 136.0 48.5 141.3 49.2 146.7 50 152.0 51.1 157.3 52.4 162.7 53.9 168.0 55.5 173.3 57.4 178.7 59.4 184.0 61.7 189.3 64.1 194.7 66.8 200.0 69.6 red
line 40.0 69.6 200.0 69.6 dash
arrow 38.0 69.6 14.0 69.6 navy
arrow 202.0 69.6 226.0 69.6 navy
text 24.0 75 "P" center size=7
text 216.0 75 "P" center size=7
text 120.0 74 "true distance" center size=6.8
text 120.0 36 "tape" center size=6.8
line 20.0 23.6 222.0 23.6 thick
text 120.0 7 "sag" center bold size=7
poly 270.0 23.6 430.0 23.6 430.0 69.5 thin fill=cream
line 270.0 26.6 430.0 72.5 red
text 340.0 55 "L" center size=7.4
text 354.0 27 "D = L cos θ" center size=7
text 435.0 43 "h" left size=7.4
text 300.0 26 "θ" center size=7
text 350.0 7 "slope" center bold size=7
:::

:::panel
**Wrong length:** true length = measured length × L′/L (L′ = actual, L = nominal length of the tape)
**Temperature:** C_{t} = α(T_{m} − T_{0})L (+ if T_{m} > T_{0})
**Pull:** C_{p} = (P − P_{0})L/(AE) (+ if P > P_{0})
**Sag:** C_{s} = W^{2}L/(24P^{2}), always − (W = weight of the tape in the span)
**Slope:** C_{h} = L(1 − cos θ) ≈ h^{2}/(2L), always −
:::

For an area, the factor is (L′/L)^{2}.

:::note Example 4 (wrong length of the tape)
A 30 m tape is 5 cm too long. A line was measured as 452.60 m and a field as 2.500 hectares. Find the true values.
Length = 452.60 × 30.05/30 = **453.35 m**.
Area = 2.500 × (30.05/30)^{2} = **2.508 hectares**.
:::

:::note Example 5 (all corrections)
A steel tape (30 m at 20 °C and 100 N) hangs between two pegs of the same height. It reads 30.000 m at 34 °C with a pull of 150 N. Area 3 mm^{2}, weight 6.93 N for 30 m, E = 200 GPa, α = 11.6 × 10^{−6} per °C. Find the true distance.
C_{t} = 11.6 × 10^{−6} × 14 × 30 = +0.0049 m.
C_{p} = (150 − 100) × 30/(3 × 200 000) = +0.0025 m.
C_{s} = 6.93^{2} × 30/(24 × 150^{2}) = −0.0027 m.
True distance = 30 + 0.0049 + 0.0025 − 0.0027 = **30.005 m**.
:::

:::note Example 6 (slope)
50.00 m were measured along a slope of 6°. Find the horizontal distance and the difference in height.
D = 50 cos 6° = **49.726 m**. h = 50 sin 6° = **5.226 m**.
:::

## 1.4.3 Distance measuring wheel

A wheel with a handle and a counter is rolled along the line. Distance = number of turns × circumference. **Advantages:** quick, one person, curved lines (roads, kerbs). **Limits:** accuracy about 0.5 to 1 %, uneven ground gives too much length, slope distance only.

:::fig Measuring wheel and laser distance meter
type: draw
size: 460 111
circle 110.0 41 26.0 thin fill=blue
circle 110.0 41 20.0 thin fill=white
circle 110.0 41 3.0 thin fill=grey
line 90 41 130 41 cons
line 95.9 26.9 124.1 55.1 cons
line 110 21 110 61 cons
line 124.1 26.9 95.9 55.1 cons
line 110 41 190 105 thick
line 190 105 204 105 thick
poly 118 55 140 55 140 67 118 67 thin fill=cream
line 60 15 210 15 thick
arrow 118 7 170 7 red
line 136 63 104 85 thin
dot 136.0 63
text 101 82.4 "counter" right size=6.8
line 178 95 206 87 thin
dot 178.0 95
text 209 84.4 "handle" left size=6.8
poly 312 53 311.5 55 310 56.5 308 57 272 57 270 56.5 268.5 55 268 53 268 39 268.5 37 270 35.5 272 35 308 35 310 35.5 311.5 37 312 39 thin fill=cream
poly 276 40 294 40 294 52 276 52 thin fill=white
circle 303.0 46 3.4 thin fill=pink
pline 312.0 50 408.0 50 red
pline 312.0 43 408.0 43 red
arrow 340 50 362 50 red
arrow 380 43 358 43 red
poly 408 15 418 15 418 85 408 85 thin fill=grey
text 290 64.4 "laser meter" center size=6.8
text 424 78.4 "wall" left size=6.8
text 360 56.4 "light goes and returns" center size=6.8
line 258 15 430 15 thick
:::

## 1.4.4 Laser distance meter

A hand instrument sends a **laser beam** to a wall or a target plate. The light comes back, and the instrument finds the distance from the **time** or from the **phase difference**. Range 0.05 to about 100 m (up to 250 m with target), accuracy ±1 to 3 mm. It also calculates area, volume and heights (Pythagoras).

**Advantages:** one person, very quick, places that cannot be reached. **Limits:** strong sunlight, glass and dark surfaces, short range. The beam must not be pointed at eyes.

:::note Example 7 (time of flight and wheel)
a) A laser pulse needs 0.400 μs to a wall and back. Find the distance. b) A wheel of 318.3 mm diameter makes 245 turns. Find the distance.
a) D = c t/2 = 3 × 10^{8} × 0.400 × 10^{−6}/2 = **60 m**.
b) Circumference = π × 0.3183 = 1.000 m, D = **245 m**.
:::

# 1.5 Electronic Distance Measurement (EDM)

**Principle.** The instrument sends **electromagnetic waves** (infrared, laser or microwaves) to a **reflector (prism)** at the other end. The wave comes back. The instrument compares the phase of the outgoing and the returning wave.

:::fig Principle of electronic distance measurement
type: draw
size: 460 105
poly 40.0 36.6 66.0 36.6 66.0 76.6 40.0 76.6 thin fill=blue
poly 48.0 22.6 58.0 22.6 58.0 36.6 48.0 36.6 thin fill=grey
poly 252.0 36.6 272.0 36.6 272.0 76.6 252.0 76.6 thin fill=grey
pline 66.0 66.6 66.8 67.4 67.5 68.1 68.3 68.9 69.1 69.6 69.9 70.2 70.7 70.9 71.4 71.5 72.2 72 73.0 72.4 73.8 72.8 74.5 73.1 75.3 73.4 76.1 73.5 76.8 73.6 77.6 73.6 78.4 73.5 79.2 73.3 80.0 73.1 80.7 72.7 81.5 72.3 82.3 71.8 83.0 71.3 83.8 70.7 84.6 70 85.4 69.4 86.2 68.6 86.9 67.9 87.7 67.1 88.5 66.4 89.2 65.6 90.0 64.9 90.8 64.1 91.6 63.4 92.3 62.8 93.1 62.2 93.9 61.6 94.7 61.1 95.5 60.6 96.2 60.3 97.0 60 97.8 59.8 98.5 59.6 99.3 59.6 100.1 59.6 100.9 59.8 101.7 60 102.4 60.2 103.2 60.6 104.0 61 104.8 61.5 105.5 62.1 106.3 62.7 107.1 63.3 107.8 64 108.6 64.8 109.4 65.5 110.2 66.3 111.0 67 111.7 67.8 112.5 68.6 113.3 69.3 114.0 70 114.8 70.6 115.6 71.2 116.4 71.8 117.2 72.3 117.9 72.7 118.7 73 119.5 73.3 120.2 73.5 121.0 73.6 121.8 73.6 122.6 73.5 123.3 73.4 124.1 73.2 124.9 72.9 125.7 72.5 126.5 72 127.2 71.5 128.0 70.9 128.8 70.3 129.6 69.7 130.3 68.9 131.1 68.2 131.9 67.5 132.7 66.7 133.4 65.9 134.2 65.2 135.0 64.4 135.8 63.7 136.5 63 137.3 62.4 138.1 61.8 138.8 61.3 139.6 60.8 140.4 60.4 141.2 60.1 141.9 59.9 142.7 59.7 143.5 59.6 144.3 59.6 145.1 59.7 145.8 59.9 146.6 60.1 147.4 60.4 148.2 60.8 148.9 61.3 149.7 61.8 150.5 62.4 151.2 63.1 152.0 63.7 152.8 64.5 153.6 65.2 154.3 66 155.1 66.7 155.9 67.5 156.7 68.2 157.4 69 158.2 69.7 159.0 70.4 159.8 71 160.6 71.5 161.3 72.1 162.1 72.5 162.9 72.9 163.7 73.2 164.4 73.4 165.2 73.5 166.0 73.6 166.8 73.6 167.5 73.5 168.3 73.3 169.1 73 169.8 72.7 170.6 72.2 171.4 71.7 172.2 71.2 172.9 70.6 173.7 69.9 174.5 69.2 175.3 68.5 176.1 67.8 176.8 67 177.6 66.2 178.4 65.5 179.2 64.7 179.9 64 180.7 63.3 181.5 62.7 182.2 62.1 183.0 61.5 183.8 61 184.6 60.6 185.3 60.2 186.1 59.9 186.9 59.7 187.7 59.6 188.4 59.6 189.2 59.7 190.0 59.8 190.8 60 191.6 60.3 192.3 60.7 193.1 61.1 193.9 61.6 194.7 62.2 195.4 62.8 196.2 63.5 197.0 64.2 197.8 64.9 198.5 65.6 199.3 66.4 200.1 67.2 200.8 67.9 201.6 68.7 202.4 69.4 203.2 70.1 203.9 70.7 204.7 71.3 205.5 71.9 206.3 72.3 207.1 72.7 207.8 73.1 208.6 73.3 209.4 73.5 210.2 73.6 210.9 73.6 211.7 73.5 212.5 73.4 213.2 73.1 214.0 72.8 214.8 72.4 215.6 72 216.3 71.4 217.1 70.8 217.9 70.2 218.7 69.5 219.4 68.8 220.2 68.1 221.0 67.3 221.8 66.6 222.6 65.8 223.3 65 224.1 64.3 224.9 63.6 225.7 62.9 226.4 62.3 227.2 61.7 228.0 61.2 228.8 60.7 229.5 60.4 230.3 60.1 231.1 59.8 231.8 59.7 232.6 59.6 233.4 59.6 234.2 59.7 234.9 59.9 235.7 60.2 236.5 60.5 237.3 60.9 238.1 61.4 238.8 61.9 239.6 62.5 240.4 63.2 241.2 63.9 241.9 64.6 242.7 65.3 243.5 66.1 244.2 66.9 245.0 67.6 245.8 68.4 246.6 69.1 247.3 69.8 248.1 70.5 248.9 71.1 249.7 71.6 250.4 72.1 251.2 72.6 252.0 72.9 red
pline 252.0 52.9 251.2 53.2 250.4 53.4 249.7 53.6 248.9 53.6 248.1 53.6 247.3 53.4 246.6 53.2 245.8 52.9 245.0 52.6 244.2 52.2 243.5 51.7 242.7 51.1 241.9 50.5 241.2 49.8 240.4 49.1 239.6 48.4 238.8 47.6 238.1 46.9 237.3 46.1 236.5 45.4 235.7 44.6 234.9 43.9 234.2 43.2 233.4 42.6 232.6 42 231.8 41.4 231.1 40.9 230.3 40.5 229.5 40.2 228.8 39.9 228.0 39.7 227.2 39.6 226.4 39.6 225.7 39.7 224.9 39.8 224.1 40 223.3 40.4 222.6 40.7 221.8 41.2 221.0 41.7 220.2 42.3 219.4 42.9 218.7 43.6 217.9 44.3 217.1 45 216.3 45.8 215.6 46.5 214.8 47.3 214.0 48.1 213.2 48.8 212.5 49.5 211.7 50.2 210.9 50.8 210.2 51.4 209.4 51.9 208.6 52.4 207.8 52.8 207.1 53.1 206.3 53.4 205.5 53.5 204.7 53.6 203.9 53.6 203.2 53.5 202.4 53.3 201.6 53.1 200.8 52.7 200.1 52.3 199.3 51.9 198.5 51.3 197.8 50.7 197.0 50.1 196.2 49.4 195.4 48.7 194.7 48 193.9 47.2 193.1 46.4 192.3 45.7 191.6 44.9 190.8 44.2 190.0 43.5 189.2 42.8 188.4 42.2 187.7 41.6 186.9 41.1 186.1 40.7 185.3 40.3 184.6 40 183.8 39.8 183.0 39.7 182.2 39.6 181.5 39.6 180.7 39.7 179.9 39.9 179.2 40.2 178.4 40.6 177.6 41 176.8 41.5 176.1 42 175.3 42.6 174.5 43.3 173.7 44 172.9 44.7 172.2 45.5 171.4 46.2 170.6 47 169.8 47.7 169.1 48.5 168.3 49.2 167.5 49.9 166.8 50.6 166.0 51.2 165.2 51.7 164.4 52.2 163.7 52.6 162.9 53 162.1 53.3 161.3 53.5 160.6 53.6 159.8 53.6 159.0 53.5 158.2 53.4 157.4 53.2 156.7 52.9 155.9 52.5 155.1 52.1 154.3 51.6 153.6 51 152.8 50.4 152.0 49.7 151.2 49 150.5 48.3 149.7 47.5 148.9 46.8 148.2 46 147.4 45.2 146.6 44.5 145.8 43.8 145.1 43.1 144.3 42.5 143.5 41.9 142.7 41.3 141.9 40.9 141.2 40.5 140.4 40.1 139.6 39.9 138.8 39.7 138.1 39.6 137.3 39.6 136.5 39.7 135.8 39.8 135.0 40.1 134.2 40.4 133.4 40.8 132.7 41.3 131.9 41.8 131.1 42.4 130.3 43 129.6 43.7 128.8 44.4 128.0 45.1 127.2 45.9 126.5 46.7 125.7 47.4 124.9 48.2 124.1 48.9 123.3 49.6 122.6 50.3 121.8 50.9 121.0 51.5 120.2 52 119.5 52.5 118.7 52.9 117.9 53.2 117.2 53.4 116.4 53.5 115.6 53.6 114.8 53.6 114.1 53.5 113.3 53.3 112.5 53 111.7 52.7 110.9 52.3 110.2 51.8 109.4 51.2 108.6 50.6 107.8 50 107.1 49.3 106.3 48.6 105.5 47.8 104.8 47.1 104.0 46.3 103.2 45.5 102.4 44.8 101.7 44.1 100.9 43.4 100.1 42.7 99.3 42.1 98.6 41.5 97.8 41 97.0 40.6 96.2 40.3 95.4 40 94.7 39.8 93.9 39.6 93.1 39.6 92.3 39.6 91.6 39.8 90.8 40 90.0 40.3 89.2 40.6 88.5 41.1 87.7 41.6 86.9 42.1 86.2 42.7 85.4 43.4 84.6 44.1 83.8 44.8 83.1 45.6 82.3 46.3 81.5 47.1 80.7 47.9 79.9 48.6 79.2 49.3 78.4 50 77.6 50.7 76.8 51.3 76.1 51.8 75.3 52.3 74.5 52.7 73.8 53 73.0 53.3 72.2 53.5 71.4 53.6 70.7 53.6 69.9 53.5 69.1 53.4 68.3 53.1 67.6 52.8 66.8 52.4 66.0 52 blue
line 66.0 66.6 252.0 66.6 cons
line 66.0 46.6 252.0 46.6 cons
dim 53.0 16.6 252.0 16.6 ""
text 159.0 7 "D" center bold size=7.6
arrow 110.0 82.6 146.0 82.6 red
text 152.0 80 "outgoing wave" left size=6.8
arrow 146.0 32.6 110.0 32.6 blue
text 152.0 30 "returning wave" left size=6.8
dim 155.0 88.6 199.5 88.6 ""
text 177.2 93 "λ" center size=7.4
text 53.0 84 "EDM" center bold size=7
text 262.0 84 "prism" center bold size=7
arrow 320.0 54.6 430.0 54.6 navy
arrow 320.0 34.6 320.0 86.6 navy
pline 320.0 54.6 321.5 56.3 323.0 57.9 324.5 59.5 326.0 61.1 327.5 62.6 329.0 64 330.5 65.3 332.0 66.5 333.5 67.5 335.0 68.5 336.5 69.2 338.0 69.8 339.5 70.3 341.0 70.5 342.5 70.6 344.0 70.5 345.5 70.3 347.0 69.8 348.5 69.2 350.0 68.5 351.5 67.5 353.0 66.5 354.5 65.3 356.0 64 357.5 62.6 359.0 61.1 360.5 59.5 362.0 57.9 363.5 56.3 365.0 54.6 366.5 52.9 368.0 51.3 369.5 49.7 371.0 48.1 372.5 46.6 374.0 45.2 375.5 43.9 377.0 42.7 378.5 41.7 380.0 40.7 381.5 40 383.0 39.4 384.5 38.9 386.0 38.7 387.5 38.6 389.0 38.7 390.5 38.9 392.0 39.4 393.5 40 395.0 40.7 396.5 41.7 398.0 42.7 399.5 43.9 401.0 45.2 402.5 46.6 404.0 48.1 405.5 49.7 407.0 51.3 408.5 52.9 410.0 54.6 red
pline 320.0 41.7 321.5 40.7 323.0 40 324.5 39.4 326.0 38.9 327.5 38.7 329.0 38.6 330.5 38.7 332.0 38.9 333.5 39.4 335.0 40 336.5 40.7 338.0 41.7 339.5 42.7 341.0 43.9 342.5 45.2 344.0 46.6 345.5 48.1 347.0 49.7 348.5 51.3 350.0 52.9 351.5 54.6 353.0 56.3 354.5 57.9 356.0 59.5 357.5 61.1 359.0 62.6 360.5 64 362.0 65.3 363.5 66.5 365.0 67.5 366.5 68.5 368.0 69.2 369.5 69.8 371.0 70.3 372.5 70.5 374.0 70.6 375.5 70.5 377.0 70.3 378.5 69.8 380.0 69.2 381.5 68.5 383.0 67.5 384.5 66.5 386.0 65.3 387.5 64 389.0 62.6 390.5 61.1 392.0 59.5 393.5 57.9 395.0 56.3 396.5 54.6 398.0 52.9 399.5 51.3 401.0 49.7 402.5 48.1 404.0 46.6 405.5 45.2 407.0 43.9 408.5 42.7 410.0 41.7 blue
dim 342.5 80.6 374.0 80.6 ""
text 358.0 85 "Δλ" center size=7
line 342.5 70.6 342.5 82.6 cons
line 374.0 70.6 374.0 82.6 cons
text 375.0 24 "phase difference φ" center size=6.8
:::

:::panel
Double distance: 2D = nλ + Δλ, so D = (nλ + Δλ)/2
Δλ = (φ/360°)λ, λ = c/f (n = number of full waves)
:::

The number n is found by measuring with several wavelengths.

| Type | Wave | Range | Reflector |
|---|---|---|---|
| **Infrared** (distomat) | 0.9 μm | 2 to 5 km | Prism |
| **Visible light, laser** (geodimeter) | 0.6 μm | up to 25 km | Prism, or none at short range |
| **Microwave** (tellurometer) | 8 to 100 mm | up to 100 km | Second instrument |

**Corrections:** atmosphere (temperature, pressure, moisture), prism constant, slope. Accuracy is given as ±(a + b × 10^{−6}D), for example ±(2 mm + 2 ppm).

**Advantages:** quick, exact, long distances over rivers and valleys. **Limits:** free line of sight, battery, expensive, fog and heat waves.

:::note Example 8 (distance from the phase)
The modulation frequency is 15 MHz. The phase difference is 126° and the number of full waves is 12. Find the distance and its error for an accuracy of ±(2 mm + 2 ppm).
λ = 3 × 10^{8}/(15 × 10^{6}) = 20 m. Δλ = (126/360) × 20 = 7 m.
D = (12 × 20 + 7)/2 = **123.5 m**.
Error = 2 + 2 × 10^{−6} × 123 500 = **±2.2 mm**.
:::

# 1.6 Distance by GPS

**GPS** (Global Positioning System) receivers find their position from the signals of at least **four satellites**. When the coordinates of two points are known, the distance is calculated:

:::panel
D = √[(E_{2} − E_{1})^{2} + (N_{2} − N_{1})^{2}]
:::

**Advantages:** no line of sight between the points, any distance, any time and weather. **Limits:** open sky is necessary; a simple receiver has errors of 3 to 10 m; survey receivers with a base station reach 1 to 2 cm.

:::note Example 9 (distance from coordinates)
A has E = 512 340.20 m, N = 1 435 210.50 m. B has E = 512 640.20 m, N = 1 435 610.50 m. Find the distance and the bearing of AB.
ΔE = 300 m, ΔN = 400 m. D = √(300^{2} + 400^{2}) = **500 m**.
Bearing = tan^{−1}(300/400) = 36.87° = **N 36°52′ E**.
:::

| Method | Accuracy | Range | Best use |
|---|---|---|---|
| Pacing | 1 in 50 to 100 | Short | Rough check |
| Wheel | 1 in 100 to 200 | Some km | Roads, kerbs |
| Tape (steel) | 1 in 1000 to 10 000 | Up to 50 m per length | Buildings, offsets |
| Laser meter | 1 to 3 mm | 100 m | Rooms, buildings |
| EDM, total station | 2 mm + 2 ppm | Some km | Control, setting out |
| GPS (differential) | 1 to 2 cm | Many km | Large areas |

# 1.7 Practice (with answers)

:::panel
1. Which principle says that control points are fixed first? (**from the whole to the part**)
2. Which survey fixes land boundaries? (**cadastral**)
3. Change 200° into QB. (**S 20° W**)
4. The fore bearing is 40°20′. Find the back bearing. (**220°20′**)
5. A 20 m tape is 2 cm too short. A line reads 300 m. Find the true length. (**299.70 m**)
6. Which tape correction is always negative besides slope? (**sag**)
7. Which method of plane tabling needs only one measured line? (**intersection**)
8. λ = 40 m, n = 5, φ = 90°. Find D. (**105 m**)
9. Which tape is used for base lines? (**invar**)
10. How many satellites are necessary for a position? (**four**)
:::

# 1.8 Quick Revision

:::panel
**Principles:** whole to part; two reference points.
**Types:** control, topographical, construction, cadastral, hydrographic, underground.
**Chain:** triangles, lengths only. **Compass:** traverse, bearings, local attraction. **Plane table:** parallelism, plotting in the field.
**WCB** 0 to 360°, **QB** 0 to 90°; BB = FB ± 180°.
**Tape:** wrong length L′/L; temperature, pull (+/−); sag, slope (−).
**EDM:** D = (nλ + Δλ)/2. **GPS:** four satellites, open sky.
:::

# 1.9 Important Exam Questions

:::panel
1. Define surveying. Explain its importance for civil engineers.
2. Explain the principles of surveying. Compare plane and geodetic surveying.
3. Explain the types of surveying with examples.
4. Explain chain surveying with its terms and limitations.
5. Explain WCB and QB. What is local attraction? Correct the bearings of a traverse.
6. Explain plane table surveying: equipment, methods, advantages and limitations.
7. List the types of tapes. Explain the tape corrections and solve a problem.
8. Explain the distance measuring wheel and the laser distance meter.
9. Explain the principle of EDM with a sketch. Compare the types of EDM instruments.
10. How is a distance measured by GPS? What are its advantages and limits?
:::
