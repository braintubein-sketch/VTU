---
code: BCV302
subject: Engineering Survey
scheme: VTU 2022 Scheme
module: 2
title: Levelling, Theodolite and Total Station
syllabus: Vertical control: types of datum, mean sea level, permanent and temporary bench marks. Levelling: terms, setting up of a dumpy level, differential levelling by the plane of collimation method. Theodolite surveying: terms, setting up, measurement of horizontal and vertical angles. Total station: features, parts, accessories, advantages, measurement of angles, distances, slope and vertical distance, area measurement and volume calculation.
---

# 2.1 Vertical Control

**Vertical control** is a set of points whose heights are known exactly. All heights are counted from a **datum**.

:::fig Datum, bench mark and reduced level
type: draw
size: 460 114.4
poly 40 57 110 63 160 85 200 91 250 69 300 39 330 27 330 7 40 7 thin fill=cream
poly 300 39 420 39 420 7 330 7 330 27 thin fill=blue
line 30 39 430 39 dash
arrow 200 41 200 89 red
arrow 200 89 200 41 red
text 205 54.4 "RL" left bold size=7.2
poly 104 63 116 63 116 73 104 73 thin fill=grey
line 110 71 96 93 thin
dot 110.0 71
text 96 95.4 "bench mark" center size=6.8
line 200 91 216 105 thin
dot 200.0 91
text 219 102.4 "point" left size=6.8
text 426 44.4 "mean sea level (datum)" right size=6.8
text 384 18.4 "sea" center size=7
:::

| Term | Meaning |
|---|---|
| **Level surface** | Surface at right angles to the direction of gravity at every point (curved like still water) |
| **Horizontal plane** | Plane that touches the level surface at one point |
| **Datum** | Reference surface for heights |
| **Mean sea level (MSL)** | Average height of the sea from hourly readings over about 19 years |
| **Reduced level (RL), elevation** | Height of a point above or below the datum |
| **Bench mark (BM)** | Fixed point with a known RL |

**Types of datum:** 1. **Mean sea level** (national datum; in India from the tide gauge at Mumbai); 2. **chart datum** (lowest low water, for harbours); 3. **ellipsoid** (for GPS heights); 4. **assumed (arbitrary) datum** for small works, for example RL 100.000 m.

## 2.1.1 Bench marks

| Bench mark | Description |
|---|---|
| **GTS bench mark** | Great Trigonometrical Survey; very exact, above MSL, by Survey of India |
| **Permanent bench mark** | Fixed by public departments between GTS points, on bridges, railway platforms, stone pillars |
| **Arbitrary bench mark** | Point with an assumed RL, for small works |
| **Temporary bench mark** | End point of a day's work, on a peg, step or kerb |

# 2.2 Levelling

**Levelling** finds the difference in height between points and gives their reduced levels.

## 2.2.1 Terms used in levelling

| Term | Meaning |
|---|---|
| **Line of collimation (line of sight)** | Line through the crossing of the cross hairs and the centre of the objective |
| **Axis of the bubble tube** | Tangent at the middle of the bubble tube; horizontal when the bubble is at the centre |
| **Vertical axis** | Line round which the telescope turns |
| **Height of instrument (HI)** | RL of the line of collimation |
| **Back sight (BS)** | First reading after setting up, on a point with known RL |
| **Fore sight (FS)** | Last reading before the instrument is moved |
| **Intermediate sight (IS)** | All readings between BS and FS |
| **Change point (CP), turning point** | Point with an FS and a BS, where the instrument is moved |
| **Station** | Point where the **staff** is held |

## 2.2.2 Dumpy level

:::fig Dumpy level
type: draw
size: 460 151.4
poly 100.0 89 252.0 89 252.0 109 100.0 109 thin fill=blue
poly 252.0 85 274.0 85 274.0 113 252.0 113 thin fill=blue
poly 86.0 93 100.0 93 100.0 105 86.0 105 thin fill=grey
poly 146.0 109 214.0 109 214.0 118 146.0 118 thin fill=green
poly 174.0 111 186.0 111 186.0 116 174.0 116 thin fill=white
circle 166.0 99 6.0 thin fill=grey
poly 174.0 65 194.0 65 194.0 89 174.0 89 thin fill=grey
poly 138.0 59 230.0 59 230.0 65 138.0 65 thin fill=grey
poly 149.0 45 155.0 45 155.0 59 149.0 59 thin fill=cream
poly 145.0 49 159.0 49 159.0 54 145.0 54 thin fill=cream
poly 181.0 45 187.0 45 187.0 59 181.0 59 thin fill=cream
poly 177.0 49 191.0 49 191.0 54 177.0 54 thin fill=cream
poly 213.0 45 219.0 45 219.0 59 213.0 59 thin fill=cream
poly 209.0 49 223.0 49 223.0 54 209.0 54 thin fill=cream
poly 138.0 39 230.0 39 230.0 45 138.0 45 thin fill=grey
line 166.0 39 109.0 7 thick
line 182.2 39 176.5 7 thick
line 198.4 39 244.0 7 thick
line 74.0 99 294.0 99 center
line 264.0 109 330.0 123 thin
dot 264.0 109
text 333.0 120.4 "objective" left size=6.8
line 230.0 104 330.0 107 thin
dot 230.0 104
text 333.0 104.4 "telescope" left size=6.8
line 290.0 99 330.0 91 thin
dot 290.0 99
text 333.0 88.4 "line of collimation" left size=6.8
line 180.0 116 150.0 137 thin
dot 180.0 116
text 150.0 139.4 "bubble tube" center size=6.8
line 166.0 102 220.0 137 thin
dot 166.0 102
text 223.0 134.4 "focusing screw" left size=6.8
line 93.0 102 60.0 121 thin
dot 93.0 102
text 57.0 118.4 "eyepiece" right size=6.8
line 219.0 51 330.0 65 thin
dot 219.0 51
text 333.0 62.4 "foot screw" left size=6.8
line 224.0 42 330.0 43 thin
dot 224.0 42
text 333.0 40.4 "tribrach, trivet" left size=6.8
line 226.0 21 330.0 23 thin
dot 226.0 21
text 333.0 20.4 "tripod" left size=6.8
line 184.0 77 60.0 71 thin
dot 184.0 77
text 57.0 68.4 "vertical spindle" right size=6.8
:::

