---
code: BME402
subject: Machining Science and Metrology
scheme: VTU 2022 Scheme
module: 2
title: Milling, Shaping, Drilling and Grinding
syllabus: Milling Machines: up milling & down milling, classification of milling machines, constructional features (Column and Knee and vertical milling machine), milling cutter nomenclature, various milling operations, calculation of machining time. Indexing: Need of indexing Simple, compound and differential indexing calculations. Simple numerical on indexing. Shaping, Slotting and Planning Machines Tools: Driving mechanisms of Shaper, Slotter and Planer. Operations done on Shaper, Planer & Slotter Difference between shaping and planning operations. Drilling Machines: Constructional features (Radial & Bench drilling Machines), operations, types of drill & drill bit nomenclature. Calculation of machining time. Grinding: Grinding operation, classification of grinding processes: cylindrical, surface & centerless grinding
---

# 2.1 Milling

**Milling** is a machining process in which the work is fed against a **rotating multi-point cutter**. It produces flat surfaces, slots, steps, contours, gears and helical grooves. Because many teeth cut one after another, the metal removal rate is high and each tooth has time to cool.

## 2.1.1 Up milling and down milling

:::fig Up milling and down milling (the work moves to the left)
type: draw
size: 460 128.4
poly 30 29 118 29 122.7 29.3 127.4 30.3 131.8 31.9 136 34.2 139.9 37 143.3 40.2 146.2 44 210 44 210 7 30 7 thin fill=grey
poly 111 37.4 116.6 31.7 123.9 29.5 123.4 37 127.4 38.2 135.3 36.8 142.5 39.4 137.6 45.2 140.2 48.5 147.4 52 151.7 58.3 144.4 60.1 144.5 64.3 148.3 71.3 148 79 141 76.1 138.7 79.6 137.6 87.5 132.9 93.6 128.9 87.2 125 88.6 119.4 94.3 112.1 96.5 112.6 89 108.6 87.8 100.7 89.2 93.5 86.6 98.4 80.8 95.8 77.5 88.6 74 84.3 67.7 91.6 65.9 91.5 61.7 87.7 54.7 88 47 95 49.9 97.3 46.4 98.4 38.5 103.1 32.4 107.1 38.8 thin fill=blue
circle 118.0 63 9.5 thin fill=white
poly 115.8 71.2 120.2 71.2 120.2 75.2 115.8 75.2 thin fill=white
pline 142.1 97.4 139.0 99.4 135.7 101.1 132.4 102.5 128.9 103.6 125.3 104.4 121.7 104.8 118.0 105 114.3 104.8 110.7 104.4 107.1 103.6 103.6 102.5 100.3 101.1 97.0 99.4 93.9 97.4 red
arrow 102.9 102.2 93.9 97.4 red
arrow 178 16 138 16 navy
text 182 13.4 "feed" left size=6.8
text 64 14.4 "work" center size=6.8
text 118 116.4 "Up milling" center bold size=7.6
arrow 150.2 46 166.2 68 gold
text 169.2 68.4 "force lifts the work" left size=6.6
poly 257 29 345 29 349.7 29.3 354.4 30.3 358.8 31.9 363 34.2 366.9 37 370.3 40.2 373.2 44 437 44 437 7 257 7 thin fill=grey
poly 357.9 39.9 354 32.9 347.4 29.1 346.1 36.5 341.9 36.7 334.6 33.4 327 34.2 330.3 40.9 327 43.5 319.2 45.2 313.5 50.3 320.1 53.8 319 57.8 313.6 63.8 312 71.2 319.5 70.2 320.9 74.1 320.1 82.1 323.1 89 328.6 83.8 332.1 86.1 336 93.1 342.6 96.9 343.9 89.5 348.1 89.3 355.4 92.6 363 91.8 359.7 85.1 363 82.5 370.8 80.8 376.5 75.7 369.9 72.2 371 68.2 376.4 62.2 378 54.8 370.5 55.8 369.1 51.9 369.9 43.9 366.9 37 361.4 42.2 thin fill=blue
circle 345.0 63 9.5 thin fill=white
poly 342.8 71.2 347.2 71.2 347.2 75.2 342.8 75.2 thin fill=white
pline 320.9 97.4 324.0 99.4 327.3 101.1 330.6 102.5 334.1 103.6 337.7 104.4 341.3 104.8 345.0 105 348.7 104.8 352.3 104.4 355.9 103.6 359.4 102.5 362.7 101.1 366.0 99.4 369.1 97.4 red
arrow 360.1 102.2 369.1 97.4 red
arrow 405 16 365 16 navy
text 409 13.4 "feed" left size=6.8
text 291 14.4 "work" center size=6.8
text 345 116.4 "Down milling" center bold size=7.6
arrow 395.2 70 379.2 48 gold
text 398.2 69.4 "force presses down" left size=6.6
:::

- **Up milling (conventional milling):** the cutter rotates **against** the direction of feed of the work. The chip starts with **zero thickness** and is thickest at the end.
- **Down milling (climb milling):** the cutter rotates in the **same direction** as the feed. The chip starts **thick** and ends at zero.

| Point | Up milling | Down milling |
|---|---|---|
| Direction | Cutter moves against the feed | Cutter moves with the feed |
| Chip thickness | From zero to maximum | From maximum to zero |
| Cutting force | Directed upwards; tends to lift the work, so strong clamping is needed | Directed downwards; presses the work on the table, so clamping is simple |
| Tool life | Tooth first rubs and slides, so it wears faster | Tooth cuts at once, so tool life is longer |
| Surface finish | Poorer: chips fall in front of the cutter | Better: chips fall behind the cutter |
| Backlash | No problem, because the force opposes the feed | The table may be pulled in; a **backlash eliminator** is needed |
| Use | Castings and forgings with a hard skin; old machines | Finishing cuts, thin work, CNC machines |

## 2.1.2 Classification of milling machines

1. **Column and knee type:** the table is carried by a knee that slides on a vertical column.
   - **Hand milling machine:** small, fed by hand.
   - **Plain (horizontal) milling machine:** horizontal spindle and arbor; three table movements.
   - **Universal milling machine:** as above, but the table can also be **swivelled** up to 45°, for helical work.
   - **Omniversal milling machine:** the knee can also be tilted.
   - **Vertical milling machine:** the spindle is vertical.
2. **Fixed bed type:** the table moves only along a fixed bed and the spindle head moves up and down. It may be simplex, duplex or triplex. Rigid; for mass production.
3. **Planer type (plano-miller):** like a planer, with milling heads in place of the tools. For large, heavy work.
4. **Special types:** rotary table, drum, planetary, profile (copy) milling machines, and CNC machining centres.

## 2.1.3 Column and knee type (horizontal) milling machine

:::fig Column and knee type horizontal milling machine (side view)
type: draw
size: 460 175.4
poly 140 7 310 7 310 21 140 21 thin fill=grey
poly 138 21 182 21 182 155 138 155 thin fill=blue
poly 137 153 313 153 313 167 137 167 thin fill=blue
poly 289 126 301 126 301 154 289 154 thin fill=cream
poly 182 119 298 119 298 125 182 125 thin fill=cream
circle 160.0 122 9.0 thin fill=white
poly 240 105 252 105 252 139 240 139 thin fill=pink
line 246 105 246 139 cons
line 243 105 243 139 cons
line 249 105 249 139 cons
poly 200 81 304 81 304 93 200 93 thin fill=green
poly 237 92 267 92 267 98 237 98 thin fill=lav
poly 215 71 285 71 285 81 215 81 thin fill=cream
poly 184 71 290 71 290 54 232 42 184 42 thin fill=blue
poly 254.5 21 261.5 21 261.5 45 254.5 45 thin fill=grey
line 254.5 23 261.5 25 cons
line 254.5 27 261.5 29 cons
line 254.5 31 261.5 33 cons
line 254.5 35 261.5 37 cons
line 254.5 39 261.5 41 cons
line 254.5 43 261.5 45 cons
line 300 160 330 166 thin
dot 300.0 160
text 333 163.4 "overarm" left size=6.8
line 295 136 330 146 thin
dot 295.0 136
text 333 143.4 "arbor support" left size=6.8
line 280 122 330 126 thin
dot 280.0 122
text 333 123.4 "arbor" left size=6.8
line 247 112 330 108 thin
dot 247.0 112
text 333 105.4 "cutter" left size=6.8
line 298 87 330 90 thin
dot 298.0 87
text 333 87.4 "table (moves lengthwise)" left size=6.8
line 280 76 330 74 thin
dot 280.0 76
text 333 71.4 "saddle (cross feed)" left size=6.8
line 284 60 330 58 thin
dot 284.0 60
text 333 55.4 "knee (up and down)" left size=6.8
line 259 30 330 36 thin
dot 259.0 30
text 333 33.4 "elevating screw" left size=6.8
line 300 14 330 16 thin
dot 300.0 14
text 333 13.4 "base" left size=6.8
line 148 60 112 62 thin
dot 148.0 60
text 109 59.4 "column" right size=6.8
line 160 122 112 122 thin
dot 160.0 122
text 109 119.4 "spindle" right size=6.8
:::

- **Base:** heavy casting that supports the machine and holds the coolant.
- **Column:** the main frame. It contains the motor and the gears of the spindle and has dovetail guideways on its front face.
- **Knee:** slides **up and down** on the column, moved by the elevating screw. It contains the feed mechanism.
- **Saddle:** sits on the knee and moves **towards or away** from the column (cross feed).
- **Table:** sits on the saddle and moves **lengthwise** (longitudinal feed). T-slots hold the work, the vice or the dividing head.
- **Spindle:** hollow shaft in the column; takes power from the motor and turns the arbor.
- **Arbor:** a shaft that carries the cutter between spacing collars.
- **Overarm and arbor supports:** hold the outer end of the arbor, so that it does not bend.

