---
code: BCV302
subject: Engineering Survey
scheme: VTU 2022 Scheme
module: 3
title: Contouring, Sectioning and Coordinate Survey
syllabus: Contours: definition, terms, characteristics and applications. Contouring using level, theodolite and total station, plotting in CAD. Longitudinal and cross sectioning: definition, importance, sectioning using level, theodolite and total station, plotting in CAD. Coordinate survey using a total station: creation of job files, setting up back sight data, recording of coordinates, data transfer, refinement and plotting in CAD.
---

# 3.1 Contours

A **contour** (contour line) is an imaginary line on the ground that joins points of **equal reduced level**. The shore line of still water in a pond is a natural contour. A map with contours shows the third dimension, the height, on flat paper.

:::fig A hill in section and its contours in plan
type: draw
size: 460 145
poly 50 86 70 92 100 105 124 118 144 131 174 139 206 131 236 118 274 105 320 92 346 86 thin fill=cream
line 46 92 350 92 cons
text 356 89.4 "100 m" left size=6.8
line 70 92 70 38 cons
line 320 92 320 38 cons
line 46 105 350 105 cons
text 356 102.4 "102 m" left size=6.8
line 100 105 100 38 cons
line 274 105 274 38 cons
line 46 118 350 118 cons
text 356 115.4 "104 m" left size=6.8
line 124 118 124 38 cons
line 236 118 236 38 cons
line 46 131 350 131 cons
text 356 128.4 "106 m" left size=6.8
line 144 131 144 38 cons
line 206 131 206 38 cons
poly 320 38 318.9 42 315.7 46 310.5 49.9 303.3 53.5 294.2 56.9 283.4 59.9 271.1 62.6 257.5 64.8 242.8 66.6 227.4 67.9 211.3 68.7 195 69 178.7 68.7 162.6 67.9 147.2 66.6 132.5 64.8 118.9 62.6 106.6 59.9 95.8 56.9 86.7 53.5 79.5 49.9 74.3 46 71.1 42 70 38 71.1 34 74.3 30 79.5 26.1 86.7 22.5 95.8 19.1 106.6 16.1 118.9 13.4 132.5 11.2 147.2 9.4 162.6 8.1 178.7 7.3 195 7 211.3 7.3 227.4 8.1 242.8 9.4 257.5 11.2 271.1 13.4 283.4 16.1 294.2 19.1 303.3 22.5 310.5 26.1 315.7 30 318.9 34 thin fill=blue
text 311 35.4 "100" center size=6
poly 274 38 273.3 41.1 271 44.2 267.4 47.2 262.3 50 256 52.6 248.5 55 240 57 230.5 58.8 220.3 60.2 209.5 61.2 198.4 61.8 187 62 175.6 61.8 164.5 61.2 153.7 60.2 143.5 58.8 134 57 125.5 55 118 52.6 111.7 50 106.6 47.2 103 44.2 100.7 41.1 100 38 100.7 34.9 103 31.8 106.6 28.8 111.7 26 118 23.4 125.5 21 134 19 143.5 17.2 153.7 15.8 164.5 14.8 175.6 14.2 187 14 198.4 14.2 209.5 14.8 220.3 15.8 230.5 17.2 240 19 248.5 21 256 23.4 262.3 26 267.4 28.8 271 31.8 273.3 34.9 thin fill=green
text 265 35.4 "102" center size=6
poly 236 38 235.5 40.2 234.1 42.4 231.7 44.5 228.5 46.5 224.4 48.3 219.6 50 214.1 51.5 208 52.7 201.4 53.7 194.5 54.4 187.3 54.9 180 55 172.7 54.9 165.5 54.4 158.6 53.7 152 52.7 145.9 51.5 140.4 50 135.6 48.3 131.5 46.5 128.3 44.5 125.9 42.4 124.5 40.2 124 38 124.5 35.8 125.9 33.6 128.3 31.5 131.5 29.5 135.6 27.7 140.4 26 145.9 24.5 152 23.3 158.6 22.3 165.5 21.6 172.7 21.1 180 21 187.3 21.1 194.5 21.6 201.4 22.3 208 23.3 214.1 24.5 219.6 26 224.4 27.7 228.5 29.5 231.7 31.5 234.1 33.6 235.5 35.8 thin fill=cream
text 227 35.4 "104" center size=6
poly 206 38 205.7 39.3 204.9 40.6 203.6 41.8 201.8 43 199.6 44.1 196.9 45.1 193.9 45.9 190.5 46.7 186.9 47.2 183 47.7 179 47.9 175 48 171 47.9 167 47.7 163.1 47.2 159.5 46.7 156.1 45.9 153.1 45.1 150.4 44.1 148.2 43 146.4 41.8 145.1 40.6 144.3 39.3 144 38 144.3 36.7 145.1 35.4 146.4 34.2 148.2 33 150.4 31.9 153.1 30.9 156.1 30.1 159.5 29.3 163.1 28.8 167 28.3 171 28.1 175 28 179 28.1 183 28.3 186.9 28.8 190.5 29.3 193.9 30.1 196.9 30.9 199.6 31.9 201.8 33 203.6 34.2 204.9 35.4 205.7 36.7 thin fill=pink
text 197 35.4 "106" center size=6
text 34 117.4 "section" right bold size=7
text 34 35.4 "plan" right bold size=7
line 82 45 40 64 thin
dot 82.0 45
text 37 61.4 "close: steep" right size=6.8
line 300 50 366 60 thin
dot 300.0 50
text 369 57.4 "wide: flat" left size=6.8
:::

## 3.1.1 Terms used

| Term | Meaning |
|---|---|
| **Contour interval (CI)** | Vertical distance between two consecutive contours; constant for one map |
| **Horizontal equivalent (HE)** | Horizontal distance between two consecutive contours; small on steep ground |
| **Index contour** | Every fifth contour, drawn thicker with its RL |
| **Contour gradient (grade contour)** | Line on the ground with a constant slope, used for roads and canals |
| **Ridge line (watershed)** | Line of highest points; water flows away on both sides |
| **Valley line (thalweg)** | Line of lowest points; water collects there |
| **Spot level** | RL of a single point |
| **Saddle** | Low point between two hills |

:::panel
Slope of the ground = contour interval ÷ horizontal equivalent
:::

**Choice of the contour interval**

| Factor | Small interval | Large interval |
|---|---|---|
| Ground | Flat | Hilly |
| Scale of the map | Large scale | Small scale |
| Purpose | Building site, volume | Preliminary route |
| Time and money | Much available | Little available |

Usual values: building sites 0.2 to 0.5 m, reservoirs and town planning 0.5 to 2 m, location surveys 2 to 3 m, hilly country 5 m and more.