The telescope of the **dumpy level** is fixed to the vertical spindle. It cannot be tilted or taken out. It is strong, and its adjustment stays for a long time. The **levelling staff** is a wooden or aluminium rod of 3 to 4 m with divisions of 5 mm.

**Setting up (temporary adjustments)**

1. **Setting up:** put the tripod on firm ground at a comfortable height, fix the level, bring the levelling head nearly horizontal with the legs.
2. **Levelling up** with three foot screws: put the telescope parallel to two foot screws. Turn both screws inwards or outwards until the bubble is at the centre. Turn the telescope by 90° over the third screw and bring the bubble to the centre with this screw only. Repeat until the bubble stays at the centre in every direction.
3. **Removing the parallax:** focus the **eyepiece** until the cross hairs are sharp; focus the **objective** until the staff is sharp and does not move against the hairs.

## 2.2.3 Plane of collimation (height of instrument) method

:::panel
HI = RL of the known point + BS
RL of a point = HI − IS or HI − FS
Check: ΣBS − ΣFS = last RL − first RL
:::

:::fig Differential levelling with two change points C and E
type: draw
size: 460 129.2
poly 30.0 64.5 50.0 63.2 115.0 46.3 180.0 34.1 245.0 19 310.0 40.7 365.0 47.6 420.0 60.6 440.0 63.2 440.0 7 30.0 7 thin fill=cream
line 115.0 88.5 106.0 46.3 navy
line 115.0 88.5 124.0 46.3 navy
line 115.0 88.5 115.0 46.3 navy
poly 112.0 87.5 118.0 87.5 118.0 91.5 112.0 91.5 thin fill=grey
poly 104.0 91.5 124.0 91.5 124.0 97.5 104.0 97.5 thin fill=blue
poly 124.0 90.5 128.0 90.5 128.0 98.5 124.0 98.5 thin fill=blue
line 50.0 94.5 180.0 94.5 red
line 245.0 53 236.0 19 navy
line 245.0 53 254.0 19 navy
line 245.0 53 245.0 19 navy
poly 242.0 52 248.0 52 248.0 56 242.0 56 thin fill=grey
poly 234.0 56 254.0 56 254.0 62 234.0 62 thin fill=blue
poly 254.0 55 258.0 55 258.0 63 254.0 63 thin fill=blue
line 180.0 59 310.0 59 red
line 365.0 90.6 356.0 47.6 navy
line 365.0 90.6 374.0 47.6 navy
line 365.0 90.6 365.0 47.6 navy
poly 362.0 89.6 368.0 89.6 368.0 93.6 362.0 93.6 thin fill=grey
poly 354.0 93.6 374.0 93.6 374.0 99.6 354.0 99.6 thin fill=blue
poly 374.0 92.6 378.0 92.6 378.0 100.6 374.0 100.6 thin fill=blue
line 310.0 96.6 420.0 96.6 red
poly 47.5 63.2 52.5 63.2 52.5 123.2 47.5 123.2 thin fill=white
line 47.5 68.2 50.0 68.2 thin
line 47.5 73.2 52.5 73.2 thin
line 47.5 78.2 50.0 78.2 thin
line 47.5 83.2 52.5 83.2 thin
line 47.5 88.2 50.0 88.2 thin
line 47.5 93.2 52.5 93.2 thin
line 47.5 98.2 50.0 98.2 thin
line 47.5 103.2 52.5 103.2 thin
line 47.5 108.2 50.0 108.2 thin
line 47.5 113.2 52.5 113.2 thin
line 47.5 118.2 50.0 118.2 thin
poly 177.5 34.1 182.5 34.1 182.5 94.1 177.5 94.1 thin fill=white
line 177.5 39.1 180.0 39.1 thin
line 177.5 44.1 182.5 44.1 thin
line 177.5 49.1 180.0 49.1 thin
line 177.5 54.1 182.5 54.1 thin
line 177.5 59.1 180.0 59.1 thin
line 177.5 64.1 182.5 64.1 thin
line 177.5 69.1 180.0 69.1 thin
line 177.5 74.1 182.5 74.1 thin
line 177.5 79.1 180.0 79.1 thin
line 177.5 84.1 182.5 84.1 thin
line 177.5 89.1 180.0 89.1 thin
poly 307.5 40.7 312.5 40.7 312.5 100.7 307.5 100.7 thin fill=white
line 307.5 45.7 310.0 45.7 thin
line 307.5 50.7 312.5 50.7 thin
line 307.5 55.7 310.0 55.7 thin
line 307.5 60.7 312.5 60.7 thin
line 307.5 65.7 310.0 65.7 thin
line 307.5 70.7 312.5 70.7 thin
line 307.5 75.7 310.0 75.7 thin
line 307.5 80.7 312.5 80.7 thin
line 307.5 85.7 310.0 85.7 thin
line 307.5 90.7 312.5 90.7 thin
line 307.5 95.7 310.0 95.7 thin
poly 417.5 60.6 422.5 60.6 422.5 120.6 417.5 120.6 thin fill=white
line 417.5 65.6 420.0 65.6 thin
line 417.5 70.6 422.5 70.6 thin
line 417.5 75.6 420.0 75.6 thin
line 417.5 80.6 422.5 80.6 thin
line 417.5 85.6 420.0 85.6 thin
line 417.5 90.6 422.5 90.6 thin
line 417.5 95.6 420.0 95.6 thin
line 417.5 100.6 422.5 100.6 thin
line 417.5 105.6 420.0 105.6 thin
line 417.5 110.6 422.5 110.6 thin
line 417.5 115.6 420.0 115.6 thin
text 50.0 51.6 "P (BM)" center bold size=7
text 180.0 22.5 "C" center bold size=7
text 310.0 29.1 "E" center bold size=7
text 420.0 49 "F" center bold size=7
text 82.0 97.9 "BS" center size=6.8
text 150.0 97.9 "FS" center size=6.8
text 212.0 62.4 "BS" center size=6.8
text 280.0 62.4 "FS" center size=6.8
text 338.0 100 "BS" center size=6.8
text 394.0 100 "FS" center size=6.8
:::