## 2.1.4 Vertical milling machine

:::fig Vertical milling machine (side view)
type: draw
size: 460 172
poly 140 7 310 7 310 21 140 21 thin fill=grey
poly 138 21 182 21 182 147 138 147 thin fill=blue
poly 138 147 268 147 268 166 138 166 thin fill=blue
poly 237 120 267 120 267 148 237 148 thin fill=cream
poly 245 107 259 107 259 121 245 121 thin fill=grey
poly 247.5 94 256.5 94 256.5 108 247.5 108 thin fill=pink
line 249 94 254 107 cons
poly 200 72 304 72 304 84 200 84 thin fill=green
poly 232 84.5 272 84.5 272 93.5 232 93.5 thin fill=lav
poly 215 62 285 62 285 72 215 72 thin fill=cream
poly 184 62 290 62 290 48 232 38 184 38 thin fill=blue
poly 254.5 21 261.5 21 261.5 38 254.5 38 thin fill=grey
line 262 138 330 146 thin
dot 262.0 138
text 333 143.4 "vertical spindle head" left size=6.8
line 255 114 330 126 thin
dot 255.0 114
text 333 123.4 "spindle" left size=6.8
line 254 103 330 109 thin
dot 254.0 103
text 333 106.4 "end mill or face mill" left size=6.8
line 268 89 330 93 thin
dot 268.0 89
text 333 90.4 "work" left size=6.8
line 298 78 330 78 thin
dot 298.0 78
text 333 75.4 "table" left size=6.8
line 280 67 330 63 thin
dot 280.0 67
text 333 60.4 "saddle" left size=6.8
line 284 54 330 48 thin
dot 284.0 54
text 333 45.4 "knee" left size=6.8
line 259 28 330 32 thin
dot 259.0 28
text 333 29.4 "elevating screw" left size=6.8
line 300 14 330 16 thin
dot 300.0 14
text 333 13.4 "base" left size=6.8
line 148 70 112 70 thin
dot 148.0 70
text 109 67.4 "column" right size=6.8
:::

The base, column, knee, saddle and table are the same as in the horizontal machine. The difference is the **vertical spindle head** on top of the column. The spindle is at right angles to the table and can be fed downwards. In many machines the head can be **swivelled** for angular surfaces. It uses **end mills, face mills and slot drills** for flat faces, slots, pockets and keyways.

| Horizontal milling machine | Vertical milling machine |
|---|---|
| Spindle is horizontal and parallel to the table | Spindle is vertical and at right angles to the table |
| Cutter is mounted on an arbor | Cutter is held directly in the spindle |
| Slab milling, slots, gear cutting, gang milling | Face milling, end milling, pockets, keyways, drilling |
| Cut is hard to see | Cut is easy to see |

## 2.1.5 Milling cutter nomenclature

:::fig Nomenclature of a plain milling cutter
type: draw
size: 460 130.4
circle 150 59 52 dash
circle 150 59 34.3 dash
poly 140.7 110.2 133.2 106.5 128.9 88.6 126.9 84.3 122.7 83 110 92.2 106.6 84.6 114.8 68.1 116 63.5 113.6 59.8 98 58.7 100.3 50.7 117.2 43.3 121 40.6 121.6 36.2 110.3 25.4 117.3 20.7 134.9 25.9 139.6 26.3 142.9 23.3 141.3 7.7 149.5 8.6 159.7 23.9 163.1 27.3 167.5 27.1 176.2 14.1 182 20.1 180 38.4 180.4 43.1 183.9 45.8 199 41.5 199.6 49.8 186.2 62.5 183.5 66.4 184.5 70.7 198.8 77.1 193.9 83.8 175.5 85 170.9 86.2 168.9 90.1 175.8 104.2 167.7 106.2 152.8 95.3 148.6 93.3 144.5 95 thin fill=blue
circle 150.0 59 14.0 thin fill=white
poly 147 71.5 153 71.5 153 76.5 147 76.5 thin fill=white
line 175.8 104.2 244 109 thin
dot 175.8 104.2
text 247 106.4 "cutting edge" left size=6.8
line 171.3 105.6 244 121 thin
dot 171.3 105.6
text 247 118.4 "land" left size=6.8
line 172.2 96.6 244 95 thin
dot 172.2 96.6
text 247 92.4 "face (rake face)" left size=6.8
line 177.3 91.7 244 75 thin
dot 177.3 91.7
text 247 72.4 "gash" left size=6.8
line 171.1 86.4 244 55 thin
dot 171.1 86.4
text 247 52.4 "fillet" left size=6.8
line 189.8 25.6 244 17 thin
dot 189.8 25.6
text 247 14.4 "outside diameter" left size=6.8
line 182.3 47.3 244 35 thin
dot 182.3 47.3
text 247 32.4 "root diameter" left size=6.8
line 150 75 70 113 thin
dot 150.0 75
text 67 110.4 "keyway" right size=6.8
line 124 63 70 63 thin
dot 124.0 63
text 67 60.4 "body" right size=6.8
poly 368 91 352 87 326 47 326 33 390 33 384 43 thin fill=cream
line 368 91 368 27 dash
line 332 91 392 91 dash
pline 368.0 51 368.9 51 369.8 51 370.8 51.1 371.7 51.2 372.6 51.3 373.5 51.4 374.4 51.5 375.3 51.7 376.2 51.8 377.1 52 378.0 52.3 378.9 52.5 379.8 52.8 380.6 53 thin
text 398 48.4 "rake angle" left size=6.8
line 375 52 396 51 thin
pline 352.4 91 352.4 90.7 352.4 90.5 352.4 90.2 352.4 89.9 352.5 89.6 352.5 89.4 352.5 89.1 352.6 88.8 352.6 88.6 352.6 88.3 352.7 88 352.7 87.8 352.8 87.5 352.9 87.2 thin
line 353 89 342 103 thin
text 340 104.4 "relief angle" center size=6.8
pline 346.7 85.7 347.4 83.2 348.5 80.9 349.8 78.7 351.4 76.6 353.2 74.8 355.2 73.1 357.3 71.8 359.7 70.6 362.1 69.8 364.6 69.3 367.2 69 369.8 69.1 372.3 69.4 374.8 70.1 thin
text 349 52.4 "lip angle" center size=6.8
text 364 16.4 "one tooth" center bold size=7
:::

- **Body:** the part of the cutter left after leaving out the teeth.
- **Face:** the front surface of the tooth, on which the chip slides.
- **Cutting edge:** the intersection of the face and the land.
- **Land:** the narrow surface just behind the cutting edge.
- **Gash (flute):** the space between two teeth, where the chip collects.
- **Fillet:** the curved surface at the bottom of the gash.
- **Outside diameter:** diameter of the circle through the cutting edges.
- **Root diameter:** diameter of the circle through the bottoms of the fillets.
- **Rake angle:** angle between the face and the radius drawn to the cutting edge.
- **Relief angle:** angle between the land and the tangent to the outside circle.
- **Lip angle:** angle between the face and the land.

**Types of cutters:** plain (slab) milling cutter, side and face cutter, slitting saw, angle cutter, form (convex, concave, gear) cutter, end mill, face mill, T-slot cutter, and Woodruff key cutter.

## 2.1.6 Milling operations

:::fig Milling operations
type: draw
size: 460 175.6
poly 18 109.6 102 109.6 102 125.6 18 125.6 thin fill=grey
poly 30 125.6 90 125.6 90 153.6 30 153.6 thin fill=blue
poly 14 137.1 106 137.1 106 142.1 14 142.1 thin fill=cream
poly 30 125.6 90 125.6 90 153.6 30 153.6 thin fill=blue
line 34 125.6 42 153.6 cons
line 45 125.6 53 153.6 cons
line 56 125.6 64 153.6 cons
line 67 125.6 75 153.6 cons
line 78 125.6 86 153.6 cons
text 60 93 "slab milling" center bold size=7
poly 130 109.6 214 109.6 214 125.6 130 125.6 thin fill=grey
poly 147 125.6 197 125.6 197 133.6 147 133.6 thin fill=cream
poly 147 133.6 197 133.6 197 143.6 147 143.6 thin fill=blue
poly 165 143.6 179 143.6 179 159.6 165 159.6 thin fill=blue
text 172 93 "face milling" center bold size=7
poly 242 109.6 326 109.6 326 125.6 242 125.6 thin fill=grey
poly 236 137.1 332 137.1 332 142.1 236 142.1 thin fill=cream
poly 254 116.6 264 116.6 264 162.6 254 162.6 thin fill=blue
poly 304 116.6 314 116.6 314 162.6 304 162.6 thin fill=blue
poly 265 117.6 303 117.6 303 135.6 265 135.6 thin fill=grey
text 284 93 "straddle milling" center bold size=7
poly 354 109.6 438 109.6 438 125.6 414 125.6 414 117.6 398 117.6 398 129.6 374 129.6 374 121.6 354 121.6 thin fill=grey
poly 348 141.1 444 141.1 444 146.1 348 146.1 thin fill=cream
poly 414.5 125.6 437.5 125.6 437.5 161.6 414.5 161.6 thin fill=blue
poly 398 117.6 414 117.6 414 169.6 398 169.6 thin fill=pink
poly 374.5 129.6 397.5 129.6 397.5 157.6 374.5 157.6 thin fill=blue
poly 354.5 121.6 373.5 121.6 373.5 165.6 354.5 165.6 thin fill=pink
text 396 93 "gang milling" center bold size=7
poly 18 23.6 102 23.6 102 45.6 68 45.6 68 31.6 52 31.6 52 45.6 18 45.6 thin fill=grey
poly 52.5 31.6 67.5 31.6 67.5 63.6 52.5 63.6 thin fill=blue
poly 55.5 62.6 64.5 62.6 64.5 76.6 55.5 76.6 thin fill=cream
text 60 7 "end milling (slot)" center bold size=7
poly 130 23.6 214 23.6 214 45.6 187 45.6 172 30.6 157 45.6 130 45.6 thin fill=grey
poly 172 30.6 187 45.6 187 61.6 172 76.6 157 61.6 157 45.6 thin fill=blue
poly 124 51.1 220 51.1 220 56.1 124 56.1 thin fill=cream
text 172 7 "angular milling" center bold size=7
poly 242 23.6 326 23.6 326 47.6 301 47.6 300.4 43.2 298.7 39.1 296 35.6 292.5 32.9 288.4 31.2 284 30.6 279.6 31.2 275.5 32.9 272 35.6 269.3 39.1 267.6 43.2 267 47.6 242 47.6 thin fill=grey
circle 284.0 47.6 16.5 thin fill=blue
poly 236 45.1 332 45.1 332 50.1 236 50.1 thin fill=cream
text 284 7 "form milling" center bold size=7
poly 354 23.6 438 23.6 438 49.6 403 49.6 403 38.6 413 38.6 413 28.6 379 28.6 379 38.6 389 38.6 389 49.6 354 49.6 thin fill=grey
poly 380 29.4 412 29.4 412 37.8 380 37.8 thin fill=blue
poly 392 38.1 400 38.1 400 71.1 392 71.1 thin fill=cream
text 396 7 "T-slot milling" center bold size=7
:::