:::note Example 1 (slope from a contour map)
On a map of scale 1 : 2000, the 105 m and the 110 m contour are 4 cm apart. The contour interval is 1 m. Find the slope between them and the average horizontal equivalent.
Ground distance = 4 cm × 2000 = 80 m. Height = 5 m.
Slope = 5/80 = **1 in 16**. HE = 80/5 = **16 m**.
:::

## 3.1.2 Characteristics of contours

1. All points of one contour have the **same RL**.
2. **Close** contours mean **steep** ground; wide spacing means flat ground.
3. **Equal spacing** means a uniform slope; **straight, parallel and equal** lines mean a plane surface.
4. The direction of the **steepest slope** is at right angles to the contour.
5. **Closed contours** with higher values inside show a **hill**; with lower values inside a **pond or depression**.
6. Every contour closes on itself, on the map or outside it. It cannot end in the middle of a map.
7. Contours **do not cross** each other, except at an **overhanging cliff** or cave.
8. Contours of different levels **join** in one line only at a **vertical cliff**.
9. Contours cross a **ridge line at right angles**; the U-shape points to the **lower** ground.
10. Contours cross a **valley line at right angles**; the V-shape points to the **higher** ground.
11. The same contour appears on both sides of a ridge or valley.

:::fig Contours of typical ground forms
type: draw
size: 460 105
poly 101.4 57.6 101 61.6 100 65.5 98.2 69.3 95.9 72.9 92.8 76.2 89.3 79.2 85.2 81.9 80.7 84.1 75.8 85.9 70.7 87.2 65.4 87.9 60 88.2 54.6 87.9 49.3 87.2 44.2 85.9 39.3 84.1 34.8 81.9 30.7 79.2 27.2 76.2 24.1 72.9 21.8 69.3 20 65.5 19 61.6 18.6 57.6 19 53.6 20 49.7 21.8 45.9 24.1 42.3 27.2 39 30.7 36 34.8 33.3 39.3 31.1 44.2 29.3 49.3 28 54.6 27.3 60 27 65.4 27.3 70.7 28 75.8 29.3 80.7 31.1 85.2 33.3 89.3 36 92.8 39 95.9 42.3 98.2 45.9 100 49.7 101 53.6 thin fill=cream
poly 89.9 57.6 89.6 60.5 88.9 63.3 87.6 66.1 85.9 68.6 83.7 71.1 81.1 73.2 78.2 75.1 75 76.7 71.4 78 67.7 78.9 63.9 79.5 60 79.7 56.1 79.5 52.3 78.9 48.6 78 45.1 76.7 41.8 75.1 38.9 73.2 36.3 71.1 34.1 68.6 32.4 66.1 31.1 63.3 30.4 60.5 30.1 57.6 30.4 54.7 31.1 51.9 32.4 49.1 34.1 46.6 36.3 44.1 38.9 42 41.8 40.1 45 38.5 48.6 37.2 52.3 36.3 56.1 35.7 60 35.5 63.9 35.7 67.7 36.3 71.4 37.2 75 38.5 78.2 40.1 81.1 42 83.7 44.1 85.9 46.5 87.6 49.1 88.9 51.9 89.6 54.7 thin fill=green
poly 77.2 57.6 77.1 59.3 76.7 60.9 75.9 62.5 74.9 64 73.7 65.4 72.2 66.6 70.5 67.7 68.6 68.6 66.6 69.4 64.5 69.9 62.3 70.2 60 70.4 57.7 70.2 55.5 69.9 53.4 69.4 51.4 68.6 49.5 67.7 47.8 66.6 46.3 65.4 45.1 64 44.1 62.5 43.3 60.9 42.9 59.3 42.8 57.6 42.9 55.9 43.3 54.3 44.1 52.7 45.1 51.2 46.3 49.8 47.8 48.6 49.5 47.5 51.4 46.6 53.4 45.8 55.5 45.3 57.7 45 60 44.8 62.3 45 64.5 45.3 66.6 45.8 68.6 46.6 70.5 47.5 72.2 48.6 73.7 49.8 74.9 51.2 75.9 52.7 76.7 54.3 77.1 55.9 thin fill=pink
text 94.4 55 "20" center size=5.8
text 82.9 55 "25" center size=5.8
text 70.2 55 "30" center size=5.8
text 60 7 "hill" center bold size=7
poly 211.4 57.6 211 61.6 210 65.5 208.2 69.3 205.9 72.9 202.8 76.2 199.3 79.2 195.2 81.9 190.7 84.1 185.8 85.9 180.7 87.2 175.4 87.9 170 88.2 164.6 87.9 159.3 87.2 154.2 85.9 149.3 84.1 144.8 81.9 140.7 79.2 137.2 76.2 134.1 72.9 131.8 69.3 130 65.5 129 61.6 128.6 57.6 129 53.6 130 49.7 131.8 45.9 134.1 42.3 137.2 39 140.7 36 144.8 33.3 149.3 31.1 154.2 29.3 159.3 28 164.6 27.3 170 27 175.4 27.3 180.7 28 185.8 29.3 190.7 31.1 195.2 33.3 199.3 36 202.8 39 205.9 42.3 208.2 45.9 210 49.7 211 53.6 thin fill=cream
poly 199.9 57.6 199.6 60.5 198.9 63.3 197.6 66.1 195.9 68.6 193.7 71.1 191.1 73.2 188.2 75.1 184.9 76.7 181.4 78 177.7 78.9 173.9 79.5 170 79.7 166.1 79.5 162.3 78.9 158.6 78 155.1 76.7 151.8 75.1 148.9 73.2 146.3 71.1 144.1 68.6 142.4 66.1 141.1 63.3 140.4 60.5 140.1 57.6 140.4 54.7 141.1 51.9 142.4 49.1 144.1 46.6 146.3 44.1 148.9 42 151.8 40.1 155 38.5 158.6 37.2 162.3 36.3 166.1 35.7 170 35.5 173.9 35.7 177.7 36.3 181.4 37.2 184.9 38.5 188.2 40.1 191.1 42 193.7 44.1 195.9 46.5 197.6 49.1 198.9 51.9 199.6 54.7 thin fill=green
poly 187.2 57.6 187.1 59.3 186.7 60.9 185.9 62.5 184.9 64 183.7 65.4 182.2 66.6 180.5 67.7 178.6 68.6 176.6 69.4 174.5 69.9 172.3 70.2 170 70.4 167.7 70.2 165.5 69.9 163.4 69.4 161.4 68.6 159.5 67.7 157.8 66.6 156.3 65.4 155.1 64 154.1 62.5 153.3 60.9 152.9 59.3 152.8 57.6 152.9 55.9 153.3 54.3 154.1 52.7 155.1 51.2 156.3 49.8 157.8 48.6 159.5 47.5 161.4 46.6 163.4 45.8 165.5 45.3 167.7 45 170 44.8 172.3 45 174.5 45.3 176.6 45.8 178.6 46.6 180.5 47.5 182.2 48.6 183.7 49.8 184.9 51.2 185.9 52.7 186.7 54.3 187.1 55.9 thin fill=blue
text 204.4 55 "30" center size=5.8
text 192.9 55 "25" center size=5.8
text 180.2 55 "20" center size=5.8
text 170 7 "pond" center bold size=7
pline 240.0 25.6 240.0 89.6 navy
text 240 93 "20" center size=5.8
pline 260.0 25.6 260.0 89.6 navy
text 260 93 "25" center size=5.8
pline 280.0 25.6 280.0 89.6 navy
text 280 93 "30" center size=5.8
pline 300.0 25.6 300.0 89.6 navy
text 300 93 "35" center size=5.8
pline 320.0 25.6 320.0 89.6 navy
text 320 93 "40" center size=5.8
text 280 7 "uniform slope" center bold size=7
pline 354.0 25.6 371.1 37.6 391.0 47.6 392.0 57.6 393.0 67.6 373.3 77.6 358.0 89.6 navy
pline 372.0 25.6 381.0 37.6 391.0 47.6 392.0 57.6 393.0 67.6 382.1 77.6 374.0 89.6 navy
pline 388.0 25.6 389.8 37.6 391.0 47.6 392.0 57.6 393.0 67.6 389.8 77.6 388.0 89.6 navy
pline 406.0 25.6 399.7 37.6 391.0 47.6 392.0 57.6 393.0 67.6 399.7 77.6 406.0 89.6 navy
pline 424.0 25.6 409.6 37.6 391.0 47.6 392.0 57.6 393.0 67.6 409.6 77.6 424.0 89.6 navy
line 391 45.6 393 69.6 red
text 392 7 "vertical cliff" center bold size=7
:::