**Differential levelling** is used when the points are far apart or the height difference is large. The level is set up several times and the height is carried over **change points**. Back sight and fore sight distances should be **equal**. Then the errors of collimation, curvature and refraction are cancelled.

:::note Example 1 (level book)
Readings with a dumpy level: 1.205, 1.860, 0.615, 2.325, 0.960, 1.540, 0.705, 2.150, 1.385. The instrument was moved after the 4th and the 7th reading. The first reading was on a bench mark with RL 100.000. Find the RLs.
| Station | BS | IS | FS | HI | RL | Remarks |
|---|---|---|---|---|---|---|
| P | 1.205 | | | 101.205 | 100.000 | BM |
| A | | 1.860 | | | **99.345** | |
| B | | 0.615 | | | **100.590** | |
| C | 0.960 | | 2.325 | 99.840 | **98.880** | CP 1 |
| D | | 1.540 | | | **98.300** | |
| E | 2.150 | | 0.705 | 101.285 | **99.135** | CP 2 |
| F | | | 1.385 | | **99.900** | Last |
| Sum | 4.315 | | 4.415 | | | |
Check: 4.315 − 4.415 = −0.100. Last RL − first RL = 99.900 − 100.000 = −0.100. **Correct.**
:::

| Point | Height of instrument method | Rise and fall method |
|---|---|---|
| Work | Quick, few calculations | Slower |
| Check | BS and FS only, not IS | All readings are checked |
| Use | Profile levelling, setting out | Fly levelling, exact work |

:::note Example 2 (inverted staff)
HI = 101.205 m. The staff is held upside down under a beam and reads 2.640. Find the RL of the underside of the beam. What is the clear height above a floor with RL 99.345?
Inverted staff: RL = HI + reading = 101.205 + 2.640 = **103.845 m**. Height = 103.845 − 99.345 = **4.500 m**.
:::

## 2.2.4 Curvature, refraction and reciprocal levelling

The earth is curved, so the staff reading is too large: C_{c} = 0.0785D^{2}. Refraction bends the ray down by 1/7 of it. Together:

:::panel
C = 0.0673 D^{2} metres (D in km), subtracted from the staff reading
Reciprocal levelling: true difference = [(b_{1} − a_{1}) + (b_{2} − a_{2})]/2
:::

**Reciprocal levelling** is used across a river or valley. The level is set up near A and then near B. The mean removes the errors.

:::note Example 3 (reciprocal levelling)
Level near A: reading at A 1.425, at B 2.015. Level near B: reading at A 0.985, at B 1.605. RL of A is 150.000. Find the RL of B. What is the curvature and refraction correction for 1.2 km?
Fall from A to B = (0.590 + 0.620)/2 = 0.605 m. RL of B = **149.395 m**.
C = 0.0673 × 1.2^{2} = **0.097 m**.
:::

# 2.3 Theodolite Surveying

A **theodolite** measures **horizontal and vertical angles** exactly. In a **transit** theodolite the telescope can be turned through 180° in the vertical plane.

:::fig Transit theodolite (view along the line of sight)
type: draw
size: 460 168.4
line 176.0 39 128.0 9 thick
line 190.0 39 190.0 9 thick
line 204.0 39 252.0 9 thick
poly 150.0 39 230.0 39 230.0 45 150.0 45 thin fill=grey
poly 159.0 45 165.0 45 165.0 57 159.0 57 thin fill=cream
poly 156.0 48 168.0 48 168.0 53 156.0 53 thin fill=cream
poly 187.0 45 193.0 45 193.0 57 187.0 57 thin fill=cream
poly 184.0 48 196.0 48 196.0 53 184.0 53 thin fill=cream
poly 215.0 45 221.0 45 221.0 57 215.0 57 thin fill=cream
poly 212.0 48 224.0 48 224.0 53 212.0 53 thin fill=cream
poly 150.0 57 230.0 57 230.0 62 150.0 62 thin fill=grey
poly 182.0 62 198.0 62 198.0 69 182.0 69 thin fill=grey
poly 138.0 69 242.0 69 242.0 76 138.0 76 thin fill=green
poly 144.0 76 236.0 76 236.0 83 144.0 83 thin fill=pink
poly 176.0 83 200.0 83 200.0 88 176.0 88 thin fill=white
poly 150.0 83 160.0 83 168.0 129 158.0 129 thin fill=grey
poly 230.0 83 220.0 83 212.0 129 222.0 129 thin fill=grey
circle 163.0 126 17.0 thin fill=cream
circle 163.0 126 12.0 thin fill=white
circle 163.0 126 3.0 thin fill=grey
line 136.0 126 238.0 126 center
circle 190.0 126 15.0 thin fill=blue
circle 190.0 126 9.0 thin fill=white
line 181.0 126 199.0 126 thin
line 190.0 117 190.0 135 thin
poly 212.0 122 224.0 122 224.0 130 212.0 130 thin fill=grey
line 190.0 7 190.0 157 center
line 190.0 39 190.0 17 thin
poly 186.0 17 194.0 17 190.0 9 thin fill=grey
line 202.0 133 330.0 149 thin
dot 202.0 133
text 333.0 146.4 "telescope" left size=6.8
line 236.0 126 330.0 131 thin
dot 236.0 126
text 333.0 128.4 "horizontal (trunnion) axis" left size=6.8
line 218.0 105 330.0 113 thin
dot 218.0 105
text 333.0 110.4 "standard (A-frame)" left size=6.8
line 192.0 86 330.0 97 thin
dot 192.0 86
text 333.0 94.4 "plate bubble" left size=6.8
line 232.0 79 330.0 81 thin
dot 232.0 79
text 333.0 78.4 "upper plate with verniers" left size=6.8
line 238.0 72 330.0 65 thin
dot 238.0 72
text 333.0 62.4 "lower plate with main scale" left size=6.8
line 221.0 51 330.0 49 thin
dot 221.0 51
text 333.0 46.4 "foot screw" left size=6.8
line 232.0 23 330.0 31 thin
dot 232.0 23
text 333.0 28.4 "tripod" left size=6.8
line 150.0 133 72.0 141 thin
dot 150.0 133
text 69.0 138.4 "vertical circle" right size=6.8
line 190.0 151 150.0 159 thin
dot 190.0 151
text 147.0 156.4 "vertical axis" right size=6.8
line 189.0 14 72.0 29 thin
dot 189.0 14
text 69.0 26.4 "plumb bob" right size=6.8
:::