- **Plain (slab) milling:** a flat surface parallel to the axis of the cutter.
- **Face milling:** a flat surface at right angles to the axis of the cutter.
- **Side milling:** a vertical face on the side of the work, with a side cutter.
- **Straddle milling:** two side cutters on one arbor mill two parallel faces at the same time.
- **Gang milling:** several different cutters on one arbor mill several surfaces in one pass.
- **Slot and saw milling:** narrow slots and cutting-off.
- **Angular milling:** V-grooves and dovetails.
- **Form milling:** curved profiles with a formed cutter.
- **End milling:** slots, keyways, pockets and profiles with an end mill.
- **T-slot milling:** a plain slot is milled first, and then the wide part with a T-slot cutter.
- **Gear cutting and helical milling:** with a dividing head.

## 2.1.7 Machining time in milling

**Table feed:** f_{m} = f_{t} Z N mm/min, where f_{t} = feed per tooth (mm), Z = number of teeth, N = rpm.

**Time for one pass:** T = (L + A + O)/f_{m}, where L = length of the work, A = approach and O = over-travel.

The approach is the distance the cutter must move before it cuts the full depth or width.

:::fig Approach A of the cutter
type: draw
size: 460 139
poly 80.5 50.6 80.5 37.6 80.5 25.6 6.5 25.6 6.5 50.6 thin fill=grey
circle 110.0 77.6 40.0 thin fill=blue
circle 110.0 77.6 8.0 thin fill=white
poly 80.5 50.6 6.5 50.6 6.5 25.6 80.5 25.6 thin fill=grey
line 110 77.6 110 13.6 dash
line 80.5 25.6 80.5 13.6 thin
dim 80.5 18.6 110.0 18.6 ""
text 95.2 7 "A" center bold size=7.4
dim 20.5 37.6 20.5 50.6 ""
text 26.5 41 "d" left italic size=7.2
line 6.5 37.6 130 37.6 dash
text 110 91 "D" center italic size=7.4
text 90 127 "plain milling (side view)" center bold size=7.2
poly 222 49.6 292 49.6 292 93.6 222 93.6 thin fill=grey
circle 330.0 71.6 38.0 thin fill=blue
line 299 49.6 299 19.6 dash
line 292 49.6 292 19.6 dash
dim 292.0 24.6 299.0 24.6 ""
text 295.5 13 "A" center bold size=7.4
dim 232.0 49.6 232.0 93.6 ""
text 238 69 "w" left italic size=7.2
text 330 77 "D" center italic size=7.4
line 216 71.6 376 71.6 center
text 310 127 "face milling (top view)" center bold size=7.2
line 292 93.6 299 93.6 dash
line 292 49.6 299 49.6 dash
:::

- **Plain milling:** A = √[d(D − d)], with D = cutter diameter and d = depth of cut.
- **Face milling (cutter centred on the work):** A = ½[D − √(D^{2} − w^{2})], with w = width of the work.

:::note Example 1 (plain milling)
A plain milling cutter of 80 mm diameter with 8 teeth runs at 100 rpm. The feed is 0.1 mm per tooth and the depth of cut 5 mm. The work is 200 mm long. Take an over-travel of 5 mm. Find the cutting speed and the time.
V = π × 80 × 100/1000 = **25.1 m/min**.
f_{m} = 0.1 × 8 × 100 = 80 mm/min.
A = √[5(80 − 5)] = √375 = 19.4 mm.
T = (200 + 19.4 + 5)/80 = **2.80 min**.
:::

:::note Example 2 (face milling)
A face mill of 100 mm diameter with 10 teeth runs at 150 rpm. The feed is 0.12 mm per tooth. The work is 300 mm long and 60 mm wide, and the over-travel is 5 mm. Find the time for one pass.
f_{m} = 0.12 × 10 × 150 = 180 mm/min.
A = ½[100 − √(100^{2} − 60^{2})] = ½(100 − 80) = 10 mm.
T = (300 + 10 + 5)/180 = **1.75 min**.
:::

# 2.2 Indexing

**Indexing** is the operation of dividing the circumference of a work into a number of **equal parts**. It is done with a **dividing head (indexing head)** fixed on the milling machine table.

**Need for indexing:** gears, splines, ratchets, squares, hexagons, reamers, milling cutters and graduated dials all need cuts at **exactly equal spacing**. Marking by hand is slow and not accurate.

## 2.2.1 The dividing head

:::fig Working of the dividing head: 40 turns of the crank give one turn of the work
type: draw
size: 460 157.6
circle 130.0 105.6 46.0 thin fill=cream
poly 170.3 98.1 174.1 101.6 176 105.6 171 106.8 170.9 108.8 173.6 113.1 174.4 117.5 169.3 117.4 168.6 119.3 170.2 124.1 169.8 128.6 164.9 127.2 163.8 128.8 164 133.9 162.5 138.1 158.1 135.4 156.6 136.8 155.5 141.7 153 145.4 149.4 141.7 147.7 142.6 145.3 147.1 141.9 150 139.4 145.5 137.5 145.9 134 149.7 130 151.6 128.8 146.6 126.8 146.5 122.5 149.2 118.1 150 118.2 144.9 116.3 144.2 111.5 145.8 107 145.4 108.4 140.5 106.8 139.4 101.7 139.6 97.5 138.1 100.2 133.7 98.8 132.2 93.9 131.1 90.2 128.6 93.9 125 93 123.3 88.5 120.9 85.6 117.5 90.1 115 89.7 113.1 85.9 109.6 84 105.6 89 104.4 89.1 102.4 86.4 98.1 85.6 93.7 90.7 93.8 91.4 91.9 89.8 87.1 90.2 82.6 95.1 84 96.2 82.4 96 77.3 97.5 73.1 101.9 75.8 103.4 74.4 104.5 69.5 107 65.8 110.6 69.5 112.3 68.6 114.7 64.1 118.1 61.2 120.6 65.7 122.5 65.3 126 61.5 130 59.6 131.2 64.6 133.2 64.7 137.5 62 141.9 61.2 141.8 66.3 143.7 67 148.5 65.4 153 65.8 151.6 70.7 153.2 71.8 158.3 71.6 162.5 73.1 159.8 77.5 161.2 79 166.1 80.1 169.8 82.6 166.1 86.2 167 87.9 171.5 90.3 174.4 93.7 169.9 96.2 thin fill=cream
circle 130.0 105.6 14.0 thin fill=pink
text 130 103 "work" center size=6.4
text 130 129 "worm wheel" center size=7
text 130 137 "" center size=6
text 130 75 "40 teeth" center size=7
poly 100 48.1 318 48.1 318 55.1 100 55.1 thin fill=grey
poly 104 45.6 156 45.6 156 59.6 104 59.6 thin fill=blue
line 107 45.6 111 59.6 thin
line 113.4 45.6 117.4 59.6 thin
line 119.8 45.6 123.8 59.6 thin
line 126.2 45.6 130.2 59.6 thin
line 132.6 45.6 136.6 59.6 thin
line 139 45.6 143 59.6 thin
line 145.4 45.6 149.4 59.6 thin
line 151.8 45.6 155.8 59.6 thin
poly 287.5 12.6 296.5 12.6 296.5 90.6 287.5 90.6 thin fill=lav
poly 317 45.6 323 45.6 323 93.6 317 93.6 thin fill=blue
poly 321 86.6 339 86.6 339 92.6 321 92.6 thin fill=cream
poly 296 87.6 316 87.6 316 91.6 296 91.6 thin fill=pink
line 130 49.6 74 27.6 thin
dot 130.0 49.6
text 71 25 "single-start worm" right size=6.8
line 220 51.6 214 25.6 thin
dot 220.0 51.6
text 214 18 "crank shaft" center size=6.8
line 292 75.6 268 109.6 thin
dot 292.0 75.6
text 268 112 "index plate" center size=6.8
line 320 81.6 356 101.6 thin
dot 320.0 81.6
text 359 99 "crank" left size=6.8
line 336 86.6 345 59.6 thin
dot 336.0 86.6
text 348 57 "handle" left size=6.8
line 300 89.6 330 121.6 thin
dot 300.0 89.6
text 333 119 "pin in a hole of the plate" left size=6.8
circle 418.0 55.6 36.0 thin fill=lav
circle 449.0 55.6 1 thin
circle 447.9 63.6 1 thin
circle 444.8 71.1 1 thin
circle 439.9 77.5 1 thin
circle 433.5 82.4 1 thin
circle 426.0 85.5 1 thin
circle 418.0 86.6 1 thin
circle 410.0 85.5 1 thin
circle 402.5 82.4 1 thin
circle 396.1 77.5 1 thin
circle 391.2 71.1 1 thin
circle 388.1 63.6 1 thin
circle 387.0 55.6 1 thin
circle 388.1 47.6 1 thin
circle 391.2 40.1 1 thin
circle 396.1 33.7 1 thin
circle 402.5 28.8 1 thin
circle 410.0 25.7 1 thin
circle 418.0 24.6 1 thin
circle 426.0 25.7 1 thin
circle 433.5 28.8 1 thin
circle 439.9 33.7 1 thin
circle 444.8 40.1 1 thin
circle 447.9 47.6 1 thin
circle 443.0 55.6 1 thin
circle 441.5 64.2 1 thin
circle 437.2 71.7 1 thin
circle 430.5 77.3 1 thin
circle 422.3 80.2 1 thin
circle 413.7 80.2 1 thin
circle 405.5 77.3 1 thin
circle 398.8 71.7 1 thin
circle 394.5 64.2 1 thin
circle 393.0 55.6 1 thin
circle 394.5 47 1 thin
circle 398.8 39.5 1 thin
circle 405.5 33.9 1 thin
circle 413.7 31 1 thin
circle 422.3 31 1 thin
circle 430.5 33.9 1 thin
circle 437.2 39.5 1 thin
circle 441.5 47 1 thin
circle 437.0 55.6 1 thin
circle 434.5 65.1 1 thin
circle 427.5 72.1 1 thin
circle 418.0 74.6 1 thin
circle 408.5 72.1 1 thin
circle 401.5 65.1 1 thin
circle 399.0 55.6 1 thin
circle 401.5 46.1 1 thin
circle 408.5 39.1 1 thin
circle 418.0 36.6 1 thin
circle 427.5 39.1 1 thin
circle 434.5 46.1 1 thin
poly 418 55.6 416.7 59.4 411.8 90 416.3 90.6 thin fill=cream
poly 418 55.6 421.5 57.5 449.5 70.8 447.3 74.8 thin fill=cream
text 418 7 "plate and sector arms" center size=6.8
:::