:::fig Contours across a ridge line and a valley line
type: draw
size: 460 122
pline 50.0 29.6 53.5 29.6 57.0 29.6 60.5 29.6 64.0 29.7 67.5 29.8 71.0 29.9 74.5 30.1 78.0 30.4 81.5 31 85.0 31.7 88.5 32.7 92.0 33.9 95.5 35.5 99.0 37.3 102.5 39.2 106.0 41.1 109.5 42.9 113.0 44.3 116.5 45.3 120.0 45.6 123.5 45.3 127.0 44.3 130.5 42.9 134.0 41.1 137.5 39.2 141.0 37.3 144.5 35.5 148.0 33.9 151.5 32.7 155.0 31.7 158.5 31 162.0 30.4 165.5 30.1 169.0 29.9 172.5 29.8 176.0 29.7 179.5 29.6 183.0 29.6 186.5 29.6 190.0 29.6 navy
text 46 27 "115" right size=6.4
pline 50.0 46.6 53.5 46.6 57.0 46.6 60.5 46.6 64.0 46.7 67.5 46.8 71.0 46.9 74.5 47.1 78.0 47.4 81.5 48 85.0 48.7 88.5 49.7 92.0 50.9 95.5 52.5 99.0 54.3 102.5 56.2 106.0 58.1 109.5 59.9 113.0 61.3 116.5 62.3 120.0 62.6 123.5 62.3 127.0 61.3 130.5 59.9 134.0 58.1 137.5 56.2 141.0 54.3 144.5 52.5 148.0 50.9 151.5 49.7 155.0 48.7 158.5 48 162.0 47.4 165.5 47.1 169.0 46.9 172.5 46.8 176.0 46.7 179.5 46.6 183.0 46.6 186.5 46.6 190.0 46.6 navy
text 46 44 "110" right size=6.4
pline 50.0 63.6 53.5 63.6 57.0 63.6 60.5 63.6 64.0 63.7 67.5 63.8 71.0 63.9 74.5 64.1 78.0 64.4 81.5 65 85.0 65.7 88.5 66.7 92.0 67.9 95.5 69.5 99.0 71.3 102.5 73.2 106.0 75.1 109.5 76.9 113.0 78.3 116.5 79.3 120.0 79.6 123.5 79.3 127.0 78.3 130.5 76.9 134.0 75.1 137.5 73.2 141.0 71.3 144.5 69.5 148.0 67.9 151.5 66.7 155.0 65.7 158.5 65 162.0 64.4 165.5 64.1 169.0 63.9 172.5 63.8 176.0 63.7 179.5 63.6 183.0 63.6 186.5 63.6 190.0 63.6 navy
text 46 61 "105" right size=6.4
pline 50.0 80.6 53.5 80.6 57.0 80.6 60.5 80.6 64.0 80.7 67.5 80.8 71.0 80.9 74.5 81.1 78.0 81.4 81.5 82 85.0 82.7 88.5 83.7 92.0 84.9 95.5 86.5 99.0 88.3 102.5 90.2 106.0 92.1 109.5 93.9 113.0 95.3 116.5 96.3 120.0 96.6 123.5 96.3 127.0 95.3 130.5 93.9 134.0 92.1 137.5 90.2 141.0 88.3 144.5 86.5 148.0 84.9 151.5 83.7 155.0 82.7 158.5 82 162.0 81.4 165.5 81.1 169.0 80.9 172.5 80.8 176.0 80.7 179.5 80.6 183.0 80.6 186.5 80.6 190.0 80.6 navy
text 46 78 "100" right size=6.4
line 120 23.6 120 105.6 red
text 120 7 "ridge line" center bold size=7
pline 270.0 29.6 273.5 29.6 277.0 29.6 280.5 29.6 284.0 29.7 287.5 29.8 291.0 29.9 294.5 30.1 298.0 30.4 301.5 31 305.0 31.7 308.5 32.7 312.0 33.9 315.5 35.5 319.0 37.3 322.5 39.2 326.0 41.1 329.5 42.9 333.0 44.3 336.5 45.3 340.0 45.6 343.5 45.3 347.0 44.3 350.5 42.9 354.0 41.1 357.5 39.2 361.0 37.3 364.5 35.5 368.0 33.9 371.5 32.7 375.0 31.7 378.5 31 382.0 30.4 385.5 30.1 389.0 29.9 392.5 29.8 396.0 29.7 399.5 29.6 403.0 29.6 406.5 29.6 410.0 29.6 navy
text 266 27 "100" right size=6.4
pline 270.0 46.6 273.5 46.6 277.0 46.6 280.5 46.6 284.0 46.7 287.5 46.8 291.0 46.9 294.5 47.1 298.0 47.4 301.5 48 305.0 48.7 308.5 49.7 312.0 50.9 315.5 52.5 319.0 54.3 322.5 56.2 326.0 58.1 329.5 59.9 333.0 61.3 336.5 62.3 340.0 62.6 343.5 62.3 347.0 61.3 350.5 59.9 354.0 58.1 357.5 56.2 361.0 54.3 364.5 52.5 368.0 50.9 371.5 49.7 375.0 48.7 378.5 48 382.0 47.4 385.5 47.1 389.0 46.9 392.5 46.8 396.0 46.7 399.5 46.6 403.0 46.6 406.5 46.6 410.0 46.6 navy
text 266 44 "105" right size=6.4
pline 270.0 63.6 273.5 63.6 277.0 63.6 280.5 63.6 284.0 63.7 287.5 63.8 291.0 63.9 294.5 64.1 298.0 64.4 301.5 65 305.0 65.7 308.5 66.7 312.0 67.9 315.5 69.5 319.0 71.3 322.5 73.2 326.0 75.1 329.5 76.9 333.0 78.3 336.5 79.3 340.0 79.6 343.5 79.3 347.0 78.3 350.5 76.9 354.0 75.1 357.5 73.2 361.0 71.3 364.5 69.5 368.0 67.9 371.5 66.7 375.0 65.7 378.5 65 382.0 64.4 385.5 64.1 389.0 63.9 392.5 63.8 396.0 63.7 399.5 63.6 403.0 63.6 406.5 63.6 410.0 63.6 navy
text 266 61 "110" right size=6.4
pline 270.0 80.6 273.5 80.6 277.0 80.6 280.5 80.6 284.0 80.7 287.5 80.8 291.0 80.9 294.5 81.1 298.0 81.4 301.5 82 305.0 82.7 308.5 83.7 312.0 84.9 315.5 86.5 319.0 88.3 322.5 90.2 326.0 92.1 329.5 93.9 333.0 95.3 336.5 96.3 340.0 96.6 343.5 96.3 347.0 95.3 350.5 93.9 354.0 92.1 357.5 90.2 361.0 88.3 364.5 86.5 368.0 84.9 371.5 83.7 375.0 82.7 378.5 82 382.0 81.4 385.5 81.1 389.0 80.9 392.5 80.8 396.0 80.7 399.5 80.6 403.0 80.6 406.5 80.6 410.0 80.6 navy
text 266 78 "115" right size=6.4
line 340 23.6 340 105.6 red
text 340 7 "valley line" center bold size=7
text 120 110 "to the lower ground" center size=6.6
text 340 110 "to the higher ground" center size=6.6
:::