| Part | Function |
|---|---|
| **Telescope** | Sighting |
| **Vertical circle and vernier** | Vertical angles |
| **Lower plate (main scale 0 to 360°)** | Has the graduated circle; lower clamp and tangent screw |
| **Upper plate (verniers A and B)** | Has the index; upper clamp and tangent screw |
| **Plate bubble, foot screws** | Levelling |
| **Plumb bob or optical plummet** | Centering over the station |

## 2.3.1 Terms used

| Term | Meaning |
|---|---|
| **Vertical axis** | Axis of rotation in the horizontal plane |
| **Horizontal (trunnion) axis** | Axis round which the telescope turns in the vertical plane |
| **Centering** | Vertical axis exactly over the station mark |
| **Transiting (plunging, reversing)** | Turning the telescope through 180° in the vertical plane |
| **Swinging** | Turning the telescope in the horizontal plane; right swing = clockwise |
| **Face left** | Vertical circle is on the left of the observer |
| **Face right** | Vertical circle is on the right |
| **Changing face** | From face left to face right |
| **Least count** | Smallest reading, usually 20″ |

**Setting up:** 1. set the tripod and **centre** over the station; 2. **level** with the foot screws and the plate bubble; 3. remove **parallax** (eyepiece, objective).

## 2.3.2 Measurement of a horizontal angle

:::fig Measurement of a horizontal angle
type: draw
size: 460 133
line 130.0 41.6 60.0 113.6 navy
line 130.0 41.6 240.0 103.6 navy
pline 111.9 60.2 114.5 62.4 117.3 64.3 120.4 65.8 123.6 66.8 126.9 67.4 130.3 67.6 133.7 67.3 137.0 66.6 140.2 65.5 143.3 64 146.1 62 148.6 59.8 150.8 57.2 152.6 54.4 red
arrow 151.2 56.7 152.6 54.4 red
text 134.0 75 "angle ABC" center size=7
poly 125.0 38.6 135.0 38.6 130.0 46.6 thin fill=pink
text 130.0 28 "B (theodolite)" center size=7
poly 55.0 110.6 65.0 110.6 60.0 118.6 thin fill=pink
text 50.0 121 "A: first sight, 0°00′00″" center size=7
poly 235.0 100.6 245.0 100.6 240.0 108.6 thin fill=pink
text 246.0 111 "C: second sight" center size=7
circle 360.0 71.6 36.0 thin fill=cream
circle 360.0 71.6 24.0 thin fill=white
line 396.0 71.6 391.0 71.6 thin
line 391.2 89.6 386.8 87.1 thin
line 378.0 102.8 375.5 98.4 thin
line 360.0 107.6 360.0 102.6 thin
line 342.0 102.8 344.5 98.4 thin
line 328.8 89.6 333.2 87.1 thin
line 324.0 71.6 329.0 71.6 thin
line 328.8 53.6 333.2 56.1 thin
line 342.0 40.4 344.5 44.8 thin
line 360.0 35.6 360.0 40.6 thin
line 378.0 40.4 375.5 44.8 thin
line 391.2 53.6 386.8 56.1 thin
text 360.0 113 "0" center size=6.4
text 404.0 69 "90" center size=6.4
text 360.0 25 "180" center size=6.4
text 316.0 69 "270" center size=6.4
arrow 360.0 71.6 379.9 80.9 red
line 360.0 71.6 340.1 62.3 red
text 367.0 80 "A" center size=6.4
text 353.0 58 "B" center size=6.4
text 360.0 7 "circle with two verniers" center bold size=7
:::

**General method**

1. Set up at B. Bring vernier A to 0°00′00″ with the upper clamp and tangent screw. Vernier B reads 180°.
2. Loosen the **lower** clamp, sight A, clamp, use the lower tangent screw.
3. Loosen the **upper** clamp, turn clockwise and sight C, use the upper tangent screw.
4. Read both verniers. The mean gives the angle ABC.
5. Change the face and repeat. The mean of both faces is the result.

**Method of repetition.** The angle is added several times on the circle. After sighting C the lower clamp is opened and A is sighted again with the reading unchanged. After n repetitions: angle = total reading/n. The errors of reading and graduation become small. It is used when **one** angle is needed very exactly.