The work is held in the dividing head spindle. A **worm wheel with 40 teeth** is fixed on this spindle and meshes with a **single-start worm** on the crank shaft. Therefore **40 turns of the crank give one turn of the work**. For N divisions,

**Crank movement = 40/N turns**

The fraction of a turn is measured on an **index plate** that has circles of equally spaced holes. A pin on the crank fits in the holes, and the two **sector arms** are set to the wanted number of holes, so that they need not be counted each time.

**Brown and Sharpe index plates**

| Plate | Hole circles |
|---|---|
| No. 1 | 15, 16, 17, 18, 19, 20 |
| No. 2 | 21, 23, 27, 29, 31, 33 |
| No. 3 | 37, 39, 41, 43, 47, 49 |

**Methods of indexing**

- **Direct (rapid) indexing:** the worm is disengaged and the spindle is turned by hand. A plate with **24 holes** on the spindle allows 2, 3, 4, 6, 8, 12 and 24 divisions.
- **Simple (plain) indexing:** uses the worm and one hole circle.
- **Compound indexing:** uses two hole circles of the same plate.
- **Differential indexing:** the plate itself is turned by gears.
- **Angular indexing:** the work is turned through a given angle.

## 2.2.2 Simple indexing

The plate is locked and the crank is turned by 40/N. If 40/N has a fraction, its denominator is changed to one of the hole circles.

:::note Example 3 (simple indexing for 28 divisions)
40/28 = 1 12/28 = 1 3/7 = 1 (3 × 3)/(7 × 3) = 1 9/21.
**One complete turn and 9 holes on the 21-hole circle** (plate 2).
:::

:::note Example 4 (simple indexing for 65 divisions)
40/65 = 8/13 = (8 × 3)/(13 × 3) = 24/39.
**24 holes on the 39-hole circle** (plate 3).
:::

:::note Example 5 (hexagon and 36 divisions)
**Hexagon:** 40/6 = 6 4/6 = 6 2/3 = 6 12/18: **6 turns and 12 holes on the 18-hole circle**.
**36 divisions:** 40/36 = 1 1/9 = 1 2/18: **1 turn and 2 holes on the 18-hole circle**.
:::

## 2.2.3 Angular indexing

40 turns of the crank turn the work by 360°, so one turn gives **9°**.

**Crank movement = angle in degrees/9**

:::note Example 6 (angular indexing)
Index the work through 38°.
38/9 = 4 2/9 = 4 4/18: **4 turns and 4 holes on the 18-hole circle**.
:::

## 2.2.4 Compound indexing

It is used when no hole circle suits simple indexing. The indexing is done in **two steps**:

1. The crank is moved by n_{1} holes on a circle of N_{1} holes, with the plate locked.
2. The plate and the crank together are moved by n_{2} holes on another circle of N_{2} holes of the **same plate**, in the same or in the opposite direction.

**40/N = n_{1}/N_{1} ± n_{2}/N_{2}**

(+ for the same direction, − for opposite directions)

**How to find the circles**

1. Choose two circles of the same plate and take the difference of their holes.
2. Write the fraction: N × (difference of the circles) in the numerator, and 40 × (first circle) × (second circle) in the denominator.
3. If the numerator cancels to **1**, the circles are suitable. The fraction is then 1/x.
4. The movement is x/N_{1} − x/N_{2}. Leave out the whole turns, which cancel.

:::note Example 7 (compound indexing for 69 divisions)
Take the 23-hole and 33-hole circles (plate 2). The difference is 10.
(69 × 10)/(40 × 23 × 33) = (3 × 23 × 10)/(40 × 23 × 33) = 30/1320 = **1/44**. The numerator is 1, so the circles suit.
Movement = 44/23 − 44/33 = 1 21/23 − 1 11/33 = **21/23 − 11/33**.
Move the crank **21 holes on the 23 circle forwards**, then the plate and crank **11 holes on the 33 circle backwards**.
**Check:** 21/23 − 1/3 = (63 − 23)/69 = 40/69.
:::

:::note Example 8 (compound indexing for 87 divisions)
Take the 29-hole and 33-hole circles (plate 2). The difference is 4.
(87 × 4)/(40 × 29 × 33) = 348/38280 = **1/110**.
Movement = 110/29 − 110/33 = 3 23/29 − 3 11/33 = **23/29 − 11/33**.
**Check:** 23/29 − 1/3 = (69 − 29)/87 = 40/87.
:::

Compound indexing is slow and mistakes are easy, so differential indexing is preferred.

## 2.2.5 Differential indexing

The index plate is unlocked and connected to the spindle by a **gear train**. When the crank is turned, the spindle turns, and the gears turn the plate a little **forwards or backwards**. The real movement of the crank is therefore a little more or less than the movement read on the plate.

**Procedure**

1. Choose a number **A** close to N, for which simple indexing is possible.
2. **Crank movement = 40/A** (on a hole circle).
3. **Gear ratio = Driver/Driven = (gear on spindle)/(gear on worm shaft) = (A − N) × 40/A**
4. If (A − N) is **positive**, the plate must turn in the **same direction** as the crank: one idler in a simple train, none in a compound train.
5. If it is **negative**, the plate turns in the **opposite direction**: two idlers in a simple train, one in a compound train.

**Change gears supplied:** 24 (two), 28, 32, 40, 44, 48, 56, 64, 72, 86 and 100 teeth.

:::note Example 9 (differential indexing for 59 divisions)
Let A = 60.
Crank movement = 40/60 = 2/3 = **12/18**: 12 holes on the 18-hole circle.
Gear ratio = (60 − 59) × 40/60 = 2/3 = **32/48**. Driver (spindle) 32 teeth, driven (worm shaft) 48 teeth.
The ratio is positive: the plate turns in the same direction as the crank, so **one idler** is used.
:::

:::note Example 10 (differential indexing for 71 divisions)
Let A = 70.
Crank movement = 40/70 = 4/7 = **12/21**: 12 holes on the 21-hole circle.
Gear ratio = (70 − 71) × 40/70 = −4/7 = **−32/56**. Driver 32 teeth, driven 56 teeth.
The ratio is negative: the plate turns opposite to the crank, so **two idlers** are used.
:::

:::note Example 11 (differential indexing for 97 divisions)
Let A = 100.
Crank movement = 40/100 = 2/5 = **8/20**: 8 holes on the 20-hole circle.
Gear ratio = (100 − 97) × 40/100 = 6/5 = **48/40**. Driver 48 teeth, driven 40 teeth, one idler.
:::

# 2.3 Shaping, Slotting and Planing Machines

These three machines use a **single-point tool** and a **straight reciprocating motion**. Metal is cut only in one stroke. The other stroke is idle, so it is made faster by a **quick return mechanism**.

## 2.3.1 Shaper

In a **shaper** the **tool reciprocates** and the work is fed. Its main parts are the base, column, **ram** (carries the tool head), table, cross rail, saddle, and tool head with the **clapper box**, which lifts the tool on the return stroke so that it does not rub.

