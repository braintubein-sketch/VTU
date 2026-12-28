---
code: BME302
subject: Manufacturing Process
scheme: VTU 2022 Scheme
module: 5
title: Weldability, Welding Defects and Other Joining Processes
syllabus: Weldability and thermal aspects of welding and joining processes: thermal effects of welding (distortion, shrinkage and residual stresses) in welded structures; defects, causes and remedies in welding. Allied processes: soldering, brazing and adhesive bonding. Advanced welding processes: resistance welding processes, friction stir welding.
---

# 5.1 Weldability

**Weldability** is the ability of a metal to be welded under the given conditions into a joint that has no defects and works well in service.

**Factors:** chemical composition, melting point, thermal conductivity, thermal expansion, thickness, surface condition, welding process, filler metal, preheating and cooling rate.

| Metal | Weldability | Problem and measure |
|---|---|---|
| **Low-carbon steel** (C < 0.25 %) | Very good | No special measure |
| **Medium-carbon steel** (0.25 to 0.5 %) | Fair | Hard martensite; preheat to 150 to 300 °C |
| **High-carbon steel** | Poor | Cracks; preheat and slow cooling |
| **Cast iron** | Poor | Brittle white iron; preheat, nickel electrode |
| **Austenitic stainless steel** | Good | Carbide forms at 500 to 800 °C (weld decay); low carbon grade |
| **Aluminium** | Fair | Oxide film, high conductivity; GTAW with AC |
| **Copper** | Fair | Very high conductivity; preheat |

## 5.1.1 Carbon equivalent

Other elements also make the steel harder. They are changed into an equal amount of carbon:

:::panel
CE = C + Mn/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15 (contents in %)
:::

| CE | Weldability |
|---|---|
| Below 0.40 | Good, no preheating |
| 0.40 to 0.60 | Preheating at 100 to 200 °C, low hydrogen electrodes |
| Above 0.60 | Difficult, preheating at 200 to 350 °C and heat treatment after welding |

:::note Example 1 (carbon equivalent)
A steel has 0.20 % C, 1.2 % Mn, 0.5 % Cr, 0.2 % Mo, 0.3 % Ni and 0.15 % Cu. Find CE and the measure.
CE = 0.20 + 1.2/6 + (0.5 + 0.2)/5 + (0.3 + 0.15)/15 = 0.20 + 0.20 + 0.14 + 0.03 = **0.57 %**.
**Preheating** at 100 to 200 °C and low hydrogen electrodes are necessary.
:::

# 5.2 Thermal Effects of Welding

The heat source moves along the joint. Every point is heated quickly and cooled quickly. This is the **weld thermal cycle**.

:::fig Weld thermal cycle at three distances from the weld
type: draw
size: 460 129
arrow 76 18.6 370 18.6 navy
arrow 80 14.6 80 122.6 navy
text 368 7 "time" right size=7.2
text 85 117 "temperature" left size=7.2
pline 81.3 18.6 83.2 45.5 85.1 78.5 87.0 100.3 88.9 110.6 90.8 110.6 92.7 110.6 94.7 110.6 96.6 110.6 98.5 110.6 100.4 110.6 102.3 110.6 104.2 110.6 106.1 110.6 108.0 110.6 109.9 110.6 111.9 110.6 113.8 110.6 115.7 110.6 117.6 110.6 119.5 110.6 121.4 110.6 123.3 110.6 125.2 110.6 127.1 110.3 129.1 109.2 131.0 108.1 132.9 107 134.8 105.9 136.7 104.9 138.6 103.9 140.5 103 142.4 102 144.3 101.1 146.2 100.2 148.2 99.4 150.1 98.6 152.0 97.8 153.9 97 155.8 96.2 157.7 95.5 159.6 94.8 161.5 94.1 163.4 93.4 165.4 92.7 167.3 92 169.2 91.4 171.1 90.8 173.0 90.2 174.9 89.6 176.8 89 178.7 88.5 180.6 87.9 182.6 87.4 184.5 86.9 186.4 86.3 188.3 85.8 190.2 85.3 192.1 84.9 194.0 84.4 195.9 83.9 197.8 83.5 199.8 83 201.7 82.6 203.6 82.2 205.5 81.8 207.4 81.4 209.3 81 211.2 80.6 213.1 80.2 215.0 79.8 217.0 79.4 218.9 79.1 220.8 78.7 222.7 78.3 224.6 78 226.5 77.6 228.4 77.3 230.3 77 232.2 76.7 234.1 76.3 236.1 76 238.0 75.7 239.9 75.4 241.8 75.1 243.7 74.8 245.6 74.5 247.5 74.2 249.4 74 251.3 73.7 253.3 73.4 255.2 73.1 257.1 72.9 259.0 72.6 260.9 72.3 262.8 72.1 264.7 71.8 266.6 71.6 268.5 71.4 270.5 71.1 272.4 70.9 274.3 70.6 276.2 70.4 278.1 70.2 280.0 70 281.9 69.7 283.8 69.5 285.7 69.3 287.7 69.1 289.6 68.9 291.5 68.7 293.4 68.5 295.3 68.3 297.2 68.1 299.1 67.9 301.0 67.7 302.9 67.5 304.9 67.3 306.8 67.1 308.7 66.9 310.6 66.7 312.5 66.5 314.4 66.3 316.3 66.2 318.2 66 320.1 65.8 322.0 65.6 324.0 65.5 325.9 65.3 327.8 65.1 329.7 65 331.6 64.8 333.5 64.6 335.4 64.5 337.3 64.3 339.2 64.2 341.2 64 343.1 63.9 345.0 63.7 346.9 63.5 348.8 63.4 red
pline 81.3 18.6 83.2 18.6 85.1 18.9 87.0 20.5 88.9 23.5 90.8 27.5 92.7 32 94.7 36.6 96.6 40.9 98.5 44.9 100.4 48.5 102.3 51.8 104.2 54.6 106.1 57.2 108.0 59.4 109.9 61.4 111.9 63.1 113.8 64.6 115.7 66 117.6 67.1 119.5 68.1 121.4 69 123.3 69.8 125.2 70.4 127.1 71 129.1 71.5 131.0 71.9 132.9 72.2 134.8 72.5 136.7 72.8 138.6 73 140.5 73.1 142.4 73.3 144.3 73.3 146.2 73.4 148.2 73.4 150.1 73.5 152.0 73.5 153.9 73.4 155.8 73.4 157.7 73.3 159.6 73.3 161.5 73.2 163.4 73.1 165.4 73 167.3 72.9 169.2 72.8 171.1 72.6 173.0 72.5 174.9 72.4 176.8 72.2 178.7 72.1 180.6 71.9 182.6 71.8 184.5 71.6 186.4 71.5 188.3 71.3 190.2 71.1 192.1 71 194.0 70.8 195.9 70.6 197.8 70.5 199.8 70.3 201.7 70.1 203.6 69.9 205.5 69.8 207.4 69.6 209.3 69.4 211.2 69.3 213.1 69.1 215.0 68.9 217.0 68.8 218.9 68.6 220.8 68.4 222.7 68.2 224.6 68.1 226.5 67.9 228.4 67.7 230.3 67.6 232.2 67.4 234.1 67.2 236.1 67.1 238.0 66.9 239.9 66.8 241.8 66.6 243.7 66.4 245.6 66.3 247.5 66.1 249.4 66 251.3 65.8 253.3 65.7 255.2 65.5 257.1 65.4 259.0 65.2 260.9 65 262.8 64.9 264.7 64.8 266.6 64.6 268.5 64.5 270.5 64.3 272.4 64.2 274.3 64 276.2 63.9 278.1 63.7 280.0 63.6 281.9 63.5 283.8 63.3 285.7 63.2 287.7 63.1 289.6 62.9 291.5 62.8 293.4 62.7 295.3 62.5 297.2 62.4 299.1 62.3 301.0 62.1 302.9 62 304.9 61.9 306.8 61.8 308.7 61.6 310.6 61.5 312.5 61.4 314.4 61.3 316.3 61.1 318.2 61 320.1 60.9 322.0 60.8 324.0 60.7 325.9 60.5 327.8 60.4 329.7 60.3 331.6 60.2 333.5 60.1 335.4 60 337.3 59.9 339.2 59.8 341.2 59.6 343.1 59.5 345.0 59.4 346.9 59.3 348.8 59.2 gold
pline 81.3 18.6 83.2 18.6 85.1 18.6 87.0 18.6 88.9 18.6 90.8 18.6 92.7 18.7 94.7 18.8 96.6 19 98.5 19.3 100.4 19.7 102.3 20.3 104.2 20.9 106.1 21.6 108.0 22.4 109.9 23.2 111.9 24.1 113.8 25 115.7 25.9 117.6 26.9 119.5 27.8 121.4 28.7 123.3 29.6 125.2 30.5 127.1 31.4 129.1 32.2 131.0 33 132.9 33.8 134.8 34.6 136.7 35.4 138.6 36.1 140.5 36.8 142.4 37.4 144.3 38.1 146.2 38.7 148.2 39.3 150.1 39.8 152.0 40.4 153.9 40.9 155.8 41.4 157.7 41.9 159.6 42.3 161.5 42.7 163.4 43.2 165.4 43.5 167.3 43.9 169.2 44.3 171.1 44.6 173.0 45 174.9 45.3 176.8 45.6 178.7 45.9 180.6 46.1 182.6 46.4 184.5 46.6 186.4 46.9 188.3 47.1 190.2 47.3 192.1 47.5 194.0 47.7 195.9 47.9 197.8 48.1 199.8 48.3 201.7 48.4 203.6 48.6 205.5 48.7 207.4 48.9 209.3 49 211.2 49.1 213.1 49.2 215.0 49.3 217.0 49.5 218.9 49.6 220.8 49.7 222.7 49.7 224.6 49.8 226.5 49.9 228.4 50 230.3 50.1 232.2 50.1 234.1 50.2 236.1 50.3 238.0 50.3 239.9 50.4 241.8 50.4 243.7 50.5 245.6 50.5 247.5 50.5 249.4 50.6 251.3 50.6 253.3 50.7 255.2 50.7 257.1 50.7 259.0 50.7 260.9 50.8 262.8 50.8 264.7 50.8 266.6 50.8 268.5 50.8 270.5 50.8 272.4 50.8 274.3 50.9 276.2 50.9 278.1 50.9 280.0 50.9 281.9 50.9 283.8 50.9 285.7 50.9 287.7 50.9 289.6 50.9 291.5 50.9 293.4 50.9 295.3 50.8 297.2 50.8 299.1 50.8 301.0 50.8 302.9 50.8 304.9 50.8 306.8 50.8 308.7 50.8 310.6 50.8 312.5 50.7 314.4 50.7 316.3 50.7 318.2 50.7 320.1 50.7 322.0 50.6 324.0 50.6 325.9 50.6 327.8 50.6 329.7 50.6 331.6 50.5 333.5 50.5 335.4 50.5 337.3 50.5 339.2 50.4 341.2 50.4 343.1 50.4 345.0 50.4 346.9 50.3 348.8 50.3 blue
line 106.9 110.6 200 114.6 thin
dot 106.9 110.6
text 203 112 "near the weld" left size=6.8
line 156.8 73.4 230 94.6 thin
dot 156.8 73.4
text 233 92 "middle" left size=6.8
line 297.6 50.8 330 74.6 thin
dot 297.6 50.8
text 333 72 "far away" left size=6.8
:::