**Method of reiteration.** Several angles round one point are measured one after another. At last the first point is sighted again (closing the horizon). The error is divided equally.

:::note Example 4 (repetition)
Initial reading 0°00′00″. After the first sight the vernier shows 65°08′20″. After 6 repetitions it shows 30°49′20″. Find the angle.
6 × 65°08′ is about 391°, so the vernier has passed 360° once. Total = 360° + 30°49′20″ = 390°49′20″.
Angle = 390°49′20″/6 = **65°08′13″**.
:::

**Errors removed by observing on both faces:** collimation error, trunnion axis error, error of the vertical circle index. **By reading both verniers:** eccentricity of the plates.

## 2.3.3 Measurement of a vertical angle

A **vertical angle** is the angle between the line of sight and the horizontal. Above: angle of **elevation (+)**; below: angle of **depression (−)**.

1. Set up and level with the altitude bubble.
2. Bring the vertical circle to zero and the bubble to the centre: the line of sight is horizontal.
3. Loosen the vertical clamp, sight the object, use the vertical tangent screw.
4. Read both verniers C and D. Repeat with the other face and take the mean.

:::fig Heights by vertical angles
type: draw
size: 460 135.6
line 20.0 35.6 226.0 35.6 thick
poly 190.0 35.6 212.0 35.6 212.0 117.6 190.0 117.6 thin fill=grey
poly 188.0 117.6 214.0 117.6 201.0 129.6 thin fill=pink
line 50.0 45.6 41.0 35.6 navy
line 50.0 45.6 59.0 35.6 navy
line 50.0 45.6 50.0 35.6 navy
poly 47.0 44.6 53.0 44.6 53.0 48.6 47.0 48.6 thin fill=grey
poly 39.0 48.6 59.0 48.6 59.0 54.6 39.0 54.6 thin fill=blue
poly 59.0 47.6 63.0 47.6 63.0 55.6 59.0 55.6 thin fill=blue
line 50.0 51.6 201.0 51.6 dash
line 50.0 51.6 201.0 129.6 red
pline 94.0 51.6 94.0 53.1 93.9 54.6 93.8 56.1 93.6 57.6 93.4 59.1 93.1 60.5 92.8 62 92.4 63.4 91.9 64.9 91.5 66.3 90.9 67.7 90.4 69.1 89.8 70.5 89.1 71.8 gold
text 102.0 57.5 "α" center size=7.4
text 125.0 41 "D" center size=7.4
text 218.0 85 "h = D tan α" left size=7
line 215.0 51.6 215.0 129.6 thin
poly 23.5 35.6 28.5 35.6 28.5 69.6 23.5 69.6 thin fill=white
line 23.5 40.6 26.0 40.6 thin
line 23.5 45.6 28.5 45.6 thin
line 23.5 50.6 26.0 50.6 thin
line 23.5 55.6 28.5 55.6 thin
line 23.5 60.6 26.0 60.6 thin
text 26.0 73 "BM" center size=6.6
text 120.0 19 "base accessible" center bold size=7
line 280.0 35.6 446.0 35.6 thick
poly 424.0 35.6 436.0 35.6 433.0 121.6 427.0 121.6 thin fill=grey
line 300.0 43.6 291.0 35.6 navy
line 300.0 43.6 309.0 35.6 navy
line 300.0 43.6 300.0 35.6 navy
poly 297.0 42.6 303.0 42.6 303.0 46.6 297.0 46.6 thin fill=grey
poly 289.0 46.6 309.0 46.6 309.0 52.6 289.0 52.6 thin fill=blue
poly 309.0 45.6 313.0 45.6 313.0 53.6 309.0 53.6 thin fill=blue
line 360.0 43.6 351.0 35.6 navy
line 360.0 43.6 369.0 35.6 navy
line 360.0 43.6 360.0 35.6 navy
poly 357.0 42.6 363.0 42.6 363.0 46.6 357.0 46.6 thin fill=grey
poly 349.0 46.6 369.0 46.6 369.0 52.6 349.0 52.6 thin fill=blue
poly 369.0 45.6 373.0 45.6 373.0 53.6 369.0 53.6 thin fill=blue
line 300.0 49.6 430.0 49.6 dash
line 300.0 49.6 430.0 121.6 red
line 360.0 49.6 430.0 121.6 red
text 331.0 53.6 "α_{2}" center size=7
text 384.0 57.5 "α_{1}" center size=7
dim 300.0 27.6 360.0 27.6 ""
dim 360.0 27.6 430.0 27.6 ""
text 330.0 18 "d" center size=7
text 395.0 18 "D" center size=7
text 298.0 64 "Q" center bold size=7
text 356.0 64 "P" center bold size=7
text 366.0 7 "base not accessible" center bold size=7
:::

:::panel
Base accessible: RL of top = RL of BM + S + D tan α
Base not accessible (two stations in one line with the object, same instrument height):
D = d tan α_{2}/(tan α_{1} − tan α_{2}), h = D tan α_{1}
:::

:::note Example 5 (height of a tower)
The horizontal distance to a tower is 80 m. The angle of elevation to its top is 18°30′. The staff reading on a BM of RL 250.000 is 1.425. Find the RL of the top.
h = 80 tan 18°30′ = 26.768 m. RL = 250.000 + 1.425 + 26.768 = **278.193 m**.
:::

:::note Example 6 (base not accessible)
From P the elevation of a chimney top is 28°. From Q, 40 m farther away in the same line, it is 19°. Both line of sight heights are RL 102.500. Find the distance from P and the RL of the top.
D = 40 tan 19°/(tan 28° − tan 19°) = 40 × 0.34433/(0.53171 − 0.34433) = **73.50 m**.
h = 73.50 tan 28° = 39.08 m. RL = 102.500 + 39.08 = **141.58 m**.
:::