**Crank and slotted lever quick return mechanism**

:::fig Crank and slotted lever quick return mechanism of a shaper
type: draw
size: 460 229.4
poly 130 7 170 7 170 17 130 17 thin fill=grey
circle 150 101 26 dash
circle 150.0 101 40.0 thin
line 150 19 102.4 161.3 dash
line 150 19 197.6 161.3 dash
poly 144 19.7 161.4 168.7 173.3 167.3 156 18.3 thin fill=blue
poly 152.5 63 162.4 148.4 167.6 147.8 157.7 62.4 thin fill=white
poly 156.9 117.5 158.5 131.4 167.5 130.4 165.9 116.5 thin fill=pink
circle 150.0 19 4.0 thin fill=white
circle 150.0 101 3.0 thin fill=white
line 150 101 162.2 124 red
circle 162.2 124 2.4 thin fill=white
line 167.3 168 201.3 185 navy
circle 167.3 168 2.4 thin fill=white
poly 105 185.5 295 185.5 295 198.5 105 198.5 thin fill=green
circle 201.3 185 2.4 thin fill=white
poly 293 168 307 168 307 198 293 198 thin fill=cream
poly 296 168 304 168 298 156 thin fill=blue
pline 107.4 81.1 106.2 83.8 105.3 86.6 104.5 89.4 103.8 92.3 103.4 95.2 103.1 98.1 103.0 101 103.1 103.9 103.4 106.8 103.8 109.7 104.5 112.6 105.3 115.4 106.2 118.2 107.4 120.9 red
arrow 103.9 110 107.4 120.9 red
line 170 192 110 215 thin
dot 170.0 192
text 110 217.4 "ram" center size=6.8
line 300 187 326 209 thin
dot 300.0 187
text 329 206.4 "tool head" left size=6.8
line 184.3 176.5 242 160 thin
dot 184.3 176.5
text 245 157.4 "link" left size=6.8
line 153.5 48.8 210 41 thin
dot 153.5 48.8
text 213 38.4 "rocker arm (slotted lever)" left size=6.8
line 162.2 124 226 121 thin
dot 162.2 124
text 229 118.4 "crank pin and sliding block" left size=6.8
line 187 87 226 91 thin
dot 187.0 87
text 229 88.4 "bull gear" left size=6.8
line 150 19 210 17 thin
dot 150.0 19
text 213 14.4 "fixed pivot" left size=6.8
circle 372 87 36 thin
line 372 87 404.4 71.3 navy
line 372 87 339.6 71.3 navy
pline 408.9 69.2 412.5 80.4 412.7 92.2 409.5 103.6 403.2 113.6 394.4 121.4 383.7 126.3 372.0 128 360.3 126.3 349.6 121.4 340.8 113.6 334.5 103.6 331.3 92.2 331.5 80.4 335.1 69.2 red
pline 335.1 69.2 338.4 63.5 342.6 58.5 347.5 54.1 353.1 50.6 359.1 48.1 365.5 46.5 372.0 46 378.5 46.5 384.9 48.1 390.9 50.6 396.5 54.1 401.4 58.5 405.6 63.5 408.9 69.2 gold
text 372 98.4 "cutting" center size=7
text 372 66.4 "return" center size=7
text 372 28.4 "angles turned by the crank" center italic size=6.8
:::

The motor drives the **bull gear** at a constant speed. A **crank pin** on the bull gear carries a sliding block that moves in the slot of the **rocker arm (slotted lever)**. The lower end of the rocker arm is pivoted, and the upper end is connected to the ram by a link. As the gear turns, the arm swings from side to side and the ram moves forwards and backwards.

The crank pin turns through the larger angle **θ_{c}** during the cutting stroke and the smaller angle **θ_{r}** during the return stroke. Since the speed of the gear is constant,

**Time of cutting stroke/Time of return stroke = θ_{c}/θ_{r} = (360° − θ_{r})/θ_{r}**

The usual ratio lies between 3 : 2 and 2 : 1. The **stroke length** is changed by moving the crank pin nearer to or farther from the centre of the bull gear. The **position of the stroke** is changed by shifting the clamp between the link and the ram.

:::note Example 12 (quick return ratio)
In a shaper the crank radius is 100 mm and the distance between the crank centre and the pivot of the rocker arm is 400 mm. Find the ratio of the cutting time to the return time.
At the ends of the stroke the arm is a tangent to the crank circle, so cos(θ_{r}/2) = 100/400 = 0.25 and θ_{r}/2 = 75.52°.
θ_{r} = 151.04° and θ_{c} = 360 − 151.04 = 208.96°.
Ratio = 208.96/151.04 = **1.38**.
:::

**Hydraulic drive.** A constant-speed pump sends oil to a cylinder whose piston rod is fixed to the ram. In the cutting stroke the oil pushes the **full piston area**. In the return stroke it pushes the smaller **piston-rod side**, so the ram returns faster. The cutting speed is nearly uniform, the motion is smooth, and overload is safe because of a relief valve.

## 2.3.2 Slotter

A **slotter** is a **vertical shaper**. The ram moves **up and down**, and the tool cuts on the downward stroke. The work is held on a **rotary table** that can move lengthwise, crosswise and round. Slotters are used for **internal keyways, splines, internal gears, dies** and other shapes inside holes.

:::fig Slotter (side view): the ram moves vertically
type: draw
size: 460 173
poly 85 7 255 7 255 21 85 21 thin fill=grey
poly 90 21 130 21 130 167 90 167 thin fill=blue
poly 110 167 214 167 214 130 130 120 110 120 thin fill=blue
poly 197 75 213 75 213 153 197 153 thin fill=green
poly 201 59 209 59 209 77 201 77 thin fill=cream
poly 201 59 209 59 209 49 203 52 thin fill=pink
poly 150 20 260 20 260 28 150 28 thin fill=cream
poly 160 28 250 28 250 36 160 36 thin fill=cream
poly 168 36 242 36 242 44 168 44 thin fill=lav
poly 178 44 197 44 197 58 178 58 thin fill=grey
poly 213 44 232 44 232 58 213 58 thin fill=grey
dim 224.0 88 224.0 142 ""
line 207 142 262 152 thin
dot 207.0 142
text 265 149.4 "ram (moves up and down)" left size=6.8
text 232 111.4 "stroke" left size=6.6
line 206 68 262 90 thin
dot 206.0 68
text 265 87.4 "tool" left size=6.8
line 228 52 262 72 thin
dot 228.0 52
text 265 69.4 "work with a hole" left size=6.8
line 238 40 262 54 thin
dot 238.0 40
text 265 51.4 "rotary table" left size=6.8
line 245 32 262 36 thin
dot 245.0 32
text 265 33.4 "cross slide and saddle" left size=6.8
line 248 14 262 16 thin
dot 248.0 14
text 265 13.4 "base" left size=6.8
line 100 102 72 106 thin
dot 100.0 102
text 69 103.4 "column" right size=6.8
:::

**Driving mechanisms:** (1) **Whitworth quick return mechanism**, (2) crank and slotted lever, (3) hydraulic drive, (4) variable-speed electric drive.

In the **Whitworth mechanism**, a bull gear turns at uniform speed about a fixed centre O. A pin on the gear slides in a slotted plate that turns about another fixed centre C, a little away from O. Because of this offset the slotted plate turns quickly in one half of the turn and slowly in the other. A connecting rod joins the plate to the ram, which cuts slowly and returns quickly.

## 2.3.3 Planer

In a **planer** the **work reciprocates** on a long table, and the tool is fed across the work after every stroke. It is used for **large, heavy** jobs such as machine beds and guideways. Main parts: bed, table, two housings (columns), cross rail and tool heads.

**Open and cross belt drive**

:::fig Open and cross belt drive of a planer (cutting stroke: open belt on the fast pulley)
type: draw
size: 460 137.6
poly 55 107.1 325 107.1 325 112.1 55 112.1 thin fill=grey
poly 55 29.1 325 29.1 325 34.1 55 34.1 thin fill=grey
poly 38 96.6 62 96.6 62 122.6 38 122.6 thin fill=blue
text 50 107 "motor" center size=6.4
poly 105 98.6 171 98.6 171 120.6 105 120.6 thin fill=cream
poly 183 87.6 249 87.6 249 131.6 183 131.6 thin fill=pink
poly 124 11.6 158 11.6 158 51.6 124 51.6 thin fill=white
poly 160 11.6 194 11.6 194 51.6 160 51.6 thin fill=green
poly 196 11.6 230 11.6 230 51.6 196 51.6 thin fill=white
poly 170 51.6 182 51.6 166 98.6 154 98.6 thin fill=blue
poly 207 51.6 219 51.6 232 87.6 220 87.6 thin fill=grey
line 207 51.6 232 87.6 thin
line 219 51.6 220 87.6 thin
text 141 29 "loose" center size=6.6
text 177 29 "fast" center bold size=6.8
text 213 29 "loose" center size=6.6
text 104 125 "small pulley" center size=6.8
text 286 125 "large pulley" center size=6.8
line 168 69.6 118 77.6 thin
dot 168.0 69.6
text 115 75 "open belt" right size=6.8
line 218 67.6 262 75.6 thin
dot 218.0 67.6
text 265 73 "crossed belt" left size=6.8
poly 311 18.6 325 18.6 325 44.6 311 44.6 thin fill=cream
line 318 25.6 330 9.6 thin
dot 318.0 25.6
text 333 7 "gears to the table rack" left size=6.8
poly 355 99.6 445 99.6 445 119.6 355 119.6 thin fill=green
text 400 107.1 "table" center size=7
poly 370 79.6 430 79.6 430 91.6 370 91.6 thin fill=lav
text 400 83.2 "lever" center size=6.6
arrow 400 99.6 400 91.6 navy
text 400 125 "trip dogs move the lever" center size=6.6
text 400 68 "which shifts both belts" center size=6.6
:::