## 5.2.1 Zones of a fusion weld

:::fig Zones of a fusion weld
type: draw
size: 460 95.4
poly 50 7 370 7 370 51 50 51 thin fill=grey
poly 112 51 146 7 274 7 308 51 thin fill=cream
poly 130 51 164 7 256 7 290 51 thin fill=green
poly 148 51 182 7 238 7 272 51 thin fill=lav
poly 166 51 200 7 220 7 254 51 230 58 190 58 thin fill=pink
pline 176.4 50 200.2 15 cons
pline 193.2 50 205.1 15 cons
pline 210.0 50 210.0 15 cons
pline 226.8 50 214.9 15 cons
pline 243.6 50 219.8 15 cons
text 82 26.4 "base metal" center size=6.8
line 210 37 210 81 thin
dot 210.0 37
text 210 83.4 "fusion zone" center size=6.8
line 258 41 298 81 thin
dot 258.0 41
text 298 83.4 "grain growth" center size=6.8
line 276 37 384 61 thin
dot 276.0 37
text 387 58.4 "grain refined" left size=6.8
line 290 33 384 43 thin
dot 290.0 33
text 387 40.4 "partly changed" left size=6.8
text 138 64.4 "HAZ" center bold size=7
dim 112 57 164 57 ""
:::

| Zone | What happens (low-carbon steel) |
|---|---|
| **Fusion zone** | Melted and solid again; long columnar grains |
| **Weld interface** | Partly melted |
| **HAZ: grain growth region** | Above about 1100 °C; coarse, brittle grains |
| **HAZ: grain refined region** | About 900 to 1100 °C; fine grains, good strength |
| **HAZ: partly changed region** | About 720 to 900 °C |
| **Base metal** | No change |

The HAZ is often the **weakest** part of the joint. A small heat input and a high speed make it narrow. The **cooling rate** is higher for thick plates, small heat input and no preheating.

## 5.2.2 Shrinkage and distortion

The weld metal contracts during cooling. If the parts are free to move, they change their shape: **distortion**.

:::fig Types of distortion
type: draw
size: 460 109.6
pline 14.0 35.6 106.0 35.6 106.0 91.6 14.0 91.6 14.0 35.6 dash
poly 22.0 39.6 98.0 39.6 98.0 87.6 22.0 87.6 thin fill=blue
poly 56.0 39.6 64.0 39.6 64.0 87.6 56.0 87.6 thin fill=pink
arrow 2.0 63.6 20.0 63.6 red
arrow 118.0 63.6 100.0 63.6 red
arrow 80.0 103.6 80.0 89.6 red
arrow 80.0 23.6 80.0 37.6 red
text 60.0 7 "shrinkage" center bold size=7
poly 189.0 45.8 236.7 56.8 234.0 68.5 192.1 58.9 thin fill=blue
poly 187.0 45.8 139.3 56.8 142.0 68.5 183.9 58.9 thin fill=blue
poly 187.0 45.6 189.0 45.6 197.0 59.6 179.0 59.6 thin fill=pink
text 188.0 7 "angular distortion" center bold size=7
poly 258.7 54.6 268.7 51.4 278.8 48.9 289.1 47.1 299.5 46 310.0 45.6 320.5 46 330.9 47.1 341.2 48.9 351.3 51.4 361.3 54.6 361.3 68.6 351.3 65.4 341.2 62.9 330.9 61.1 320.5 60 310.0 59.6 299.5 60 289.1 61.1 278.8 62.9 268.7 65.4 258.7 68.6 thin fill=blue
poly 258.7 68.6 268.7 65.4 278.8 62.9 289.1 61.1 299.5 60 310.0 59.6 320.5 60 330.9 61.1 341.2 62.9 351.3 65.4 361.3 68.6 361.3 72.6 351.3 69.4 341.2 66.9 330.9 65.1 320.5 64 310.0 63.6 299.5 64 289.1 65.1 278.8 66.9 268.7 69.4 258.7 72.6 thin fill=pink
text 310.0 79 "weld" center size=6.6
text 310.0 7 "bowing" center bold size=7
poly 378.0 53.6 380.0 55.1 382.0 56.5 384.0 57.6 386.0 58.4 388.0 58.6 390.0 58.4 392.0 57.6 394.0 56.5 396.0 55.1 398.0 53.6 400.0 52.1 402.0 50.7 404.0 49.6 406.0 48.8 408.0 48.6 410.0 48.8 412.0 49.6 414.0 50.7 416.0 52.1 418.0 53.6 420.0 55.1 422.0 56.5 424.0 57.6 426.0 58.4 428.0 58.6 430.0 58.4 432.0 57.6 434.0 56.5 436.0 55.1 438.0 53.6 440.0 52.1 442.0 50.7 444.0 49.6 446.0 48.8 448.0 48.6 450.0 48.8 452.0 49.6 454.0 50.7 456.0 52.1 458.0 53.6 458.0 57.6 456.0 56.1 454.0 54.7 452.0 53.6 450.0 52.8 448.0 52.6 446.0 52.8 444.0 53.6 442.0 54.7 440.0 56.1 438.0 57.6 436.0 59.1 434.0 60.5 432.0 61.6 430.0 62.4 428.0 62.6 426.0 62.4 424.0 61.6 422.0 60.5 420.0 59.1 418.0 57.6 416.0 56.1 414.0 54.7 412.0 53.6 410.0 52.8 408.0 52.6 406.0 52.8 404.0 53.6 402.0 54.7 400.0 56.1 398.0 57.6 396.0 59.1 394.0 60.5 392.0 61.6 390.0 62.4 388.0 62.6 386.0 62.4 384.0 61.6 382.0 60.5 380.0 59.1 378.0 57.6 thin fill=blue
text 418.0 7 "buckling" center bold size=7
:::