# 2.4 Total Station Surveying

A **total station** is one instrument with an **electronic theodolite**, an **EDM**, a **microprocessor** and a **memory**. It measures angles and slope distance and calculates everything else.

:::fig Parts of a total station
type: draw
size: 460 164.4
line 176.0 35 138.0 7 thick
line 190.0 35 190.0 7 thick
line 204.0 35 242.0 7 thick
poly 156.0 35 224.0 35 224.0 41 156.0 41 thin fill=grey
poly 161.0 41 171.0 41 171.0 49 161.0 49 thin fill=cream
poly 185.0 41 195.0 41 195.0 49 185.0 49 thin fill=cream
poly 209.0 41 219.0 41 219.0 49 209.0 49 thin fill=cream
poly 156.0 49 224.0 49 224.0 54 156.0 54 thin fill=grey
poly 230.0 79 229.3 81.5 227.5 83.3 225.0 84 155.0 84 152.5 83.3 150.7 81.5 150.0 79 150.0 59 150.7 56.5 152.5 54.7 155.0 54 225.0 54 227.5 54.7 229.3 56.5 230.0 59 thin fill=blue
poly 162.0 59 196.0 59 196.0 79 162.0 79 thin fill=white
text 179.0 69.4 "HR VZ" center size=5.6
text 179.0 61.4 "SD HD" center size=5.6
poly 202.0 60 207.0 60 207.0 64 202.0 64 thin fill=cream
poly 202.0 66.5 207.0 66.5 207.0 70.5 202.0 70.5 thin fill=cream
poly 202.0 73 207.0 73 207.0 77 202.0 77 thin fill=cream
poly 210.0 60 215.0 60 215.0 64 210.0 64 thin fill=cream
poly 210.0 66.5 215.0 66.5 215.0 70.5 210.0 70.5 thin fill=cream
poly 210.0 73 215.0 73 215.0 77 210.0 77 thin fill=cream
poly 218.0 60 223.0 60 223.0 64 218.0 64 thin fill=cream
poly 218.0 66.5 223.0 66.5 223.0 70.5 218.0 70.5 thin fill=cream
poly 218.0 73 223.0 73 223.0 77 218.0 77 thin fill=cream
poly 150.0 84 164.0 84 164.0 135 150.0 131 thin fill=blue
poly 230.0 84 216.0 84 216.0 135 230.0 131 thin fill=blue
poly 154.0 133 160.0 147 220.0 147 226.0 133 218.0 133 215.0 140 165.0 140 162.0 133 thin fill=grey
circle 190.0 111 20.0 thin fill=grey
circle 190.0 111 12.0 thin fill=white
circle 190.0 111 5.0 thin fill=pink
line 138.0 111 240.0 111 center
circle 143.0 99 5.0 thin fill=cream
circle 237.0 67 5.0 thin fill=cream
line 214.0 144 330.0 155 thin
dot 214.0 144
text 333.0 152.4 "handle" left size=6.8
line 202.0 123 330.0 135 thin
dot 202.0 123
text 333.0 132.4 "telescope with EDM" left size=6.8
line 223.0 97 330.0 115 thin
dot 223.0 97
text 333.0 112.4 "battery" left size=6.8
line 237.0 68 330.0 95 thin
dot 237.0 68
text 333.0 92.4 "horizontal clamp and tangent screw" left size=6.8
line 216.0 63 330.0 73 thin
dot 216.0 63
text 333.0 70.4 "keyboard" left size=6.8
line 218.0 45 330.0 53 thin
dot 218.0 45
text 333.0 50.4 "foot screws" left size=6.8
line 220.0 38 330.0 33 thin
dot 220.0 38
text 333.0 30.4 "tribrach, plummet" left size=6.8
line 143.0 100 84.0 115 thin
dot 143.0 100
text 81.0 112.4 "vertical clamp" right size=6.8
line 164.0 75 84.0 87 thin
dot 164.0 75
text 81.0 84.4 "display" right size=6.8
line 150.0 14 84.0 27 thin
dot 150.0 14
text 81.0 24.4 "tripod" right size=6.8
:::

## 2.4.1 Features, parts and accessories

**Features:** angle accuracy 1″ to 5″, distance accuracy about 2 mm + 2 ppm, range 2 to 5 km with a prism (200 to 1000 m without), automatic correction of tilt (compensator), atmosphere and curvature, memory for thousands of points, data transfer by USB, SD card or Bluetooth.

| Part | Function |
|---|---|
| **Handle, battery** | Carrying, power |
| **Telescope with EDM** | Sighting and distance measurement on the same axis |
| **Display and keyboard** | Commands, results (one or two sides) |
| **Vertical and horizontal clamps, tangent screws** | Exact sighting |
| **Optical or laser plummet** | Centering |
| **Tribrach with foot screws** | Levelling, forced centering |
| **Data port** | Transfer to a computer |

**Accessories:** tripod, **reflecting prism** with target, **prism pole** with bubble, battery and charger, data cable or memory card, tape for the instrument height, thermometer and barometer, software.

**Advantages**

- One instrument for angles, distances, heights and coordinates
- Quick and exact; no booking errors
- Direct calculation of area, height and volume in the field
- Data go directly to CAD and GIS
- Setting out of points is easy

**Limitations:** expensive, trained staff, battery, line of sight is necessary, sensitive to rain and dust.

## 2.4.2 Surveying with the total station

**Setting up:** tripod over the station → centering with the plummet → levelling (circular bubble, then electronic bubble) → switch on → enter temperature, pressure, prism constant, height of instrument (hi) and height of target (ht).

**Horizontal angle:** sight the first point, press **0 SET**, turn to the second point, read **HR**. **Multiple angles:** sight the points one after another and store each HR; the difference of two readings is the angle between them. The repetition mode adds the angles and shows the mean.