The table has a **rack** under it, driven by gears from a shaft. On this shaft there are loose and fast pulleys. The motor (counter) shaft carries a **small pulley with an open belt** and a **large pulley with a crossed belt**.

- In the **cutting stroke**, the open belt is on the fast pulley. The driving pulley is small, so the speed is low.
- At the end of the stroke, a **trip dog** on the table strikes a lever, which shifts both belts. The crossed belt now comes on the fast pulley. It turns the shaft in the **opposite direction**, and since its driving pulley is large, the table returns **quickly**.

**Other drives:** reversible (Ward Leonard) electric motor drive, and hydraulic drive for smaller planers.

## 2.3.4 Operations on shaper, slotter and planer

| Machine | Operations |
|---|---|
| **Shaper** | Horizontal, vertical and angular flat surfaces; slots, grooves and keyways; V-blocks, dovetails; simple contours |
| **Slotter** | Internal and external keyways, splines, internal gears, square and hexagonal holes, punches and dies |
| **Planer** | Long flat surfaces, guideways, T-slots, V-grooves on beds; several small parts set in a row |

## 2.3.5 Difference between shaping and planing

| Shaper | Planer |
|---|---|
| Tool reciprocates and the work is fed | Work reciprocates and the tool is fed |
| Small and medium work | Large and heavy work |
| Light machine, takes less floor space | Heavy machine, takes much floor space |
| One tool cuts at a time | Several tools can cut at the same time |
| Smaller depth of cut and feed | Heavy cuts and larger feeds |
| Accuracy is lower, because the ram overhangs | Accuracy is higher, because the table is supported along its length |
| Quick return by crank and slotted lever | Quick return by belts, motor or hydraulic drive |
| Cheaper; easy to set the work | Costly; setting the work takes time |

## 2.3.6 Machining time in shaping

Let L = stroke length (with clearances) in mm, W = width of the work in mm, f = feed per double stroke in mm, V = cutting speed in m/min, and m = return time/cutting time.

Time for one double stroke = L(1 + m)/(1000 V) min

Number of double strokes = W/f

**T = L W (1 + m)/(1000 V f) min**

:::note Example 13 (shaping time)
A plate 150 mm wide is shaped with a stroke of 250 mm at a cutting speed of 20 m/min. The return stroke takes half the time of the cutting stroke and the feed is 0.5 mm per double stroke. Find the time.
Double strokes = 150/0.5 = 300.
Time of one double stroke = 250 × (1 + 0.5)/(1000 × 20) = 0.01875 min.
T = 300 × 0.01875 = **5.63 min**.
:::

# 2.4 Drilling

**Drilling** is the process of making a round hole in a solid work with a rotating tool, the **drill**, which is fed along its own axis.

## 2.4.1 Bench drilling machine

:::fig Bench and radial drilling machines
type: draw
size: 460 194
poly 50 24.6 134 24.6 134 34.6 50 34.6 thin fill=grey
poly 65.5 34.6 74.5 34.6 74.5 160.6 65.5 160.6 thin fill=cream
poly 67 73.6 129 73.6 129 81.6 67 81.6 thin fill=green
poly 57 128.6 127 128.6 127 154.6 57 154.6 thin fill=blue
poly 107.5 115.6 116.5 115.6 116.5 129.6 107.5 129.6 thin fill=grey
poly 110.5 98.6 113.5 98.6 113.5 116.6 110.5 116.6 thin fill=pink
line 110 99.6 114 114.6 cons
poly 102 155.6 122 155.6 122 169.6 102 169.6 thin fill=lav
poly 54 155.6 78 155.6 78 169.6 54 169.6 thin fill=lav
line 76 167.6 102 167.6 thin
line 76 158.6 102 158.6 thin
line 127 137.6 146 147.6 navy
poly 86 81.6 110 81.6 110 87.6 86 87.6 thin fill=lav
line 66 165.6 46 181.6 thin
dot 66.0 165.6
text 43 179 "motor" right size=6.8
line 112 165.6 140 181.6 thin
dot 112.0 165.6
text 143 179 "stepped pulleys" left size=6.8
line 140 144.6 158 151.6 thin
dot 140.0 144.6
text 161 149 "feed handle" left size=6.8
line 113 122.6 158 127.6 thin
dot 113.0 122.6
text 161 125 "spindle" left size=6.8
line 113 105.6 158 109.6 thin
dot 113.0 105.6
text 161 107 "drill" left size=6.8
line 108 85.6 158 91.6 thin
dot 108.0 85.6
text 161 89 "work" left size=6.8
line 122 77.6 158 75.6 thin
dot 122.0 77.6
text 161 73 "table" left size=6.8
line 70 57.6 44 59.6 thin
dot 70.0 57.6
text 41 57 "column" right size=6.8
line 126 29.6 158 33.6 thin
dot 126.0 29.6
text 161 31 "base" left size=6.8
text 100 7 "Bench drilling machine" center bold size=7.2
poly 255 23.6 445 23.6 445 35.6 255 35.6 thin fill=grey
poly 268 35.6 292 35.6 292 171.6 268 171.6 thin fill=cream
poly 266 131.6 428 137.6 428 155.6 266 161.6 thin fill=blue
poly 359 125.6 397 125.6 397 165.6 359 165.6 thin fill=green
poly 373 107.6 383 107.6 383 125.6 373 125.6 thin fill=grey
poly 375.5 88.6 380.5 88.6 380.5 108.6 375.5 108.6 thin fill=pink
line 376 89.6 380 107.6 cons
poly 355 35.6 421 35.6 421 87.6 355 87.6 thin fill=lav
text 388 59 "heavy work" center size=6.8
dim 254.0 119.6 254.0 161.6 ""
line 272 69.6 248 75.6 thin
dot 272.0 69.6
text 245 73 "column" right size=6.8
line 310 147.6 320 179.6 thin
dot 310.0 147.6
text 320 182 "radial arm" center size=6.8
line 380 159.6 390 179.6 thin
dot 380.0 159.6
text 390 182 "drill head" center size=6.8
line 378 115.6 408 119.6 thin
dot 378.0 115.6
text 411 117 "spindle" left size=6.8
line 420 29.6 432 43.6 thin
dot 420.0 29.6
text 435 41 "base" left size=6.8
text 350 7 "Radial drilling machine" center bold size=7.2
:::

The **bench (sensitive) drilling machine** is a small machine fixed on a bench. It drills holes up to about 15 mm in light work.

- **Base** with T-slots, bolted to the bench.
- **Column:** a round pillar that carries the table and the head.
- **Table:** can be raised, lowered and swung round the column.
- **Drill head:** contains the spindle and the feed rack and pinion.
- **Drive:** motor and **stepped (cone) pulleys** with a V-belt, giving 3 to 5 high speeds.
- **Feed handle:** the feed is by **hand only**. The operator can feel the cutting action, so the machine is called **sensitive**.

## 2.4.2 Radial drilling machine

It is used for **large and heavy work** that is hard to move. The drill is brought to the position of the hole.

- **Base:** large and heavy, with T-slots; it holds the work or a box table.
- **Column:** a strong cylinder at one end of the base.
- **Radial arm:** can be **raised and lowered** on the column by a motor and **swung** round it.
- **Drill head:** slides **along the arm**. It contains its own motor, the speed and feed gears and the spindle.

The three movements (arm up and down, arm round the column, head along the arm) bring the drill to any point without moving the work. In a **universal** radial drill the arm and the head can also be tilted for holes at an angle.

| Bench drilling machine | Radial drilling machine |
|---|---|
| Small holes, up to about 15 mm | Large holes, up to about 75 mm |
| Light work, moved by hand under the drill | Heavy work stays fixed; the drill is moved |
| Hand feed only | Hand and power feed |
| Belt and stepped pulleys, high speeds | Gearbox with many speeds and feeds |

## 2.4.3 Types of drills and drill nomenclature

**Types of drills:** flat (spade) drill, straight-fluted drill, **twist drill** (parallel shank or taper shank), centre drill, oil-hole drill, step drill, core drill (3 or 4 flutes, to enlarge cast holes), gun drill (deep holes), and carbide-tipped masonry drill.