| Type | Cause |
|---|---|
| **Transverse shrinkage** | Contraction across the weld |
| **Longitudinal shrinkage** | Contraction along the weld |
| **Angular distortion** | More weld metal at the top of a V groove than at the root |
| **Bowing** | Weld is not on the neutral axis of the part |
| **Buckling** | Thin plates become wavy |

**Control of distortion**

- **Before welding:** few welds, small grooves, double V instead of single V, presetting of the parts in the opposite direction, clamps and fixtures.
- **During welding:** balanced welding on both sides, **back-step** and **skip** sequence, small heat input.
- **After welding:** straightening by press or by local heating, stress relieving.

:::fig Welding sequences against distortion
type: draw
size: 460 89
poly 24 21.6 204 21.6 204 65.6 24 65.6 thin fill=blue
poly 24 39.6 204 39.6 204 47.6 24 47.6 thin fill=pink
line 24 39.6 24 47.6 thin
arrow 56 57.6 29 57.6 red
text 42 28 "1" center bold size=7
line 60 39.6 60 47.6 thin
arrow 92 57.6 65 57.6 red
text 78 28 "2" center bold size=7
line 96 39.6 96 47.6 thin
arrow 128 57.6 101 57.6 red
text 114 28 "3" center bold size=7
line 132 39.6 132 47.6 thin
arrow 164 57.6 137 57.6 red
text 150 28 "4" center bold size=7
line 168 39.6 168 47.6 thin
arrow 200 57.6 173 57.6 red
text 186 28 "5" center bold size=7
text 114 7 "back-step" center bold size=7
poly 248 21.6 428 21.6 428 65.6 248 65.6 thin fill=blue
poly 248 39.6 428 39.6 428 47.6 248 47.6 thin fill=pink
line 248 39.6 248 47.6 thin
arrow 253 57.6 280 57.6 red
text 266 28 "1" center bold size=7
line 284 39.6 284 47.6 thin
arrow 289 57.6 316 57.6 red
text 302 28 "4" center bold size=7
line 320 39.6 320 47.6 thin
arrow 325 57.6 352 57.6 red
text 338 28 "2" center bold size=7
line 356 39.6 356 47.6 thin
arrow 361 57.6 388 57.6 red
text 374 28 "5" center bold size=7
line 392 39.6 392 47.6 thin
arrow 397 57.6 424 57.6 red
text 410 28 "3" center bold size=7
text 338 7 "skip" center bold size=7
text 114 77 "whole weld goes to the right" center size=6.8
text 338 77 "numbers: order of the short welds" center size=6.8
:::

## 5.2.3 Residual stresses

A **residual stress** is a stress that stays in the part without any load. The hot weld wants to contract, but the cold plate prevents it. So the weld has a **tensile** stress up to the yield stress and the plate beside it has a **compressive** stress. The two are in balance.

:::fig Longitudinal residual stress across a weld
type: draw
size: 460 132.4
poly 105.0 8 345.0 8 345.0 16 105.0 16 thin fill=blue
poly 215.0 7 235.0 7 235.0 17 215.0 17 thin fill=pink
arrow 95.0 60 365.0 60 navy
arrow 225.0 30 225.0 126 navy
text 363.0 48.4 "distance" right size=7.2
text 230.0 120.4 "stress" left size=7.2
pline 105.0 60 107.0 60 109.0 60 111.0 60 113.0 60 115.0 60 117.0 60 119.0 60 121.0 60 123.0 60 125.0 60 127.0 60 129.0 60 131.0 60 133.0 60 135.0 59.9 137.0 59.9 139.0 59.9 141.0 59.8 143.0 59.8 145.0 59.7 147.0 59.5 149.0 59.4 151.0 59.1 153.0 58.8 155.0 58.4 157.0 58 159.0 57.4 161.0 56.6 163.0 55.8 165.0 54.7 167.0 53.5 169.0 52.1 171.0 50.6 173.0 48.9 175.0 47.1 177.0 45.2 179.0 43.3 181.0 41.4 183.0 39.8 185.0 38.4 187.0 37.3 189.0 36.8 191.0 36.9 193.0 37.8 195.0 39.5 197.0 42.1 199.0 45.6 201.0 50 203.0 55.3 205.0 61.2 207.0 67.8 209.0 74.7 211.0 81.7 213.0 88.6 215.0 95 217.0 100.7 219.0 105.5 221.0 109 223.0 111.3 225.0 112 227.0 111.3 229.0 109 231.0 105.5 233.0 100.7 235.0 95 237.0 88.6 239.0 81.7 241.0 74.7 243.0 67.8 245.0 61.2 247.0 55.3 249.0 50 251.0 45.6 253.0 42.1 255.0 39.5 257.0 37.8 259.0 36.9 261.0 36.8 263.0 37.3 265.0 38.4 267.0 39.8 269.0 41.4 271.0 43.3 273.0 45.2 275.0 47.1 277.0 48.9 279.0 50.6 281.0 52.1 283.0 53.5 285.0 54.7 287.0 55.8 289.0 56.6 291.0 57.4 293.0 58 295.0 58.4 297.0 58.8 299.0 59.1 301.0 59.4 303.0 59.5 305.0 59.7 307.0 59.8 309.0 59.8 311.0 59.9 313.0 59.9 315.0 59.9 317.0 60 319.0 60 321.0 60 323.0 60 325.0 60 327.0 60 329.0 60 331.0 60 333.0 60 335.0 60 337.0 60 339.0 60 341.0 60 343.0 60 345.0 60 red
text 247.0 97.4 "tension in the weld" left size=7
text 165.0 25.4 "compression" center size=7
text 291.0 25.4 "compression" center size=7
text 101.0 9.4 "plate" right size=6.8
:::

**Effects:** cracks, lower fatigue strength, stress corrosion, change of shape during machining.

**Remedies:** preheating; **stress relieving** (heating to 550 to 650 °C, holding 1 h per 25 mm thickness, slow cooling); peening (hammering); vibration; good welding sequence.

:::note Example 2 (stress by prevented contraction)
A steel bar is held at both ends. It is hot and free of stress, then it cools down. E = 200 GPa, α = 12 × 10^{−6} per K, yield stress 250 MPa. Find the stress for ΔT = 60 K and the ΔT at which the bar yields.
σ = EαΔT = 200 000 × 12 × 10^{−6} × 60 = **144 MPa** (tension).
Yielding: ΔT = 250/(200 000 × 12 × 10^{−6}) = **104 K**. A weld cools by more than 1000 K, so its stress reaches the yield stress.
:::

# 5.3 Welding Defects