**Vertical angle:** the display shows the **zenith angle** Z (0° = straight up, 90° = horizontal), the vertical angle α = 90° − Z or the slope in %.

**Distances:** sight the prism, press **MEAS** (distance). The display shows slope distance (SD), horizontal distance (HD) and vertical distance (VD).

:::fig Slope, horizontal and vertical distance
type: draw
size: 460 125.6
poly 40.0 31.6 100.0 31.6 190.0 43.6 290.0 69.6 400.0 77.6 400.0 21.6 40.0 21.6 thin fill=cream
line 70.0 31.6 70.0 67.6 thick
poly 62.0 63.6 78.0 63.6 78.0 73.6 62.0 73.6 thin fill=blue
line 350.0 75.6 350.0 109.6 thick
circle 350.0 109.6 5.0 thin fill=pink
line 70.0 67.6 350.0 109.6 red
line 70.0 67.6 350.0 67.6 dash
line 350.0 67.6 350.0 75.6 dash
text 206.0 95 "SD" center bold size=7.6
text 230.0 58 "HD" center bold size=7.6
line 362.0 67.6 362.0 109.6 thin
arrow 362.0 77.6 362.0 68.6 thin
arrow 362.0 99.6 362.0 108.6 thin
text 367.0 86 "VD" left bold size=7.6
line 70.0 67.6 70.0 119.6 dash
pline 70.0 101.6 73.4 101.4 76.8 100.9 80.1 100.1 83.4 98.9 86.4 97.4 89.4 95.5 92.1 93.5 94.6 91.1 96.8 88.5 98.8 85.7 100.5 82.7 101.8 79.5 102.9 76.3 103.6 72.9 gold
text 98.0 95 "Z" center size=7.6
text 62.0 45 "hi" right size=7.2
text 343.0 87 "ht" right size=7.2
text 70.0 7 "station" center size=6.8
text 350.0 57 "point" center size=6.8
:::

:::panel
HD = SD sin Z, VD = SD cos Z, slope in % = 100 × VD/HD
RL of the target point = RL of station + hi + VD − ht
:::

:::note Example 7 (distances and level)
SD = 152.460 m, Z = 84°20′30″, hi = 1.520 m, ht = 1.600 m, RL of the station 100.000 m. Find HD, VD, the slope of the line of sight and the RL of the point.
HD = 152.460 sin 84°20′30″ = **151.717 m**. VD = 152.460 cos 84°20′30″ = **15.031 m**.
Slope = 15.031/151.717 = **9.9 %**. RL = 100.000 + 1.520 + 15.031 − 1.600 = **114.951 m**.
:::

## 2.4.3 Remote functions

:::fig Remote functions of the total station
type: draw
size: 460 139
line 24.0 31.6 230.0 31.6 thick
poly 41.0 57.6 55.0 57.6 55.0 65.6 41.0 65.6 thin fill=blue
line 48.0 31.6 48.0 57.6 thick
line 180.0 31.6 180.0 51.6 thick
circle 180.0 53.6 4.0 thin fill=pink
line 180.0 57.6 180.0 121.6 dash
line 48.0 61.6 180.0 53.6 navy
line 48.0 61.6 180.0 121.6 red
line 140.0 124.6 226.0 118.6 thick
text 214.0 127 "power line" center size=6.8
dim 196.0 31.6 196.0 120.6 ""
text 201.0 73 "H" left bold size=7.6
text 174.0 39 "ht" right size=7
text 48.0 18 "station" center size=6.8
text 130.0 7 "remote elevation (REM)" center bold size=7
line 330.0 35.6 286.0 105.6 navy
line 330.0 35.6 424.0 99.6 navy
line 286.0 105.6 424.0 99.6 red
poly 325.0 32.6 335.0 32.6 330.0 40.6 thin fill=blue
circle 286.0 105.6 3.5 thin fill=pink
circle 424.0 99.6 3.5 thin fill=pink
text 280.0 113 "A" center bold size=7.4
text 431.0 107 "B" center bold size=7.4
text 300.0 65 "a" right size=7.4
text 384.0 63 "b" center size=7.4
text 352.0 108 "c = ?" center size=7.4
text 334.0 55 "θ" center size=7.4
text 330.0 18 "station" center size=6.8
text 352.0 7 "missing line (RDM)" center bold size=7
:::

**Remote elevation measurement (REM):** the height of a point where no prism can be put, for example a power line. The prism is placed exactly below. The instrument measures HD and then only the vertical angle to the object: H = ht + HD(cot Z_{2} − cot Z_{1}).

**Remote distance measurement (RDM, missing line):** the distance between two points A and B is found without standing on them: c = √(a^{2} + b^{2} − 2ab cos θ).

:::note Example 8 (missing line and power line)
a) From one station: HD to A = 85.40 m, to B = 112.65 m, angle between them 48°15′. Find AB.
b) The prism (ht = 1.500 m) below a power line is at HD = 40.00 m with Z_{1} = 91°. The line is sighted with Z_{2} = 76°. Find its height above the ground.
a) AB = √(85.40^{2} + 112.65^{2} − 2 × 85.40 × 112.65 cos 48°15′) = **84.68 m**.
b) H = 1.500 + 40(cot 76° − cot 91°) = 1.500 + 40(0.24933 + 0.01746) = **12.17 m**.
:::

# 2.5 Area and Volume with the Total Station

## 2.5.1 Area measurement

The corners of the field are measured with the prism one after another. The program **AREA** uses their coordinates:

:::panel
A = ½|Σ(E_{i}N_{i+1} − E_{i+1}N_{i})|
:::

**Steps:** set up at a point from which all corners are visible → choose AREA → sight and store every corner in order → the screen shows area and perimeter.