## 3.1.3 Applications of contour maps

- **Nature of the ground:** hill, valley, steep or flat
- **Sections** along any line without new field work
- **Intervisibility** between two points
- **Route location:** a road, railway or canal with a given gradient
- **Catchment area** of a river or dam
- **Capacity of a reservoir**
- **Earthwork** of cut and fill
- **Best site** for buildings, bridges, dams, drainage and sewers

:::note Example 2 (contour gradient)
A road must climb with 1 in 25. The contour interval is 2 m and the scale is 1 : 1000. What radius must the dividers have to mark the route from contour to contour?
Length for one interval = 2 × 25 = 50 m. On the map 50 m/1000 = **5 cm**.
Start on the first contour and cut the next contour with this radius, again and again. The line through the points is the route.
:::

:::note Example 3 (reservoir capacity)
The areas enclosed by the contours above a dam are: 500 m: 2000 m^{2}, 502 m: 6000 m^{2}, 504 m: 12 000 m^{2}, 506 m: 20 000 m^{2}, 508 m: 30 000 m^{2}. Find the capacity up to 508 m by the trapezoidal formula and by the prismoidal formula.
Trapezoidal: V = 2[(2000 + 30 000)/2 + 6000 + 12 000 + 20 000] = **108 000 m^{3}**.
Prismoidal: V = (2/3)[2000 + 30 000 + 4(6000 + 20 000) + 2 × 12 000] = (2/3) × 160 000 = **106 667 m^{3}**.
:::

# 3.2 Methods of Contouring

| Point | Direct method | Indirect method |
|---|---|---|
| Principle | Points **on the contour** are found on the ground and surveyed | **Spot levels** are taken at chosen points; contours are drawn by interpolation |
| Accuracy | High | Medium |
| Speed, cost | Slow, expensive | Quick, cheap |
| Use | Small areas, small interval | Large areas, hilly ground |
| Calculation | In the field | In the office |
| Check | Points cannot be checked later | Calculation can be checked |

:::fig Methods of contouring
type: draw
size: 460 121
poly 165.0 95 295.0 95 295.0 115 165.0 115 thin fill=blue
text 230.0 102.3 "Contouring" center size=7.4
line 110.0 81 320.0 81 navy
line 230.0 95 230.0 81 navy
poly 50.0 47 170.0 47 170.0 71 50.0 71 thin fill=cream
text 110.0 56.5 "Direct method" center size=7
poly 260.0 47 380.0 47 380.0 71 260.0 71 thin fill=cream
text 320.0 56.5 "Indirect methods" center size=7
arrow 110.0 81 110.0 71 navy
arrow 320.0 81 320.0 71 navy
line 218.0 35 422.0 35 navy
line 320.0 47 320.0 35 navy
poly 178.0 7 258.0 7 258.0 23 178.0 23 thin fill=green
text 218.0 12.6 "squares" center size=6.8
arrow 218.0 35 218.0 23 navy
poly 280.0 7 360.0 7 360.0 23 280.0 23 thin fill=green
text 320.0 12.6 "cross sections" center size=6.8
arrow 320.0 35 320.0 23 navy
poly 382.0 7 462.0 7 462.0 23 382.0 23 thin fill=green
text 422.0 12.6 "tacheometry" center size=6.8
arrow 422.0 35 422.0 23 navy
text 110.0 34.4 "staff man is guided" center size=6.6
text 110.0 24.4 "to the contour" center size=6.6
:::

## 3.2.1 Contouring using a level

**Direct method (tracing out).** The level is set up and HI is found from a bench mark. For a contour of RL R the staff must read:

:::panel
Staff reading = HI − RL of the contour
:::

The staff man moves up and down until this reading is seen. The point is marked with a peg. Several points give one contour. Their positions are then measured (compass, plane table, total station).