:::fig Welding defects
type: draw
size: 460 121.6
text 60.0 75 "crack" center bold size=7
poly 14.0 89.6 57.0 89.6 44.0 111.6 14.0 111.6 thin fill=blue
poly 106.0 89.6 63.0 89.6 76.0 111.6 106.0 111.6 thin fill=blue
poly 57.0 89.6 63.0 89.6 76.0 111.6 66.0 115.6 54.0 115.6 44.0 111.6 thin fill=pink
pline 61.0 114.6 58.0 107.6 62.0 100.6 59.0 93.6 thick
text 174.0 75 "porosity" center bold size=7
poly 128.0 89.6 171.0 89.6 158.0 111.6 128.0 111.6 thin fill=blue
poly 220.0 89.6 177.0 89.6 190.0 111.6 220.0 111.6 thin fill=blue
poly 171.0 89.6 177.0 89.6 190.0 111.6 180.0 115.6 168.0 115.6 158.0 111.6 thin fill=pink
circle 169.0 108.6 1.8 thin fill=white
circle 177.0 110.6 1.4 thin fill=white
circle 181.0 106.6 1.7 thin fill=white
circle 173.0 102.6 1.6 thin fill=white
circle 176.0 97.6 1.2 thin fill=white
circle 166.0 110.6 1.1 thin fill=white
text 288.0 75 "slag inclusion" center bold size=7
poly 242.0 89.6 285.0 89.6 272.0 111.6 242.0 111.6 thin fill=blue
poly 334.0 89.6 291.0 89.6 304.0 111.6 334.0 111.6 thin fill=blue
poly 285.0 89.6 291.0 89.6 304.0 111.6 294.0 115.6 282.0 115.6 272.0 111.6 thin fill=pink
poly 282.0 103.6 289.0 105.6 293.0 102.6 287.0 100.6 thin fill=green
text 402.0 75 "lack of fusion" center bold size=7
poly 356.0 89.6 399.0 89.6 386.0 111.6 356.0 111.6 thin fill=blue
poly 448.0 89.6 405.0 89.6 418.0 111.6 448.0 111.6 thin fill=blue
poly 399.0 89.6 405.0 89.6 418.0 111.6 408.0 115.6 396.0 115.6 386.0 111.6 thin fill=pink
pline 407.0 93 415.0 106.6 thick
text 60.0 7 "lack of penetration" center bold size=7
poly 14.0 21.6 58.0 21.6 44.0 43.6 14.0 43.6 thin fill=blue
poly 106.0 21.6 62.0 21.6 76.0 43.6 106.0 43.6 thin fill=blue
poly 53.0 29.6 67.0 29.6 76.0 43.6 66.0 47.6 54.0 47.6 44.0 43.6 thin fill=pink
text 174.0 7 "undercut" center bold size=7
poly 128.0 21.6 171.0 21.6 160.0 38.6 155.0 38.6 152.0 43.6 128.0 43.6 thin fill=blue
poly 220.0 21.6 177.0 21.6 188.0 38.6 193.0 38.6 196.0 43.6 220.0 43.6 thin fill=blue
poly 171.0 21.6 177.0 21.6 188.0 38.6 181.0 47.6 167.0 47.6 160.0 38.6 thin fill=pink
text 288.0 7 "overlap" center bold size=7
poly 242.0 21.6 285.0 21.6 272.0 43.6 242.0 43.6 thin fill=blue
poly 334.0 21.6 291.0 21.6 304.0 43.6 334.0 43.6 thin fill=blue
poly 285.0 21.6 291.0 21.6 304.0 43.6 315.0 44.1 312.0 48.6 296.0 51.6 280.0 51.6 264.0 48.6 261.0 44.1 272.0 43.6 thin fill=pink
text 402.0 7 "spatter" center bold size=7
poly 356.0 21.6 399.0 21.6 386.0 43.6 356.0 43.6 thin fill=blue
poly 448.0 21.6 405.0 21.6 418.0 43.6 448.0 43.6 thin fill=blue
poly 399.0 21.6 405.0 21.6 418.0 43.6 408.0 47.6 396.0 47.6 386.0 43.6 thin fill=pink
circle 362.0 45 1.4 thin fill=pink
circle 369.0 45 1.7 thin fill=pink
circle 377.0 45 1.4 thin fill=pink
circle 427.0 45 1.4 thin fill=pink
circle 433.0 45 1.4 thin fill=pink
circle 440.0 45 1.4 thin fill=pink
circle 444.0 45 1.7 thin fill=pink
:::

| Defect | Description | Causes | Remedies |
|---|---|---|---|
| **Cracks** (hot, cold) | Breaks in weld or HAZ | Sulphur, hydrogen, high stress, fast cooling | Preheat, dry basic electrodes, less restraint |
| **Porosity** | Gas holes | Moist electrodes, rust, oil, long arc, wind | Clean, dry, short arc, enough gas |
| **Slag inclusion** | Slag in the weld | Slag not removed between passes, low current | Brush every pass, correct angle |
| **Lack of fusion** | Weld is not joined with the wall | Low heat, high speed, dirty edges | More current, clean edges |
| **Lack of penetration** | Root is not filled | Small gap, low current, thick electrode | Larger gap, thinner electrode |
| **Undercut** | Groove beside the weld | High current, long arc, high speed | Less current, short arc |
| **Overlap** | Metal lies on the plate without fusion | Low speed, low current | Correct speed and angle |
| **Spatter** | Small drops beside the weld | High current, arc blow | Less current, short arc |
| **Distortion** | Change of shape | Uneven heating | Clamps, sequence |

**Surface defects:** undercut, overlap, spatter, open cracks. **Inner defects:** porosity, slag, lack of fusion.

**Inspection:** visual test, dye penetrant test (surface cracks), magnetic particle test (steel, near the surface), ultrasonic test, X-ray test (inner defects); destructive tests: tension, bend, impact.

:::note Example 3 (find the defect)
A welder used a high current and a long arc. Beside the weld there is a sharp groove and many small drops lie on the plate. The X-ray picture shows round dark spots. Name the defects and the measures.
Groove: **undercut**. Drops: **spatter**. Round dark spots: **porosity**.
Use less current and a short arc. Dry the electrodes and clean the plate.
:::

# 5.4 Soldering, Brazing and Adhesive Bonding

In these processes the **base metal does not melt**.

## 5.4.1 Soldering

Parts are joined with a filler (**solder**) that melts **below 450 °C**. The liquid solder wets the parts and is drawn into the gap by capillary action.

| Solder | Composition | Use |
|---|---|---|
| **Soft solder** | 60 % Sn, 40 % Pb (melts at about 190 °C) | Electronics (older), sheet metal |
| **Lead-free** | Sn with 3 % Ag and 0.5 % Cu (about 217 °C) | Electronics today |
| **Tin-zinc, cadmium-silver** | 80 to 90 % Sn with Zn; Cd with 5 % Ag | Aluminium; higher strength |

**Flux:** rosin (electronics), zinc chloride (sheet metal). **Steps:** clean → flux → heat (iron, flame, hot plate, wave) → add solder → cool without movement → clean.

**Uses:** electronic boards, radiators, cans, plumbing.

## 5.4.2 Brazing

The filler melts **above 450 °C**, but below the melting point of the base metal. It is drawn into a gap of 0.025 to 0.25 mm by **capillary action**.

:::fig Brazed lap joint
type: draw
size: 460 80.4
poly 60 7 220 7 220 27 60 27 thin fill=blue
poly 120 31 300 31 300 51 120 51 thin fill=blue
poly 120 27 220 27 220 31 120 31 thin fill=pink
poly 108 27 120 27 120 39 thin fill=pink
poly 220 31 232 31 220 20 thin fill=pink
arrow 134 29 150 29 red
arrow 160 29 176 29 red
arrow 186 29 202 29 red
line 114 35 84 71 thick
line 100 52 70 53 thin
dot 100.0 52
text 67 50.4 "filler rod" right size=6.8
line 206 29 330 17 thin
dot 206.0 29
text 333 14.4 "filler in the gap 0.025 to 0.25 mm" left size=6.8
line 280 43 330 53 thin
dot 280.0 43
text 333 50.4 "base metal, does not melt" left size=6.8
text 170 68.4 "capillary action" center size=6.8
:::

| Filler | Melting range | Use |
|---|---|---|
| **Copper-zinc (spelter)** | 850 to 950 °C | Steel, cast iron |
| **Silver alloys** | 600 to 850 °C | Copper, brass, steel, carbide tips |
| **Aluminium-silicon** | 570 to 610 °C | Aluminium |

**Flux:** borax. **Methods:** torch, furnace, induction, dip, resistance brazing. **Uses:** cycle frames, carbide tips on tools, pipe joints, heat exchangers.

**Braze welding:** the filler is put into a groove like in gas welding; no capillary action.

:::note Example 4 (capillary rise)
A gap between two vertical plates is d = 0.1 mm. The surface tension of the filler is 1 N/m, density 9000 kg/m^{3}, complete wetting (θ = 0). How high does the filler rise? h = 2γ cos θ/(ρgd).
h = 2 × 1/(9000 × 9.81 × 0.1 × 10^{−3}) = **0.23 m**. With a gap of 0.5 mm it is only 45 mm. A small gap is important.
:::

## 5.4.3 Adhesive bonding

Parts are joined by a **non-metallic** adhesive that becomes hard (cures).

| Group | Examples | Use |
|---|---|---|
| **Structural** | Epoxy, polyurethane, acrylic, phenolic | Aircraft, car bodies |
| **Quick** | Cyanoacrylate | Small parts |
| **Hot melt** | Polyethylene, EVA | Packages, books |
| **Pressure sensitive** | Rubber types | Tapes |