:::fig Area from the coordinates of the corners
type: draw
size: 460 144
arrow 116 9.6 268.8 9.6 navy
arrow 116 9.6 116 129.6 navy
text 272.8 7 "E" left bold size=7.4
text 116 132 "N" center bold size=7.4
poly 161.7 32.8 225 47.2 240.9 97.6 193.4 119.2 145.8 83.2 thin fill=green
poly 191 66.6 201 66.6 196 74.6 thin fill=blue
line 196 69.6 161.7 32.8 cons
circle 161.7 32.8 2.6 thin fill=pink
text 154.7 24.2 "A" center bold size=7.4
line 196 69.6 225 47.2 cons
circle 225.0 47.2 2.6 thin fill=pink
text 233 39.6 "B" center bold size=7.4
line 196 69.6 240.9 97.6 cons
circle 240.9 97.6 2.6 thin fill=pink
text 248.9 99 "C" center bold size=7.4
line 196 69.6 193.4 119.2 cons
circle 193.4 119.2 2.6 thin fill=pink
text 193.4 125.6 "D" center bold size=7.4
line 196 69.6 145.8 83.2 cons
circle 145.8 83.2 2.6 thin fill=pink
text 137.8 80.6 "E" center bold size=7.4
line 199 69.6 330 81.6 thin
dot 199.0 69.6
text 333 79 "total station" left size=6.8
line 210.5 58.4 330 49.6 thin
dot 210.5 58.4
text 333 47 "sight to a corner" left size=6.8
:::

:::note Example 9 (area from coordinates)
The corners (E, N) in metres are A(100, 100), B(180, 120), C(200, 190), D(140, 220), E(80, 170). Find the area.
| Side | E_{i}N_{i+1} | E_{i+1}N_{i} | Difference |
|---|---|---|---|
| AB | 12 000 | 18 000 | −6 000 |
| BC | 34 200 | 24 000 | 10 200 |
| CD | 44 000 | 26 600 | 17 400 |
| DE | 23 800 | 17 600 | 6 200 |
| EA | 8 000 | 17 000 | −9 000 |
| Sum | | | 18 800 |
Area = 18 800/2 = **9400 m^{2}** = 0.94 hectare.
:::

## 2.5.2 Volume calculation

Many points of the surface are measured (corners, edges, slopes). The program connects them to a net of **triangles** (digital terrain model, DTM). Every triangle with the reference level below it is a prism:

:::panel
V = A(h_{1} + h_{2} + h_{3})/3, total volume = sum of all prisms
:::

**Uses:** stock piles of sand and coal, excavation pits, cut and fill of a site. The surfaces before and after the work are compared.

:::note Example 10 (volume by prisms)
A pit is divided into two triangles of 120 m^{2} and 150 m^{2}. The depths at the corners are 1.2, 1.8, 0.9 m and 1.8, 0.9, 1.5 m. Find the volume.
V_{1} = 120 × 3.9/3 = 156 m^{3}. V_{2} = 150 × 4.2/3 = 210 m^{3}. V = **366 m^{3}**.
:::

| Point | Theodolite | Total station |
|---|---|---|
| Measures | Angles | Angles, distance, height, coordinates |
| Reading | Vernier, by eye | Digital display |
| Booking | Field book | Memory |
| Distance | Tape or stadia | EDM |
| Calculation | By hand | Automatic |
| Cost | Low | High |

# 2.6 Practice (with answers)

:::panel
1. RL of BM = 50.000, BS = 1.350. Find HI. (**51.350 m**)
2. HI = 51.350, FS = 2.100. Find the RL. (**49.250 m**)
3. ΣBS = 6.420, ΣFS = 5.170, first RL 200.000. Find the last RL. (**201.250 m**)
4. Find the curvature and refraction correction for 2 km. (**0.269 m**)
5. What is the turning of the telescope through 180° in the vertical plane called? (**transiting**)
6. Which clamp is open when the first point is sighted? (**lower clamp**)
7. SD = 100 m, Z = 80°. Find HD and VD. (**98.48 m, 17.36 m**)
8. Three repetitions show 126°30′00″. Find the angle. (**42°10′00″**)
9. What does REM mean? (**remote elevation measurement**)
10. Find the area of the triangle (0, 0), (60, 0), (0, 40). (**1200 m^{2}**)
:::

# 2.7 Quick Revision

:::panel
**Datum:** MSL, chart datum, ellipsoid, assumed. **BM:** GTS, permanent, arbitrary, temporary.
**HI = RL + BS; RL = HI − IS or FS.** ΣBS − ΣFS = last − first RL.
**C = 0.0673D^{2}**. Equal BS and FS distances cancel errors.
**Theodolite:** centre, level, parallax; repetition (one angle), reiteration (many angles); face left and right.
**Total station:** theodolite + EDM + computer. HD = SD sin Z, VD = SD cos Z.
**REM:** height without prism. **RDM:** missing line.
**Area:** ½|Σ(E_{i}N_{i+1} − E_{i+1}N_{i})|. **Volume:** triangular prisms.
:::

# 2.8 Important Exam Questions

:::panel
1. Define datum, MSL, RL and bench mark. Explain the types of bench marks.
2. Define the terms used in levelling. Explain the setting up of a dumpy level.
3. Explain the plane of collimation method. Enter given readings in a level book and find the RLs.
4. Explain reciprocal levelling and the correction for curvature and refraction.
5. Define the terms used in theodolite surveying. Explain its parts with a sketch.
6. Explain the measurement of a horizontal angle by the general method and by repetition.
7. Explain the measurement of a vertical angle. Find the height of a tower.
8. Explain the features, parts, accessories and advantages of a total station.
9. How are angles, slope distance, horizontal and vertical distance measured with a total station?
10. Explain REM and RDM with sketches.
11. How are area and volume found with a total station? Find the area from coordinates.
:::