:::fig Twist drill
type: draw
size: 460 114
poly 30 64.6 46 64.6 46 50.6 30 50.6 thin fill=cream
poly 46 69.6 140 72.6 140 42.6 46 45.6 thin fill=cream
poly 140 47.6 162 47.6 162 67.6 140 67.6 thin fill=cream
poly 162 72.6 346 72.6 355 57.6 346 42.6 162 42.6 thin fill=blue
poly 182 42.6 186.2 45.6 190.4 48.6 194.2 51.6 197.8 54.6 201 57.6 203.8 60.6 206.2 63.6 208.4 66.6 210.2 69.6 212 72.6 232 72.6 230.2 69.6 228.4 66.6 226.2 63.6 223.8 60.6 221 57.6 217.8 54.6 214.2 51.6 210.4 48.6 206.2 45.6 202 42.6 thin fill=white
pline 206.0 42.6 210.2 45.6 214.4 48.6 218.2 51.6 221.8 54.6 225.0 57.6 227.8 60.6 230.2 63.6 232.4 66.6 234.2 69.6 236.0 72.6 cons
poly 238 42.6 242.2 45.6 246.4 48.6 250.2 51.6 253.8 54.6 257 57.6 259.8 60.6 262.2 63.6 264.4 66.6 266.2 69.6 268 72.6 288 72.6 286.2 69.6 284.4 66.6 282.2 63.6 279.8 60.6 277 57.6 273.8 54.6 270.2 51.6 266.4 48.6 262.2 45.6 258 42.6 thin fill=white
pline 262.0 42.6 266.2 45.6 270.4 48.6 274.2 51.6 277.8 54.6 281.0 57.6 283.8 60.6 286.2 63.6 288.4 66.6 290.2 69.6 292.0 72.6 cons
poly 294 42.6 298.2 45.6 302.4 48.6 306.2 51.6 309.8 54.6 313 57.6 315.8 60.6 318.2 63.6 320.4 66.6 322.2 69.6 324 72.6 344 72.6 342.2 69.6 340.4 66.6 338.2 63.6 335.8 60.6 333 57.6 329.8 54.6 326.2 51.6 322.4 48.6 318.2 45.6 314 42.6 thin fill=white
pline 318.0 42.6 322.2 45.6 326.4 48.6 330.2 51.6 333.8 54.6 337.0 57.6 339.8 60.6 342.2 63.6 344.4 66.6 346.2 69.6 348.0 72.6 cons
line 24 57.6 364 57.6 center
line 38 62.6 34 91.6 thin
dot 38.0 62.6
text 34 94 "tang" center size=6.8
line 96 67.6 92 91.6 thin
dot 96.0 67.6
text 92 94 "taper shank" center size=6.8
line 151 65.6 151 91.6 thin
dot 151.0 65.6
text 151 94 "neck" center size=6.8
line 200 61.6 198 91.6 thin
dot 200.0 61.6
text 198 94 "flute" center size=6.8
line 240 70.6 252 91.6 thin
dot 240.0 70.6
text 252 94 "margin" center size=6.8
dim 162.0 33.6 355.0 33.6 ""
text 254 23 "body" center size=6.8
dim 30.0 33.6 140.0 33.6 ""
text 85 23 "shank" center size=6.8
pline 343.0 77.6 355.0 57.6 343.0 37.6 red
text 368 71 "point angle" center size=6.8
text 368 63 "118°" center size=6.8
circle 424.0 51.6 32.0 thin fill=blue
poly 419.7 54.1 392.3 56.1 392 51.6 392.3 47.1 393.2 42.8 394.8 38.6 396.9 34.6 399.5 31 402.6 27.8 414.2 44.7 thin fill=white
poly 428.3 49.1 455.7 47.1 456 51.6 455.7 56.1 454.8 60.4 453.2 64.6 451.1 68.6 448.5 72.2 445.4 75.4 433.8 58.5 thin fill=white
line 419.7 54.1 392.3 56.1 red
line 428.3 49.1 455.7 47.1 red
line 419.7 54.1 428.3 49.1 navy
line 404.3 55.1 390 95.6 thin
dot 404.3 55.1
text 390 98 "lip" center size=6.8
line 424 51.6 438 99.6 thin
dot 424.0 51.6
text 438 102 "chisel edge" center size=6.8
text 424 7 "end view" center italic size=6.8
:::

| Part or angle | Meaning |
|---|---|
| **Shank** | Part held in the machine: parallel (small drills) or Morse taper |
| **Tang** | Flat end of a taper shank; helps to drive the drill and to push it out of the sleeve |
| **Body and neck** | Fluted part; the neck is the reduced part between body and shank |
| **Flutes** | Two helical grooves; they form the cutting edges, carry the chips out and let the coolant in |
| **Margin (land)** | Narrow strip along the flute that guides the drill in the hole |
| **Web (core)** | Metal between the flutes; gives strength |
| **Lips** | The two main cutting edges |
| **Chisel edge** | The short edge at the point where the two flanks meet; it pushes the metal and does not cut well |
| **Point angle** | Angle between the two lips: **118°** for general work, about 135° for hard materials, about 90° for soft ones |
| **Helix angle** | Angle between the flute and the axis, about 30°; it acts as the rake angle |
| **Lip clearance angle** | Slope of the flank behind the lip, 8° to 15°, so that the flank does not rub |
| **Chisel edge angle** | Angle between the chisel edge and the lip, 120° to 135° |

## 2.4.4 Operations on a drilling machine

:::fig Operations on a drilling machine
type: draw
size: 460 94.1
poly 15 21.6 39 21.6 39 51.6 15 51.6 thin fill=grey
poly 53 21.6 77 21.6 77 51.6 53 51.6 thin fill=grey
poly 39 31.6 46 26.6 53 31.6 53 87.6 39 87.6 thin fill=blue
pline 39.0 33.6 53.0 43.6 thin
pline 39.0 46.6 53.0 56.6 thin
pline 39.0 59.6 53.0 69.6 thin
pline 39.0 72.6 53.0 82.6 thin
text 46 7 "drilling" center bold size=6.8
arrow 63 85.6 63 71.6 red
poly 89 21.6 113 21.6 113 51.6 89 51.6 thin fill=grey
poly 127 21.6 151 21.6 151 51.6 127 51.6 thin fill=grey
poly 113.4 25.6 126.6 25.6 126.6 69.6 124 73.6 124 87.6 116 87.6 116 73.6 113.4 69.6 thin fill=blue
line 117.5 25.6 117.5 69.6 thin
line 122.5 25.6 122.5 69.6 thin
text 120 7 "reaming" center bold size=6.8
arrow 137 85.6 137 71.6 red
poly 163 21.6 187 21.6 187 37.6 180 37.6 180 51.6 163 51.6 thin fill=grey
poly 225 21.6 201 21.6 201 37.6 208 37.6 208 51.6 225 51.6 thin fill=grey
poly 180.5 38.6 207.5 38.6 207.5 65.6 199 71.6 199 87.6 189 87.6 189 71.6 180.5 65.6 thin fill=blue
poly 188 22.6 200 22.6 200 38.6 188 38.6 thin fill=blue
text 194 7 "counterboring" center bold size=6.8
arrow 211 85.6 211 71.6 red
poly 237 21.6 261 21.6 261 41.6 251 51.6 237 51.6 thin fill=grey
poly 299 21.6 275 21.6 275 41.6 285 51.6 299 51.6 thin fill=grey
poly 268 34.6 285 51.6 285 63.6 273 69.6 273 87.6 263 87.6 263 69.6 251 63.6 251 51.6 thin fill=blue
text 268 7 "countersinking" center bold size=6.8
arrow 285 85.6 285 71.6 red
poly 311 21.6 335 21.6 335 47.6 324 47.6 324 51.6 311 51.6 thin fill=grey
poly 373 21.6 349 21.6 349 47.6 360 47.6 360 51.6 373 51.6 thin fill=grey
poly 324.5 48.1 359.5 48.1 359.5 59.1 324.5 59.1 thin fill=blue
poly 337 59.1 347 59.1 347 88.1 337 88.1 thin fill=blue
text 342 7 "spot facing" center bold size=6.8
arrow 359 85.6 359 71.6 red
poly 385 21.6 409 21.6 409 51.6 385 51.6 thin fill=grey
poly 423 21.6 447 21.6 447 51.6 423 51.6 thin fill=grey
poly 411 24.6 421 24.6 424.5 33.6 424.5 65.6 420 69.6 420 87.6 412 87.6 412 69.6 407.5 65.6 407.5 33.6 thin fill=blue
line 407.5 32.6 424.5 34.6 thin
line 407.5 36.2 424.5 38.2 thin
line 407.5 39.8 424.5 41.8 thin
line 407.5 43.4 424.5 45.4 thin
line 407.5 47 424.5 49 thin
line 407.5 50.6 424.5 52.6 thin
line 407.5 54.2 424.5 56.2 thin
line 407.5 57.8 424.5 59.8 thin
line 407.5 61.4 424.5 63.4 thin
text 416 7 "tapping" center bold size=6.8
arrow 433 85.6 433 71.6 red
:::

- **Drilling:** a hole in solid metal.
- **Reaming:** finishes a drilled hole to an accurate size with a good surface. Removes about 0.1 to 0.4 mm.
- **Boring:** enlarges a hole with a single-point tool and corrects its position.
- **Counterboring:** enlarges the end of a hole to a flat-bottomed step for the head of a socket screw.
- **Countersinking:** makes a conical end for a flat-head screw.
- **Spot facing:** makes a small flat surface round the hole for a washer or a nut.
- **Tapping:** cuts internal threads with a tap.
- **Trepanning:** cuts out a large hole as a ring and leaves a solid core.

## 2.4.5 Machining time in drilling

**T = (t + A)/(f N)**

where t = depth of the hole, f = feed per revolution, N = 1000V/(πD), and A = length of the point. For a point angle of 118°, A = D/(2 tan 59°) = **0.3 D**.

:::note Example 14 (drilling time)
A 20 mm hole is drilled through a plate 40 mm thick at 25 m/min with a feed of 0.2 mm/rev. Find the time and the metal removal rate.
N = 1000 × 25/(π × 20) = **398 rpm**.
A = 0.3 × 20 = 6 mm.
T = (40 + 6)/(0.2 × 398) = **0.58 min**.
MRR = (π/4)D^{2} f N = 314.2 × 0.2 × 398 = **25000 mm^{3}/min**.
:::

:::note Example 15 (several holes)
Six holes of 12 mm diameter are drilled through a 30 mm plate at 18 m/min with a feed of 0.15 mm/rev. Find the total drilling time.
N = 1000 × 18/(π × 12) = 477 rpm. A = 0.3 × 12 = 3.6 mm.
Time per hole = 33.6/(0.15 × 477) = 0.469 min. Total = 6 × 0.469 = **2.81 min**.
:::

# 2.5 Grinding