**Steps:** clean and roughen the surface → apply the adhesive → join and press → cure (heat, time, moisture or UV light) → inspect.

**Design:** adhesives are strong in **shear** and weak in **peel** and cleavage. So lap joints with large areas are used.

:::fig Loads on adhesive joints
type: draw
size: 460 87.6
poly 18 29.6 100 29.6 100 39.6 18 39.6 thin fill=blue
poly 56 42.6 138 42.6 138 52.6 56 52.6 thin fill=blue
poly 56 39.6 100 39.6 100 42.6 56 42.6 thin fill=pink
arrow 16 34.6 2 34.6 red
arrow 140 47.6 154 47.6 red
text 78 7 "shear: good" center bold size=7
poly 210 23.6 250 23.6 250 39.6 210 39.6 thin fill=blue
poly 210 42.6 250 42.6 250 58.6 210 58.6 thin fill=blue
poly 210 39.6 250 39.6 250 42.6 210 42.6 thin fill=pink
arrow 230 60.6 230 75.6 red
arrow 230 21.6 230 7.6 red
text 258 38 "tension: medium" left bold size=7
poly 350 25.6 434 25.6 434 31.6 350 31.6 thin fill=blue
poly 434 34.6 388 34.6 370 43.6 360 63.6 366 65.6 375 48.6 390 40.6 434 40.6 thin fill=blue
poly 388 31.6 434 31.6 434 34.6 388 34.6 thin fill=pink
arrow 362 67.6 355 81.6 red
text 384 7 "peel: bad" center bold size=7
:::

**Merits:** different materials and thin sheets, even stress, no holes, sealing and insulation, low temperature. **Limits:** limited temperature, long curing, surface must be very clean, difficult to inspect and to open.

:::note Example 5 (length of an adhesive lap joint)
Two strips of 25 mm width and 1.5 mm thickness (yield stress 200 MPa) are bonded. The shear strength of the adhesive is 15 MPa. Find the overlap for which the joint is as strong as the strip.
Strip: F = 25 × 1.5 × 200 = 7500 N. Overlap: L = 7500/(25 × 15) = **20 mm**.
:::

| Point | Welding | Brazing | Soldering | Adhesive |
|---|---|---|---|---|
| Base metal | Melts (fusion) | Does not melt | Does not melt | Does not melt |
| Filler melts at | Like base metal | Above 450 °C | Below 450 °C | No metal |
| Strength | Highest | High | Low | Medium |
| Distortion | Large | Small | None | None |
| Different metals | Difficult | Easy | Easy | Easy |
| Gap | Groove | Very small | Small | Thin layer |

# 5.5 Resistance Welding

**Principle.** A high current (1 to 100 kA) at a low voltage (1 to 10 V) flows through the parts for a short time. The largest resistance is at the **contact surface**. There the metal becomes hot and melts or becomes soft. **Pressure** joins the parts. No filler and no flux are used.

:::panel
Q = I^{2}Rt (I = current, R = resistance, t = time)
:::

R has several parts: resistance of the electrodes, contact electrode-sheet, sheets, and the **contact sheet-sheet**. The last one must be the largest.

## 5.5.1 Spot welding

:::fig Spot welding and its cycle
type: draw
size: 460 143
poly 60.0 63 174.0 63 174.0 71 60.0 71 thin fill=blue
poly 86.0 71 200.0 71 200.0 79 86.0 79 thin fill=blue
poly 143.0 71 142.7 72.1 141.7 73.2 140.2 74.1 138.1 74.9 135.6 75.5 132.9 75.9 130.0 76 127.1 75.9 124.4 75.5 121.9 74.9 119.8 74.1 118.3 73.2 117.3 72.1 117.0 71 117.3 69.9 118.3 68.8 119.8 67.9 121.9 67.1 124.4 66.5 127.1 66.1 130.0 66 132.9 66.1 135.6 66.5 138.1 67.1 140.2 67.9 141.7 68.8 142.7 69.9 thin fill=pink
poly 123.0 79 137.0 79 142.0 89 142.0 119 118.0 119 118.0 89 thin fill=cream
poly 123.0 63 137.0 63 142.0 53 142.0 23 118.0 23 118.0 53 thin fill=cream
arrow 130.0 137 130.0 121 red
arrow 130.0 7 130.0 21 red
pline 118.0 107 34.0 107 34.0 35 118.0 35 navy
circle 34.0 71 10.0 thin fill=white
text 34.0 68.4 "~" center size=9
line 139.0 109 214.0 119 thin
dot 139.0 109
text 217.0 116.4 "copper electrode" left size=6.8
line 139.0 71 214.0 95 thin
dot 139.0 71
text 217.0 92.4 "nugget" left size=6.8
text 204.0 68.4 "sheets" left size=6.8
arrow 284.0 31 436.0 31 navy
arrow 286.0 29 286.0 119 navy
text 434.0 19.4 "time" right size=7.2
pline 286.0 31 296.0 75 390.0 75 398.0 31 navy
text 283.0 74.4 "force" right size=6.6
pline 322.0 97 322.5 100.8 323.0 104.1 323.5 106.2 324.0 107 324.5 106.2 325.0 104.1 325.5 100.8 326.0 97 326.5 93.2 327.0 89.9 327.5 87.8 328.0 87 328.5 87.8 329.0 89.9 329.5 93.2 330.0 97 330.5 100.8 331.0 104.1 331.5 106.2 332.0 107 332.5 106.2 333.0 104.1 333.5 100.8 334.0 97 334.5 93.2 335.0 89.9 335.5 87.8 336.0 87 336.5 87.8 337.0 89.9 337.5 93.2 338.0 97 338.5 100.8 339.0 104.1 339.5 106.2 340.0 107 340.5 106.2 341.0 104.1 341.5 100.8 342.0 97 342.5 93.2 343.0 89.9 343.5 87.8 344.0 87 344.5 87.8 345.0 89.9 345.5 93.2 346.0 97 346.5 100.8 347.0 104.1 347.5 106.2 348.0 107 348.5 106.2 349.0 104.1 349.5 100.8 350.0 97 350.5 93.2 351.0 89.9 351.5 87.8 352.0 87 352.5 87.8 353.0 89.9 353.5 93.2 354.0 97 354.5 100.8 355.0 104.1 355.5 106.2 356.0 107 356.5 106.2 357.0 104.1 357.5 100.8 358.0 97 358.5 93.2 359.0 89.9 359.5 87.8 360.0 87 360.5 87.8 361.0 89.9 361.5 93.2 362.0 97 red
text 368.0 94.4 "current" left size=6.6
text 304.0 48.4 "squeeze" center size=6.2
line 322.0 31 322.0 65 dash
text 342.0 48.4 "weld" center size=6.2
line 362.0 31 362.0 65 dash
text 380.0 48.4 "hold" center size=6.2
line 398.0 31 398.0 61 dash
text 412.0 48.4 "off" center size=6.2
line 426.0 31 426.0 61 dash
:::

Two sheets are held between water-cooled **copper alloy electrodes**. The weld is a **nugget** (diameter about 5√t mm for a sheet of t mm).

**Cycle:** **squeeze** time (pressure) → **weld** time (current, 5 to 25 periods) → **hold** time (pressure, nugget becomes solid) → **off** time.

**Uses:** car bodies (several thousand spots per car), cabinets, home appliances. Sheets up to about 3 mm.

:::note Example 6 (spot welding)
A spot is made with 10 kA for 0.1 s. The effective resistance is 100 μΩ. The nugget has 5 mm diameter and 2 mm thickness. 10 J are needed to melt 1 mm^{3}. Find the heat and the part that melts the nugget.
Q = (10^{4})^{2} × 100 × 10^{−6} × 0.1 = **1000 J**.
Volume = (π/4) × 5^{2} × 2 = 39.3 mm^{3}, needs 393 J. Efficiency = **39 %**. The rest goes into the sheets and electrodes.
:::

## 5.5.2 Seam welding