:::note Example 4 (direct contouring)
The back sight on a bench mark of RL 101.250 is 1.650. Find the staff readings for the contours 101 m, 102 m and 100 m. The staff is 4 m long. Which is the lowest full-metre contour from this position?
HI = 101.250 + 1.650 = 102.900 m.
101 m: **1.900**. 102 m: **0.900**. 100 m: **2.900**.
Lowest: 102.900 − 4.000 = 98.900, so the lowest one is **99 m** (reading 3.900).
:::

**Indirect methods**

- **Method of squares (grid):** the area is divided into squares of 5 to 25 m. The RL of each corner is found with the level. Good for small and gentle areas.
- **Method of cross sections:** levels are taken on lines at right angles to a centre line. Good for roads, railways and canals.
- **Tacheometric (radial) method:** radial lines from one station; distance and height by theodolite. Good for hilly areas.

## 3.2.2 Interpolation of contours

The slope between two points is taken as **uniform**. Methods: **estimation** by eye, **arithmetical calculation** (exact), **graphical method** (tracing paper with parallel lines).

:::panel
Distance of the contour from A = (RL of contour − RL of A)/(RL of B − RL of A) × AB
:::

:::note Example 5 (interpolation)
A and B are 20 m apart. RL of A = 98.40, RL of B = 100.90. Find the positions of the 99 m and the 100 m contour.
Difference = 2.50 m in 20 m, so 1 m of height needs 8 m.
99 m: 0.60 × 8 = **4.80 m** from A. 100 m: 1.60 × 8 = **12.80 m** from A.
:::

:::fig Method of squares with interpolated contours
type: draw
size: 460 128
line 90.0 113.6 276.0 113.6 thin
line 90.0 81.6 276.0 81.6 thin
line 90.0 49.6 276.0 49.6 thin
line 90.0 17.6 276.0 17.6 thin
line 90.0 113.6 90.0 17.6 thin
line 152.0 113.6 152.0 17.6 thin
line 214.0 113.6 214.0 17.6 thin
line 276.0 113.6 276.0 17.6 thin
dot 90.0 113.6
text 93.0 116 "98.4" left size=6
dot 152.0 113.6
text 155.0 116 "99.2" left size=6
dot 214.0 113.6
text 217.0 116 "100.1" left size=6
dot 276.0 113.6
text 279.0 116 "100.8" left size=6
dot 90.0 81.6
text 87.0 84 "98.9" right size=6
dot 152.0 81.6
text 149.0 84 "99.8" right size=6
dot 214.0 81.6
text 211.0 84 "100.9" right size=6
dot 276.0 81.6
text 279.0 84 "101.6" left size=6
dot 90.0 49.6
text 93.0 52 "99.5" left size=6
dot 152.0 49.6
text 155.0 52 "100.6" left size=6
dot 214.0 49.6
text 217.0 52 "101.7" left size=6
dot 276.0 49.6
text 279.0 52 "102.3" left size=6
dot 90.0 17.6
text 87.0 20 "99.9" right size=6
dot 152.0 17.6
text 155.0 20 "101.1" left size=6
dot 214.0 17.6
text 217.0 20 "102.2" left size=6
dot 276.0 17.6
text 279.0 20 "102.8" left size=6
line 136.5 113.6 96.9 81.6 red
line 96.9 81.6 90.0 76.3 red
line 207.1 113.6 163.3 81.6 red
line 152.0 73.6 118.2 49.6 red
line 163.3 81.6 152.0 73.6 red
line 118.2 49.6 95.2 17.6 red
line 276.0 105.6 222.9 81.6 red
line 214.0 77.6 174.5 49.6 red
line 222.9 81.6 214.0 77.6 red
line 152.0 24 146.8 17.6 red
line 174.5 49.6 152.0 24 red
line 276.0 63.3 245.0 49.6 red
line 214.0 30.4 202.7 17.6 red
line 245.0 49.6 214.0 30.4 red
line 320.0 97.6 346.0 97.6 red
text 352.0 95 "contour, interval 1 m" left size=6.8
dot 333.0 79.6
text 352.0 77 "corner with spot level" left size=6.8
text 95.2 7 "100" center bold size=6.6
text 146.8 7 "101" center bold size=6.6
text 202.7 7 "102" center bold size=6.6
:::

## 3.2.3 Contouring using a theodolite

The theodolite has two extra **stadia hairs**. The staff is read with all three hairs. The **staff intercept** s = upper − lower reading.

:::panel
Horizontal sight: D = Ks + C (K = 100, C = 0 for modern instruments)
Inclined sight, vertical staff: D = Ks cos^{2}θ + C cos θ
V = Ks (sin 2θ)/2 + C sin θ
RL of the staff station = RL of the axis ± V − h (h = middle hair)
:::

**Procedure:** 1. set up at a control point and find the RL of the axis; 2. fix radial lines at equal angles (for example every 20°) with the horizontal circle; 3. on each line hold the staff at changes of slope and read the three hairs and the vertical angle; 4. calculate distance and RL; 5. plot the points and interpolate.

:::note Example 6 (tacheometry)
K = 100, C = 0, vertical angle +5°30′. Hair readings 1.150, 1.735, 2.320. RL of the axis = 201.400. Find the distance and the RL of the point.
s = 2.320 − 1.150 = 1.170 m. D = 117.0 cos^{2} 5°30′ = **115.93 m**.
V = 117.0 × sin 11°/2 = 11.162 m. RL = 201.400 + 11.162 − 1.735 = **210.827 m**.
:::

## 3.2.4 Contouring using a total station

1. Set up over a control point, level it, create a job.
2. Enter the coordinates and the RL of the station, hi and ht.
3. Sight the back sight (orientation).
4. Walk with the prism over the area. Take points on ridge lines, valley lines, changes of slope and edges, or in a grid of 5 to 20 m.
5. Each point is stored as **P, N, E, Z, code**.
6. Transfer the data to the computer.
7. The software forms a **surface** (triangulated irregular network, TIN) and draws the contours.

**Advantages:** no separate level book, quick, exact, plan and height at the same time, automatic drawing.

## 3.2.5 Plotting contours in CAD