**Grinding** is a finishing process in which metal is removed by the many small, hard, sharp **abrasive grains** of a rotating **grinding wheel**. Each grain cuts a very small chip.

**Features**

- Very small chips; accuracy of about 0.01 mm or better and a fine finish.
- Can machine **hardened steel** and other hard materials.
- Very high cutting speed (about 25 to 35 m/s) and much heat, so a coolant is needed.
- The wheel is **self-sharpening:** when a grain becomes blunt, the force on it rises, it breaks or falls out, and a new sharp grain comes up.

**Grinding wheel.** It is specified by the **abrasive** (A = aluminium oxide for steel, C = silicon carbide for cast iron, brass and carbide), **grain size**, **grade** (A soft to Z hard), **structure** (open or dense) and **bond** (V vitrified, B resinoid, R rubber). Example: **A 46 K 5 V**. **Dressing** removes dull grains and the metal that fills (loads) the wheel; **truing** makes the wheel round again.

## 2.5.1 Classification of grinding processes

1. **Cylindrical grinding:** external, or internal.
2. **Surface grinding:** horizontal or vertical spindle, with a reciprocating or rotary table.
3. **Centreless grinding:** external or internal; through feed, in-feed or end feed.
4. **Tool and cutter grinding,** thread, gear, cam and crankshaft grinding.
5. **Rough grinding:** bench, pedestal and portable grinders.

:::fig Three grinding processes (reg. = regulating wheel)
type: draw
size: 460 124
poly 61 57.6 91 57.6 91 101.6 61 101.6 thin fill=blue
text 76 77 "wheel" center size=6.8
poly 26 41.6 126 41.6 126 55.6 26 55.6 thin fill=pink
poly 26 48.6 16 53.6 16 43.6 thin fill=grey
poly 126 48.6 136 53.6 136 43.6 thin fill=grey
arrow 100 33.6 52 33.6 red
arrow 52 33.6 100 33.6 red
text 76 23 "traverse" center size=6.6
text 76 9 "Cylindrical" center bold size=7.4
text 112 59 "work" center size=6.6
circle 228.0 77.6 26.0 thin fill=blue
circle 228.0 77.6 5.0 thin fill=white
pline 243.5 104.4 241.5 105.5 239.3 106.5 237.1 107.2 234.9 107.8 232.6 108.3 230.3 108.5 228.0 108.6 225.7 108.5 223.4 108.3 221.1 107.8 218.9 107.2 216.7 106.5 214.5 105.5 212.5 104.4 red
arrow 219.5 107.4 212.5 104.4 red
poly 183 38.6 273 38.6 273 50.6 183 50.6 thin fill=pink
poly 173 26.6 283 26.6 283 38.6 173 38.6 thin fill=grey
text 228 30 "magnetic chuck" center size=6.4
text 200 42 "work" center size=6.4
arrow 244 20.6 278 20.6 red
arrow 278 20.6 244 20.6 red
text 224 18 "table" right size=6.6
text 228 9 "" center size=6
text 228 7 "Surface" center bold size=7.4
circle 346.0 67.6 32.0 thin fill=blue
circle 410.0 67.6 20.0 thin fill=green
circle 383.0 73.1 7.0 thin fill=pink
poly 377 64.6 387 67.6 387 27.6 377 27.6 thin fill=grey
text 344 65 "grinding" center size=6.6
text 344 56 "wheel" center size=6.6
text 412 65 "reg." center size=6.4
pline 322.9 95.2 325.4 97.1 328.0 98.8 330.8 100.2 333.7 101.4 336.7 102.4 339.7 103.1 342.9 103.5 346.0 103.6 349.1 103.5 352.3 103.1 355.3 102.4 358.3 101.4 361.2 100.2 364.0 98.8 red
arrow 355.9 102.2 364 98.8 red
pline 398.0 88.4 399.9 89.4 401.8 90.2 403.8 90.8 405.8 91.2 407.9 91.5 410.0 91.6 412.1 91.5 414.2 91.2 416.2 90.8 418.2 90.2 420.1 89.4 422.0 88.4 423.8 87.3 425.4 86 red
arrow 420.5 89.2 425.4 86 red
line 383 74.6 384 109.6 thin
dot 383.0 74.6
text 384 112 "work" center size=6.6
line 383 35.6 406 29.6 thin
dot 383.0 35.6
text 409 27 "work rest blade" left size=6.6
text 380 7 "Centreless" center bold size=7.4
:::

## 2.5.2 Cylindrical grinding

The work is held between centres or in a chuck and turns slowly. The wheel turns at high speed in the opposite sense at the contact.

- **Traverse grinding:** the work moves lengthwise past the wheel, for work longer than the wheel is wide.
- **Plunge grinding:** the wheel is fed straight in without traverse, for short shoulders and forms.

**Four motions:** rotation of the wheel, rotation of the work, traverse of the table, and in-feed of the wheel. In **internal grinding**, a small wheel grinds the bore of the work.

## 2.5.3 Surface grinding

It produces **flat surfaces**. Steel work is held on a **magnetic chuck** on a table.

- **Horizontal spindle, reciprocating table:** the edge (periphery) of the wheel cuts. Most common; good accuracy and finish.
- **Vertical spindle, rotary table:** the face of a cup wheel cuts. Fast removal on many small parts.

## 2.5.4 Centreless grinding

The work is **not held in a chuck or between centres**. It lies on a **work rest blade** between two wheels:

- the **grinding wheel**, which cuts, and
- the **regulating wheel**, rubber-bonded and slow, which turns the work and controls its speed and feed.

The centre of the work is a little above the line of the wheel centres, so that it becomes truly round.

**Methods**

- **Through feed:** the regulating wheel is tilted by a small angle α (2° to 8°), which pushes the work axially through the machine. For plain cylinders such as pins.
- **In-feed:** the work has a head or steps; the regulating wheel moves it in and out.
- **End feed:** for tapered work; it is fed from one side up to a stop.

**Feed rate in through feed: F = π D N sin α**, where D and N are the diameter and speed of the regulating wheel.

| Advantages | Limitations |
|---|---|
| No centres, chucks or fixtures; fast loading | Work with flats or keyways cannot be ground |
| Continuous process, good for mass production | The bore and the outside may not have the same axis |
| Long, slender work does not bend | Setting takes time; not for single pieces |
| Semi-skilled operator is enough | Work with several diameters is difficult |

:::note Example 16 (grinding speeds)
(a) A 200 mm grinding wheel runs at 2800 rpm. Find its surface speed. (b) In centreless grinding the regulating wheel has a diameter of 300 mm, runs at 30 rpm and is tilted by 4°. Find the feed rate of the work.
(a) V = π D N/60 = π × 0.2 × 2800/60 = **29.3 m/s**.
(b) F = π × 300 × 30 × sin 4° = 1972 mm/min = **1.97 m/min**.
:::

# 2.6 Practice (with answers)

:::panel
1. **Index for 24 divisions.** 40/24 = 1 2/3: 1 turn and 12 holes on the 18 circle.
2. **Index for 45 divisions.** 40/45 = 8/9: 16 holes on the 18 circle.
3. **Index for 64 divisions.** 40/64 = 5/8: 10 holes on the 16 circle.
4. **Turn the work through 22.5°.** 22.5/9 = 2.5: 2 turns and 9 holes on the 18 circle.
5. **Differential indexing for 61 with A = 60. Find the gear ratio.** (60 − 61) × 40/60 = −2/3.
6. **Z = 6, f_{t} = 0.15 mm, N = 200 rpm. Find the table feed.** 180 mm/min.
7. **D = 100 mm and d = 4 mm in slab milling. Find the approach.** √(4 × 96) = 19.6 mm.
8. **θ_{r} = 140° in a shaper. Find the quick return ratio.** 220/140 = 1.57.
9. **D = 10 mm, V = 20 m/min. Find N of the drill.** 637 rpm.
10. **Which wheel controls the feed in centreless grinding?** The regulating wheel.
:::

# Quick Revision

:::panel
- Up milling: chip from zero to maximum, lifts the work. Down milling: maximum to zero, presses it down.
- Table feed = f_{t} Z N. Time = (L + A + O)/table feed.
- Crank turns = 40/N. One crank turn = 9° of the work.
- Compound: 40/N = n_{1}/N_{1} ± n_{2}/N_{2} on the same plate.
- Differential: crank 40/A, gears (A − N) × 40/A; + one idler, − two idlers.
- Shaper: tool moves. Planer: work moves. Slotter: vertical ram, internal work.
- Shaping time = L W (1 + m)/(1000 V f).
- Drill: 118° point angle, 30° helix; point length 0.3 D.
- Grinding: cylindrical, surface, centreless (regulating wheel, F = π D N sin α).
:::

# 2.7 Important Exam Questions

:::panel
1. Differentiate between up milling and down milling with sketches.
2. Classify milling machines. Explain the column and knee type with a neat sketch.
3. Explain the vertical milling machine with a sketch.
4. Draw a plain milling cutter and explain its nomenclature.
5. Explain slab, face, end, straddle, gang and form milling with sketches.
6. What is indexing? Explain simple, compound and differential indexing.
7. Problems: index for 28, 65, 69, 87, 59, 71 and 97 divisions; angular indexing.
8. Explain the crank and slotted lever quick return mechanism of a shaper.
9. Explain the open and cross belt drive of a planer.
10. Explain the driving mechanism and the uses of a slotter.
11. Differentiate between a shaper and a planer.
12. Explain the radial and the bench drilling machine with sketches.
13. Draw a twist drill and explain its nomenclature.
14. Explain the drilling operations with sketches, and find the drilling time.
15. Explain cylindrical, surface and centreless grinding with sketches.
:::