:::fig Seam welding
type: draw
size: 460 131
poly 40.0 59 220.0 59 220.0 66 40.0 66 thin fill=blue
poly 40.0 66 220.0 66 220.0 73 40.0 73 thin fill=blue
poly 67.0 66 66.8 66.9 66.1 67.7 65.0 68.5 63.6 69.1 61.9 69.6 60.0 69.9 58.0 70 56.0 69.9 54.1 69.6 52.4 69.1 51.0 68.5 49.9 67.7 49.2 66.9 49.0 66 49.2 65.1 49.9 64.3 51.0 63.5 52.4 62.9 54.1 62.4 56.0 62.1 58.0 62 60.0 62.1 61.9 62.4 63.6 62.9 65.0 63.5 66.1 64.3 66.8 65.1 thin fill=pink
poly 81.0 66 80.8 66.9 80.1 67.7 79.0 68.5 77.6 69.1 75.9 69.6 74.0 69.9 72.0 70 70.0 69.9 68.1 69.6 66.4 69.1 65.0 68.5 63.9 67.7 63.2 66.9 63.0 66 63.2 65.1 63.9 64.3 65.0 63.5 66.4 62.9 68.1 62.4 70.0 62.1 72.0 62 74.0 62.1 75.9 62.4 77.6 62.9 79.0 63.5 80.1 64.3 80.8 65.1 thin fill=pink
poly 95.0 66 94.8 66.9 94.1 67.7 93.0 68.5 91.6 69.1 89.9 69.6 88.0 69.9 86.0 70 84.0 69.9 82.1 69.6 80.4 69.1 79.0 68.5 77.9 67.7 77.2 66.9 77.0 66 77.2 65.1 77.9 64.3 79.0 63.5 80.4 62.9 82.1 62.4 84.0 62.1 86.0 62 88.0 62.1 89.9 62.4 91.6 62.9 93.0 63.5 94.1 64.3 94.8 65.1 thin fill=pink
poly 109.0 66 108.8 66.9 108.1 67.7 107.0 68.5 105.6 69.1 103.9 69.6 102.0 69.9 100.0 70 98.0 69.9 96.1 69.6 94.4 69.1 93.0 68.5 91.9 67.7 91.2 66.9 91.0 66 91.2 65.1 91.9 64.3 93.0 63.5 94.4 62.9 96.1 62.4 98.0 62.1 100.0 62 102.0 62.1 103.9 62.4 105.6 62.9 107.0 63.5 108.1 64.3 108.8 65.1 thin fill=pink
poly 123.0 66 122.8 66.9 122.1 67.7 121.0 68.5 119.6 69.1 117.9 69.6 116.0 69.9 114.0 70 112.0 69.9 110.1 69.6 108.4 69.1 107.0 68.5 105.9 67.7 105.2 66.9 105.0 66 105.2 65.1 105.9 64.3 107.0 63.5 108.4 62.9 110.1 62.4 112.0 62.1 114.0 62 116.0 62.1 117.9 62.4 119.6 62.9 121.0 63.5 122.1 64.3 122.8 65.1 thin fill=pink
poly 137.0 66 136.8 66.9 136.1 67.7 135.0 68.5 133.6 69.1 131.9 69.6 130.0 69.9 128.0 70 126.0 69.9 124.1 69.6 122.4 69.1 121.0 68.5 119.9 67.7 119.2 66.9 119.0 66 119.2 65.1 119.9 64.3 121.0 63.5 122.4 62.9 124.1 62.4 126.0 62.1 128.0 62 130.0 62.1 131.9 62.4 133.6 62.9 135.0 63.5 136.1 64.3 136.8 65.1 thin fill=pink
circle 130.0 99 26.0 thin fill=cream
circle 130.0 33 26.0 thin fill=cream
circle 130.0 99 4.0 thin fill=grey
circle 130.0 33 4.0 thin fill=grey
pline 143.0 109.9 141.6 111.5 139.9 112.8 138.1 113.9 136.2 114.8 134.2 115.5 132.1 115.9 130.0 116 127.9 115.9 125.8 115.5 123.8 114.8 121.9 113.9 120.1 112.8 118.4 111.5 117.0 109.9 red
arrow 140.0 112.7 143.0 110 red
pline 117.0 22.1 118.4 20.5 120.1 19.2 121.9 18.1 123.8 17.2 125.8 16.5 127.9 16.1 130.0 16 132.1 16.1 134.2 16.5 136.2 17.2 138.1 18.1 139.9 19.2 141.6 20.5 143.0 22.1 red
arrow 140.0 19.3 143.0 22 red
arrow 34.0 66 16.0 66 navy
poly 286.0 43 426.0 43 426.0 89 286.0 89 thin fill=blue
poly 307.0 66 306.8 67.1 306.3 68.2 305.5 69.1 304.4 69.9 303.0 70.5 301.6 70.9 300.0 71 298.4 70.9 297.0 70.5 295.6 69.9 294.5 69.1 293.7 68.2 293.2 67.1 293.0 66 293.2 64.9 293.7 63.8 294.5 62.9 295.6 62.1 297.0 61.5 298.4 61.1 300.0 61 301.6 61.1 303.0 61.5 304.4 62.1 305.5 62.9 306.3 63.8 306.8 64.9 thin fill=pink
poly 317.0 66 316.8 67.1 316.3 68.2 315.5 69.1 314.4 69.9 313.0 70.5 311.6 70.9 310.0 71 308.4 70.9 307.0 70.5 305.6 69.9 304.5 69.1 303.7 68.2 303.2 67.1 303.0 66 303.2 64.9 303.7 63.8 304.5 62.9 305.6 62.1 307.0 61.5 308.4 61.1 310.0 61 311.6 61.1 313.0 61.5 314.4 62.1 315.5 62.9 316.3 63.8 316.8 64.9 thin fill=pink
poly 327.0 66 326.8 67.1 326.3 68.2 325.5 69.1 324.4 69.9 323.0 70.5 321.6 70.9 320.0 71 318.4 70.9 317.0 70.5 315.6 69.9 314.5 69.1 313.7 68.2 313.2 67.1 313.0 66 313.2 64.9 313.7 63.8 314.5 62.9 315.6 62.1 317.0 61.5 318.4 61.1 320.0 61 321.6 61.1 323.0 61.5 324.4 62.1 325.5 62.9 326.3 63.8 326.8 64.9 thin fill=pink
poly 337.0 66 336.8 67.1 336.3 68.2 335.5 69.1 334.4 69.9 333.0 70.5 331.6 70.9 330.0 71 328.4 70.9 327.0 70.5 325.6 69.9 324.5 69.1 323.7 68.2 323.2 67.1 323.0 66 323.2 64.9 323.7 63.8 324.5 62.9 325.6 62.1 327.0 61.5 328.4 61.1 330.0 61 331.6 61.1 333.0 61.5 334.4 62.1 335.5 62.9 336.3 63.8 336.8 64.9 thin fill=pink
poly 347.0 66 346.8 67.1 346.3 68.2 345.5 69.1 344.4 69.9 343.0 70.5 341.6 70.9 340.0 71 338.4 70.9 337.0 70.5 335.6 69.9 334.5 69.1 333.7 68.2 333.2 67.1 333.0 66 333.2 64.9 333.7 63.8 334.5 62.9 335.6 62.1 337.0 61.5 338.4 61.1 340.0 61 341.6 61.1 343.0 61.5 344.4 62.1 345.5 62.9 346.3 63.8 346.8 64.9 thin fill=pink
poly 357.0 66 356.8 67.1 356.3 68.2 355.5 69.1 354.4 69.9 353.0 70.5 351.6 70.9 350.0 71 348.4 70.9 347.0 70.5 345.6 69.9 344.5 69.1 343.7 68.2 343.2 67.1 343.0 66 343.2 64.9 343.7 63.8 344.5 62.9 345.6 62.1 347.0 61.5 348.4 61.1 350.0 61 351.6 61.1 353.0 61.5 354.4 62.1 355.5 62.9 356.3 63.8 356.8 64.9 thin fill=pink
poly 367.0 66 366.8 67.1 366.3 68.2 365.5 69.1 364.4 69.9 363.0 70.5 361.6 70.9 360.0 71 358.4 70.9 357.0 70.5 355.6 69.9 354.5 69.1 353.7 68.2 353.2 67.1 353.0 66 353.2 64.9 353.7 63.8 354.5 62.9 355.6 62.1 357.0 61.5 358.4 61.1 360.0 61 361.6 61.1 363.0 61.5 364.4 62.1 365.5 62.9 366.3 63.8 366.8 64.9 thin fill=pink
poly 377.0 66 376.8 67.1 376.3 68.2 375.5 69.1 374.4 69.9 373.0 70.5 371.6 70.9 370.0 71 368.4 70.9 367.0 70.5 365.6 69.9 364.5 69.1 363.7 68.2 363.2 67.1 363.0 66 363.2 64.9 363.7 63.8 364.5 62.9 365.6 62.1 367.0 61.5 368.4 61.1 370.0 61 371.6 61.1 373.0 61.5 374.4 62.1 375.5 62.9 376.3 63.8 376.8 64.9 thin fill=pink
poly 387.0 66 386.8 67.1 386.3 68.2 385.5 69.1 384.4 69.9 383.0 70.5 381.6 70.9 380.0 71 378.4 70.9 377.0 70.5 375.6 69.9 374.5 69.1 373.7 68.2 373.2 67.1 373.0 66 373.2 64.9 373.7 63.8 374.5 62.9 375.6 62.1 377.0 61.5 378.4 61.1 380.0 61 381.6 61.1 383.0 61.5 384.4 62.1 385.5 62.9 386.3 63.8 386.8 64.9 thin fill=pink
poly 397.0 66 396.8 67.1 396.3 68.2 395.5 69.1 394.4 69.9 393.0 70.5 391.6 70.9 390.0 71 388.4 70.9 387.0 70.5 385.6 69.9 384.5 69.1 383.7 68.2 383.2 67.1 383.0 66 383.2 64.9 383.7 63.8 384.5 62.9 385.6 62.1 387.0 61.5 388.4 61.1 390.0 61 391.6 61.1 393.0 61.5 394.4 62.1 395.5 62.9 396.3 63.8 396.8 64.9 thin fill=pink
poly 407.0 66 406.8 67.1 406.3 68.2 405.5 69.1 404.4 69.9 403.0 70.5 401.6 70.9 400.0 71 398.4 70.9 397.0 70.5 395.6 69.9 394.5 69.1 393.7 68.2 393.2 67.1 393.0 66 393.2 64.9 393.7 63.8 394.5 62.9 395.6 62.1 397.0 61.5 398.4 61.1 400.0 61 401.6 61.1 403.0 61.5 404.4 62.1 405.5 62.9 406.3 63.8 406.8 64.9 thin fill=pink
poly 417.0 66 416.8 67.1 416.3 68.2 415.5 69.1 414.4 69.9 413.0 70.5 411.6 70.9 410.0 71 408.4 70.9 407.0 70.5 405.6 69.9 404.5 69.1 403.7 68.2 403.2 67.1 403.0 66 403.2 64.9 403.7 63.8 404.5 62.9 405.6 62.1 407.0 61.5 408.4 61.1 410.0 61 411.6 61.1 413.0 61.5 414.4 62.1 415.5 62.9 416.3 63.8 416.8 64.9 thin fill=pink
text 356.0 26.4 "overlapping nuggets (top view)" center bold size=7
line 150.0 107 202.0 117 thin
dot 150.0 107
text 205.0 114.4 "wheel electrode" left size=6.8
:::