:::fig Digital surface of triangles and the contours from it
type: draw
size: 460 125.6
poly 70.0 41.6 122.0 29.6 86.0 83.6 thin fill=cream
poly 122.0 29.6 134.0 71.6 86.0 83.6 thin fill=cream
poly 122.0 29.6 180.0 45.6 134.0 71.6 thin fill=cream
poly 180.0 45.6 190.0 93.6 134.0 71.6 thin fill=cream
poly 86.0 83.6 134.0 71.6 106.0 117.6 thin fill=cream
poly 134.0 71.6 154.0 119.6 106.0 117.6 thin fill=cream
poly 134.0 71.6 190.0 93.6 154.0 119.6 thin fill=cream
dot 70.0 41.6
dot 122.0 29.6
dot 180.0 45.6
dot 86.0 83.6
dot 134.0 71.6
dot 190.0 93.6
dot 106.0 117.6
dot 154.0 119.6
text 130.0 7 "points and triangles" center bold size=7
arrow 214.0 73.6 252.0 73.6 red
poly 276.0 41.6 328.0 29.6 386.0 45.6 396.0 93.6 360.0 119.6 312.0 117.6 292.0 83.6 thin fill=green
line 328.0 29.6 286.0 67.9 red
line 332.3 44.6 300.7 81.4 red
line 369.4 41 332.3 44.6 red
line 300.7 81.4 300.0 97.2 red
line 336.6 59.6 322.5 76 red
line 366.3 56.7 336.6 59.6 red
line 393.5 81.6 366.3 56.7 red
line 322.5 76 321.3 102.3 red
line 322.7 118 321.3 102.3 red
line 346.7 87.6 349.3 119.2 red
line 372.0 110.9 346.7 87.6 red
text 336.0 7 "contours" center bold size=7
:::

1. **Import** the points (CSV file) into the program (for example Civil 3D or another survey package) with the right units and coordinate system.
2. **Create a surface** from the points: triangles are formed.
3. Add **break lines** for ridges, valleys, walls and road edges; add the **boundary**.
4. **Check** the triangles; delete wrong points and long, thin triangles at the edge.
5. Choose the **contour interval**, for example minor 0.5 m, major 2.5 m; **smooth** the lines a little.
6. Put **labels** on the index contours, add grid, north arrow, scale, legend, title block.
7. **Plot** or export (DWG, PDF).

# 3.3 Longitudinal and Cross Sectioning

A **section** is the cut of the ground with a vertical plane.

**Longitudinal section (L-section, profile):** levels along the **centre line** of a road, canal, railway or pipeline. **Cross section (C-section):** levels on lines at **right angles** to the centre line, on both sides.

:::fig Plan of a centre line with cross sections
type: draw
size: 460 158
line 50.0 42.6 350.8 117.6 red
line 76.7 18.3 62.1 76.5 navy
dot 76.7 18.3
dot 73.0 32.9
dot 69.4 47.4
dot 65.8 62
dot 62.1 76.5
text 78.8 7 "0" center size=6.6
line 129.1 31.4 114.5 89.6 navy
dot 129.1 31.4
dot 125.4 45.9
dot 121.8 60.5
dot 118.2 75.1
dot 114.5 89.6
text 131.2 20.1 "20" center size=6.6
line 181.5 44.5 166.9 102.7 navy
dot 181.5 44.5
dot 177.8 59
dot 174.2 73.6
dot 170.6 88.1
dot 166.9 102.7
text 183.6 33.1 "40" center size=6.6
line 233.9 57.5 219.3 115.7 navy
dot 233.9 57.5
dot 230.2 72.1
dot 226.6 86.6
dot 223.0 101.2
dot 219.3 115.7
text 236.0 46.2 "60" center size=6.6
line 286.2 70.6 271.7 128.8 navy
dot 286.2 70.6
dot 282.6 85.1
dot 279.0 99.7
dot 275.4 114.2
dot 271.7 128.8
text 288.4 59.3 "80" center size=6.6
line 338.6 83.6 324.1 141.9 navy
dot 338.6 83.6
dot 335.0 98.2
dot 331.4 112.8
dot 327.8 127.3
dot 324.1 141.9
text 340.8 72.3 "100" center size=6.6
line 343.0 115.7 384.0 132.6 thin
dot 343.0 115.7
text 387.0 130 "centre line (L-section)" left size=6.8
line 273.2 123 300.0 148.6 thin
dot 273.2 123
text 303.0 146 "cross section" left size=6.8
text 66.0 8 "chainage in m" right size=6.8
text 143.6 81.9 "left" center size=6.6
text 155.3 43.6 "right" center size=6.6
:::

| Point | Longitudinal section | Cross section |
|---|---|---|
| Direction | Along the centre line | At right angles to it |
| Length | Whole project | Usually 10 to 50 m on each side |
| Spacing | Points every 10 to 30 m and at changes of slope | Section every 20 to 100 m |
| Shows | Gradient, depth of cut and fill on the centre line | Side slopes, width, area |
| Use | Formation level, gradients | Volume of earthwork |

**Importance**

- The gradient and the **formation level** are chosen so that cut and fill balance
- Depths of cutting and heights of embankment are known at each point
- **Earthwork and cost** are calculated
- Size and position of culverts and drains are decided
- Land width is fixed

## 3.3.1 Sectioning using a level

**Longitudinal section**

1. Mark the centre line with pegs at equal distances (**chainage** 0, 20, 40, …).
2. Set up the level on one side, take a BS on a bench mark.
3. Take IS on the pegs and at every change of slope; write chainage and reading.
4. Before moving take an FS on a firm change point.
5. Take check readings on bench marks along the line.
6. Calculate the RLs; use the check ΣBS − ΣFS.

**Cross section.** Set out a line at right angles with a cross staff or optical square. Take levels at 5, 10, 15 m left and right of the centre and at breaks. Book them as **L** and **R**.

:::note Example 7 (formation level, cut and fill)
RLs of a centre line are given. The formation level is 100.200 at chainage 0 and rises with 1 in 100. Find the depth of cut and the height of fill.
| Chainage (m) | Ground RL | Formation RL | Cut (m) | Fill (m) |
|---|---|---|---|---|
| 0 | 100.800 | 100.200 | **0.600** | |
| 20 | 101.350 | 100.400 | **0.950** | |
| 40 | 101.100 | 100.600 | **0.500** | |
| 60 | 100.450 | 100.800 | | **0.350** |
| 80 | 99.900 | 101.000 | | **1.100** |
| 100 | 100.600 | 101.200 | | **0.600** |
The formation rises 0.200 m in 20 m. Between 40 m and 60 m cut changes to fill:
distance from 40 m = 20 × 0.500/(0.500 + 0.350) = 11.76 m, chainage **51.76 m**.
:::