The electrodes are **rotating wheels**. The current flows in pulses. A row of overlapping nuggets makes a **leak-proof** seam. With larger distances it is called roll spot welding. **Uses:** fuel tanks, cans, radiators, pipes.

:::note Example 7 (pitch of the nuggets)
The wheels move with 2 m/min. The current (50 Hz) is on for 2 periods and off for 3 periods. The nuggets are 5 mm long. Find the pitch and the overlap.
One cycle = 5/50 = 0.1 s. Pitch = (2000/60) × 0.1 = **3.33 mm**. Overlap = (5 − 3.33)/5 = **33 %**: the seam is tight.
:::

## 5.5.3 Projection welding

:::fig Projection welding
type: draw
size: 460 101.6
poly 58.0 23.6 178.0 23.6 178.0 37.6 58.0 37.6 thin fill=cream
poly 66.0 37.6 170.0 37.6 170.0 45.6 66.0 45.6 thin fill=blue
poly 66.0 55.6 170.0 55.6 170.0 63.6 66.0 63.6 thin fill=blue
poly 58.0 63.6 178.0 63.6 178.0 77.6 58.0 77.6 thin fill=cream
poly 81.0 55.6 99.0 55.6 94.0 46.1 86.0 46.1 thin fill=blue
poly 137.0 55.6 155.0 55.6 150.0 46.1 142.0 46.1 thin fill=blue
arrow 118.0 95.6 118.0 79.6 red
text 118.0 7 "before" center bold size=7
poly 270.0 23.6 390.0 23.6 390.0 37.6 270.0 37.6 thin fill=cream
poly 278.0 37.6 382.0 37.6 382.0 45.6 278.0 45.6 thin fill=blue
poly 278.0 47.1 382.0 47.1 382.0 55.1 278.0 55.1 thin fill=blue
poly 270.0 55.1 390.0 55.1 390.0 69.1 270.0 69.1 thin fill=cream
poly 313.0 46.4 312.7 47.2 311.9 48 310.6 48.6 308.9 49.2 306.8 49.6 304.4 49.9 302.0 50 299.6 49.9 297.2 49.6 295.1 49.2 293.4 48.6 292.1 48 291.3 47.2 291.0 46.4 291.3 45.6 292.1 44.8 293.4 44.2 295.1 43.6 297.2 43.2 299.6 42.9 302.0 42.8 304.4 42.9 306.8 43.2 308.9 43.6 310.6 44.2 311.9 44.8 312.7 45.6 thin fill=pink
poly 369.0 46.4 368.7 47.2 367.9 48 366.6 48.6 364.9 49.2 362.8 49.6 360.4 49.9 358.0 50 355.6 49.9 353.2 49.6 351.1 49.2 349.4 48.6 348.1 48 347.3 47.2 347.0 46.4 347.3 45.6 348.1 44.8 349.4 44.2 351.1 43.6 353.2 43.2 355.6 42.9 358.0 42.8 360.4 42.9 362.8 43.2 364.9 43.6 366.6 44.2 367.9 44.8 368.7 45.6 thin fill=pink
arrow 330.0 87.1 330.0 71.1 red
text 330.0 7 "after" center bold size=7
text 224.0 71 "flat electrodes" center size=6.8
line 140.0 50.6 212.0 49.6 thin
dot 140.0 50.6
text 215.0 47 "projections" left size=6.8
line 358.0 46.6 404.0 49.6 thin
dot 358.0 46.6
text 407.0 47 "nuggets" left size=6.8
:::

One sheet has small **projections**. The current is concentrated at them. They melt and are pressed flat. Several welds are made in one stroke, the flat electrodes have a long life. **Uses:** nuts and bolts on sheets, wire crossings.

## 5.5.4 Butt and flash welding

:::fig Butt welding by resistance
type: draw
size: 460 103.6
poly 112 39.6 204 39.6 204 55.6 112 55.6 thin fill=blue
poly 150 55.6 178 55.6 178 67.6 150 67.6 thin fill=cream
poly 150 27.6 178 27.6 178 39.6 150 39.6 thin fill=cream
poly 20 39.6 112 39.6 112 55.6 20 55.6 thin fill=blue
poly 46 55.6 74 55.6 74 67.6 46 67.6 thin fill=cream
poly 46 27.6 74 27.6 74 39.6 46 39.6 thin fill=cream
poly 100 39.6 112 33.6 124 39.6 124 55.6 112 61.6 100 55.6 thin fill=pink
arrow 224 47.6 206 47.6 red
arrow 0 47.6 18 47.6 red
text 112 7 "upset butt welding" center bold size=7
pline 60.0 67.6 60.0 87.6 100.0 87.6 navy
pline 124.0 87.6 164.0 87.6 164.0 67.6 navy
circle 112.0 87.6 10.0 thin fill=white
text 112 85 "~" center size=9
poly 343 39.6 432 39.6 432 55.6 343 55.6 thin fill=blue
poly 378 55.6 406 55.6 406 67.6 378 67.6 thin fill=cream
poly 378 27.6 406 27.6 406 39.6 378 39.6 thin fill=cream
poly 248 39.6 337 39.6 337 55.6 248 55.6 thin fill=blue
poly 274 55.6 302 55.6 302 67.6 274 67.6 thin fill=cream
poly 274 27.6 302 27.6 302 39.6 274 39.6 thin fill=cream
pline 337.0 41.6 340.0 43.6 343.0 41.6 red
pline 337.0 46.6 340.0 44.6 343.0 46.6 red
pline 337.0 51.6 340.0 53.6 343.0 51.6 red
line 342 60.2 346 69.7 gold
line 340 60.6 340 71.6 gold
line 338 60.2 334 69.7 gold
arrow 452 47.6 434 47.6 red
arrow 228 47.6 246 47.6 red
text 340 7 "flash butt welding" center bold size=7
pline 288.0 67.6 288.0 87.6 328.0 87.6 navy
pline 352.0 87.6 392.0 87.6 392.0 67.6 navy
circle 340.0 87.6 10.0 thin fill=white
text 340 85 "~" center size=9
text 226 69 "clamps" center size=6.8
text 226 23 "pressure" center size=6.8
:::