:::fig Longitudinal section with cut, fill and table
type: draw
size: 460 128.2
poly 110 77.3 110 97.7 170 116.4 230 107.9 265.3 94.9 thin fill=pink
poly 265.3 94.9 290 85.8 350 67.1 410 90.9 410 111.3 thin fill=green
pline 110.0 97.7 170.0 116.4 230.0 107.9 290.0 85.8 350.0 67.1 410.0 90.9 navy
line 110 77.3 410 111.3 red
text 176 97.1 "cut" center bold size=7
text 347 83.2 "fill" center bold size=7
text 137 116.2 "ground line" center size=6.8
text 368 114.8 "formation line" center size=6.8
line 40 49.5 430 49.5 navy
text 44 53.9 "datum 99.5" left size=6.4
line 110 49.5 110 77.3 cons
line 170 49.5 170 84.1 cons
line 230 49.5 230 90.9 cons
line 290 49.5 290 85.8 cons
line 350 49.5 350 67.1 cons
line 410 49.5 410 90.9 cons
text 44 36.9 "chainage" left bold size=6.6
line 40 33 430 33 thin
text 110 36.9 "0" center size=6.4
text 170 36.9 "20" center size=6.4
text 230 36.9 "40" center size=6.4
text 290 36.9 "60" center size=6.4
text 350 36.9 "80" center size=6.4
text 410 36.9 "100" center size=6.4
text 44 23.9 "ground RL" left bold size=6.6
line 40 20 430 20 thin
text 110 23.9 "100.80" center size=6.4
text 170 23.9 "101.35" center size=6.4
text 230 23.9 "101.10" center size=6.4
text 290 23.9 "100.45" center size=6.4
text 350 23.9 "99.90" center size=6.4
text 410 23.9 "100.60" center size=6.4
text 44 10.9 "formation RL" left bold size=6.6
line 40 7 430 7 thin
text 110 10.9 "100.20" center size=6.4
text 170 10.9 "100.40" center size=6.4
text 230 10.9 "100.60" center size=6.4
text 290 10.9 "100.80" center size=6.4
text 350 10.9 "101.00" center size=6.4
text 410 10.9 "101.20" center size=6.4
:::

**Plotting.** The vertical scale is usually **10 times** the horizontal scale, for example 1 : 1000 horizontal and 1 : 100 vertical, so that small height differences are visible. Cross sections have the **same scale** in both directions, so that areas can be measured.

:::note Example 8 (area of a cross section)
The formation width of a cutting is 8 m, the side slopes are 1.5 horizontal to 1 vertical, and the depth on level ground is 2 m. Find the top width and the area.
Top width = 8 + 2 × 1.5 × 2 = **14 m**. A = (b + sd)d = (8 + 1.5 × 2) × 2 = **22 m^{2}**.
:::

## 3.3.2 Sectioning using a theodolite

The theodolite gives the **line** (straight line, right angles for cross sections) and, with the stadia hairs, the **distance and height** in one operation. It is useful on steep ground where a level needs many positions. The formulas of tacheometry are used: D = Ks cos^{2}θ and V = Ks (sin 2θ)/2.

## 3.3.3 Sectioning using a total station

1. Set up on a control point and orient to the back sight.
2. Enter the centre line (start point, bearing, curves) in the **road** or **reference line** program.
3. The display shows chainage and **offset** of the prism, so the prism man is guided to the section line.
4. Record points on the centre line and left and right of it with codes (CL, EDGE, DRAIN, TOE).
5. Transfer the data and draw the sections by software.

All sections can also be cut later from the digital surface, without going to the field again.

## 3.3.4 Plotting sections in CAD

1. Import the points and create the ground surface.
2. Draw the centre line as an **alignment** with stations.
3. Create the **profile** (L-section) of the ground; set the vertical exaggeration to 10.
4. Draw the **formation (design) line** with gradients and vertical curves.
5. Create **sample lines** at every 20 m; the program draws the cross sections.
6. Add the **template** of the road (width, camber, side slopes).
7. Read cut and fill areas and volumes; add the table of chainage, ground RL, formation RL, cut, fill; plot.

# 3.4 Coordinate Survey Using a Total Station

In a coordinate survey each point gets its **Northing (N), Easting (E) and elevation (Z)** in one system.

:::fig Coordinates of a point from station and back sight
type: draw
size: 460 135.6
arrow 36 9.6 36 115.6 navy
arrow 36 9.6 210 9.6 navy
text 36 119 "N" center bold size=7.4
text 216 7 "E" left bold size=7.4
line 120 41.6 175.2 115.2 navy
line 120 41.6 196.2 24.9 red
line 120 41.6 120 113.6 dash
pline 140.4 68.8 139.1 69.7 137.8 70.6 136.5 71.3 135.1 72.1 133.7 72.7 132.2 73.3 130.8 73.9 129.3 74.3 127.7 74.7 126.2 75 124.7 75.3 123.1 75.5 121.6 75.6 120.0 75.6 gold
pline 143.4 36.5 143.8 38.4 144.0 40.3 144.0 42.3 143.9 44.3 143.6 46.2 143.1 48.1 142.5 50 141.7 51.8 140.8 53.5 139.8 55.2 138.6 56.7 137.3 58.2 135.9 59.6 134.4 60.8 blue
poly 115.5 38.9 124.5 38.9 120 46.1 thin fill=blue
text 111 36 "A" center bold size=7.4
poly 170.7 112.5 179.7 112.5 175.2 119.7 thin fill=pink
text 175.2 123.6 "B" center bold size=7.4
poly 191.7 22.2 200.7 22.2 196.2 29.4 thin fill=pink
text 206.2 22.3 "P" center bold size=7.4
line 134 72.6 106 97.6 thin
dot 134.0 72.6
text 103 95 "bearing AB" right size=6.8
line 143 49.6 214 61.6 thin
dot 143.0 49.6
text 217 59 "angle to the right" left size=6.8
poly 315.5 96.9 324.5 96.9 320 104.1 thin fill=blue
text 330 97 "A station (E, N, Z known)" left size=6.8
poly 315.5 76.9 324.5 76.9 320 84.1 thin fill=pink
text 330 77 "B back sight (known)" left size=6.8
poly 315.5 56.9 324.5 56.9 320 64.1 thin fill=pink
text 330 57 "P new point" left size=6.8
text 316 33 "E = E_{0} + HD sin β" left size=7
text 316 19 "N = N_{0} + HD cos β" left size=7
:::

:::panel
E = E_{0} + HD sin β, N = N_{0} + HD cos β (β = whole circle bearing)
Z = Z_{0} + hi + VD − ht
Bearing of the back sight = tan^{−1}[(E_{B} − E_{0})/(N_{B} − N_{0})], with the right quadrant
:::