| Point | Upset butt welding | Flash butt welding |
|---|---|---|
| Contact before current | The ends are pressed together first | The ends touch lightly |
| Heating | By the contact resistance | By small arcs (flashing) |
| Surface | Must be clean and flat | Preparation is not important |
| Upset | Large and smooth | Small, with sharp fin |
| Metal | Bars and wires of small section | Large sections, rails, chains, different metals |

**Percussion welding:** a quick discharge of a capacitor and an impact; for small contacts and studs.

| Merits of resistance welding | Limits |
|---|---|
| Very fast, easy to automate | Expensive equipment, high current |
| No filler, flux or gas | Mostly lap joints of thin sheets |
| Little distortion, little skill | High conductivity metals (Al, Cu) are difficult |

# 5.6 Friction Stir Welding (FSW)

**Principle.** It is a **solid state** process: the metal does **not melt**. A rotating tool with a **shoulder** and a **pin** is pressed into the joint line and moves along it. Friction and deformation heat the metal to about 0.7 to 0.9 of its melting temperature (in kelvin). The pin **stirs** the soft metal of both plates together. The shoulder presses it.

:::fig Friction stir welding
type: draw
size: 460 153.6
poly 40.0 41.6 250.0 41.6 250.0 69.6 40.0 69.6 thin fill=blue
poly 40.0 31.6 250.0 31.6 250.0 41.6 40.0 41.6 thin fill=grey
poly 40.0 41.6 136.0 41.6 136.0 69.6 40.0 69.6 thin fill=pink
poly 124.0 69.6 126.0 45.6 146.0 45.6 148.0 69.6 thin fill=lav
poly 110.0 69.6 162.0 69.6 162.0 79.6 110.0 79.6 thin fill=lav
poly 118.0 79.6 154.0 79.6 154.0 115.6 118.0 115.6 thin fill=lav
pline 121.0 116.1 122.1 113.6 123.7 111.3 125.7 109.3 128.0 107.7 130.5 106.6 133.2 105.8 136.0 105.6 138.8 105.8 141.5 106.6 144.0 107.7 146.3 109.3 148.3 111.3 149.9 113.6 151.0 116.1 red
arrow 150.0 116.6 152.0 119.6 red
arrow 190.0 95.6 220.0 95.6 red
text 205.0 101 "travel" center size=6.8
arrow 136.0 147.6 136.0 129.6 red
text 141.0 141 "force" left size=6.8
text 72.0 53 "stir zone" center size=6.8
line 158.0 74.6 226.0 81.6 thin
dot 158.0 74.6
text 229.0 79 "shoulder" left size=6.8
text 214.0 53 "plate" center size=6.8
text 214.0 34 "backing plate" center size=6.4
line 145.0 53.6 164.0 21.6 thin
dot 145.0 53.6
text 167.0 19 "pin" left size=6.8
poly 300.0 39.6 440.0 39.6 440.0 77.6 300.0 77.6 thin fill=blue
poly 300.0 77.6 440.0 77.6 440.0 115.6 300.0 115.6 thin fill=blue
poly 300.0 67.6 370.0 67.6 370.0 87.6 300.0 87.6 thin fill=pink
circle 370.0 77.6 15.0 thin fill=lav
circle 370.0 77.6 5.5 thin fill=grey
arrow 392.0 77.6 422.0 77.6 red
pline 351.2 70.8 352.4 68 354.1 65.5 356.0 63.3 358.3 61.4 360.9 59.8 363.6 58.6 366.5 57.9 369.5 57.6 372.5 57.8 375.4 58.3 378.2 59.4 380.9 60.8 383.2 62.6 385.3 64.7 gold
arrow 384.0 63.6 386.5 66.4 gold
text 370.0 105 "retreating side" center size=6.8
text 370.0 44 "advancing side" center size=6.8
text 370.0 23 "top view" center bold size=7
text 134.0 7 "section along the joint" center bold size=7
:::

**Steps:** 1. clamp the plates on a backing plate; 2. **plunge** the rotating tool; 3. **dwell** for some seconds; 4. **travel** along the joint; 5. **retract** the tool (a hole stays at the end).

| Term | Meaning |
|---|---|
| **Advancing side** | Tool surface moves in the welding direction |
| **Retreating side** | Tool surface moves against the welding direction |
| **Nugget (stir zone)** | Fine, recrystallized grains |
| **TMAZ** | Thermo-mechanically affected zone: deformed and heated |
| **HAZ** | Only heated |

**Parameters:** rotation speed (200 to 2000 rpm), travel speed, axial force, tilt angle (1 to 3°), shape of the tool. Tool material: tool steel for aluminium, tungsten alloys or PCBN for steel.

| Merits | Limits |
|---|---|
| No melting: no porosity, no hot cracks | Hole at the end of the weld |
| No filler, gas, fumes or arc light | Strong clamps and rigid machine |
| Aluminium alloys that are difficult to weld | Tool wear with hard metals |
| Little distortion, strong joint | Less flexible for complicated curves |

**Applications:** rocket fuel tanks, ship decks, train bodies, battery trays of electric cars, heat sinks.

:::note Example 8 (tool data)
The tool turns with 1000 rpm, the travel speed is 200 mm/min and the shoulder diameter is 18 mm. Find the travel per turn and the largest surface speed.
Per turn: 200/1000 = **0.2 mm**. Speed: π × 0.018 × 1000/60 = **0.94 m/s**.
:::

# 5.7 Practice (with answers)

:::panel
1. C = 0.15, Mn = 0.9, all others zero. Find CE. (**0.30 %, good**)
2. Which stress is in the weld after cooling? (**tensile**)
3. Name two methods against residual stresses. (**preheating, stress relieving**)
4. Which defect is a groove beside the weld? (**undercut**)
5. Which limit separates soldering and brazing? (**450 °C**)
6. I = 8 kA, R = 150 μΩ, t = 0.2 s. Find Q. (**1920 J**)
7. Which process makes a leak-proof seam? (**seam welding**)
8. Does the metal melt in FSW? (**no**)
9. An adhesive with 20 MPa joins 30 × 25 mm. Find the largest force. (**15 kN**)
10. Find the nugget diameter for a sheet of 1.44 mm with 5√t. (**6 mm**)
:::

# 5.8 Quick Revision

:::panel
**CE = C + Mn/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15**; above 0.4: preheat.
**Zones:** fusion zone, HAZ, base metal.
**Distortion:** transverse, longitudinal, angular, bowing, buckling. Control: presetting, clamps, back-step, balanced welding.
**Residual stress:** weld tension, plate compression.
**Defects:** crack, porosity, slag, lack of fusion and penetration, undercut, overlap, spatter.
**Solder** < 450 °C < **braze**; capillary action.
**Resistance welding:** Q = I^{2}Rt; spot, seam, projection, butt, flash.
**FSW:** solid state, shoulder + pin, stir zone.
:::

# 5.9 Important Exam Questions

:::panel
1. Define weldability. Which factors influence it? Explain the carbon equivalent.
2. Explain the zones of a fusion weld and the structure of the HAZ.
3. Explain the types of distortion with sketches and their control.
4. How do residual stresses arise? Explain their effects and remedies.
5. Explain the welding defects with their causes and remedies.
6. Compare soldering, brazing and welding.
7. Explain brazing and its methods.
8. Explain adhesive bonding with its merits, limits and types of joints.
9. Explain the principle of resistance welding. Explain spot welding with its cycle.
10. Explain seam and projection welding with sketches.
11. Compare upset butt welding and flash butt welding.
12. Explain friction stir welding with a sketch, merits, limits and applications.
:::