:::fig Steps of a coordinate survey
type: draw
size: 460 45
poly 5 7 71 7 71 39 5 39 thin fill=blue
text 38 26.4 "Job file" center bold size=6.8
text 38 15.4 "name, units" center size=6.2
arrow 71 23 82 23 navy
poly 82 7 148 7 148 39 82 39 thin fill=cream
text 115 26.4 "Station" center bold size=6.8
text 115 15.4 "N, E, Z, hi" center size=6.2
arrow 148 23 159 23 navy
poly 159 7 225 7 225 39 159 39 thin fill=cream
text 192 26.4 "Back sight" center bold size=6.8
text 192 15.4 "orient, check" center size=6.2
arrow 225 23 236 23 navy
poly 236 7 302 7 302 39 236 39 thin fill=green
text 269 26.4 "Record" center bold size=6.8
text 269 15.4 "points, codes" center size=6.2
arrow 302 23 313 23 navy
poly 313 7 379 7 379 39 313 39 thin fill=cream
text 346 26.4 "Transfer" center bold size=6.8
text 346 15.4 "CSV file" center size=6.2
arrow 379 23 390 23 navy
poly 390 7 456 7 456 39 390 39 thin fill=pink
text 423 26.4 "CAD" center bold size=6.8
text 423 15.4 "refine, plot" center size=6.2
:::

## 3.4.1 Creation of job files

A **job** is a file in the instrument for one project.

1. MENU → **JOB** → NEW: type the name (for example SITE01), date, surveyor.
2. Set units (metre, degree), number of decimals, order of coordinates (NEZ or ENZ).
3. Enter temperature, pressure, prism constant, scale factor.
4. Store the known control points in the job.

## 3.4.2 Setting up back sight data

1. Set up over the known station A. Enter N, E, Z of A and the height of instrument.
2. Enter the coordinates of the **back sight** point B, or the bearing of AB.
3. Sight B exactly and confirm. The instrument now sets the horizontal circle to the bearing AB.
4. **Check:** measure B. The difference between measured and known coordinates must be small (a few millimetres).

If no known point exists, assume coordinates such as (1000, 1000, 100) and take north with a compass.

## 3.4.3 Recording of coordinates

1. Enter point number, **code** (for example TREE, ROAD, WALL, EP) and height of target.
2. Hold the prism pole vertical on the point, sight it and press **REC (ALL)**.
3. The number increases automatically. Change ht when the pole height is changed.
4. When a point is not visible, move the instrument: record a new station C, set up at C and use A as back sight (**traverse**), or use **resection** to two or more known points.
5. Measure the back sight again at the end.

:::note Example 9 (back sight and coordinates)
Station A is (E 1000.000, N 1000.000, Z 100.000), back sight B is (E 1120.000, N 1160.000). hi = 1.550, ht = 1.800. For point P the angle to the right from AB is 65°30′, HD = 48.200 m and VD = +3.260 m. Find the bearing AB, the check distance and the coordinates of P.
Bearing AB = tan^{−1}(120/160) = 36.870° = **36°52′12″**. AB = √(120^{2} + 160^{2}) = **200.000 m**.
Bearing AP = 36.870° + 65.500° = 102.370°.
E = 1000 + 48.200 sin 102.370° = **1047.081 m**. N = 1000 + 48.200 cos 102.370° = **989.674 m**.
Z = 100.000 + 1.550 + 3.260 − 1.800 = **103.010 m**.
:::

## 3.4.4 Data transfer

1. Connect with **USB cable, SD card, USB stick or Bluetooth**.
2. Choose the job and the format: **CSV or TXT** (point, N, E, Z, code), DXF, or LandXML.
3. Copy it to the computer and make a **backup** before the job is deleted from the instrument.

| Point | N | E | Z | Code |
|---|---|---|---|---|
| 1 | 989.674 | 1047.081 | 103.010 | EP |
| 2 | 994.120 | 1052.336 | 102.845 | EP |
| 3 | 1003.508 | 1049.902 | 103.270 | TREE |

## 3.4.5 Refinement and plotting in CAD

**Refinement of the data**

- Remove double and wrong points; correct wrong codes and wrong target heights
- Look for points with impossible levels
- Adjust the traverse; change to the project coordinate system if necessary

**Plotting**

1. Import the file: point style, number, level and code in **layers**.
2. Join points of the same code with lines (road edge, wall, building).
3. Insert symbols (tree, lamp post, manhole).
4. Create surface, contours and sections.
5. Add grid, north arrow, scale, legend and title block; plot.

# 3.5 Practice (with answers)

:::panel
1. What does a map show where contours are close together? (**steep ground**)
2. CI = 2 m, HE = 40 m. Find the slope. (**1 in 20**)
3. HI = 215.400. Which staff reading gives the 213 m contour? (**2.400**)
4. A has RL 50.20 and B has RL 51.80, 32 m apart. How far from A is the 51 m contour? (**16 m**)
5. Where do contours of different level join? (**at a vertical cliff**)
6. Which way do the V-shapes point in a valley? (**to the higher ground**)
7. K = 100, C = 0, s = 0.840, horizontal sight. Find D. (**84 m**)
8. Formation width 6 m, side slope 2 : 1, depth 1.5 m. Find the area. (**13.5 m^{2}**)
9. What is the usual ratio of vertical to horizontal scale of an L-section? (**10 to 1**)
10. HD = 100 m, bearing 30°, station (E 500, N 500). Find E and N. (**550.000, 586.603**)
:::

# 3.6 Quick Revision

:::panel
**Contour:** line of equal RL. **CI** vertical, **HE** horizontal. Slope = CI/HE.
**Hill:** higher inside; **pond:** lower inside. **Ridge:** U to the lower side; **valley:** V to the higher side.
**Direct:** points on the contour; staff reading = HI − RL. **Indirect:** squares, cross sections, tacheometry + interpolation.
**Tacheometry:** D = Ks cos^{2}θ, V = Ks (sin 2θ)/2.
**L-section:** centre line, vertical scale × 10. **C-section:** right angles, equal scales.
**Coordinate survey:** job → station → back sight → check → record → transfer → refine → CAD.
**E = E_{0} + HD sin β, N = N_{0} + HD cos β.**
:::

# 3.7 Important Exam Questions

:::panel
1. Define contour, contour interval, horizontal equivalent and contour gradient. Which factors decide the contour interval?
2. Explain the characteristics of contours with sketches.
3. Explain the applications of contour maps.
4. Compare the direct and the indirect method of contouring.
5. Explain contouring with a level, a theodolite and a total station.
6. Explain the interpolation of contours. Solve a problem.
7. Explain how contours are plotted in CAD.
8. Define longitudinal and cross sectioning. Explain their importance.
9. Explain sectioning with a level and with a total station. How is an L-section plotted?
10. Explain a coordinate survey with a total station: job file, back sight data, recording.
11. Explain data transfer, refinement and plotting in CAD.
:::
