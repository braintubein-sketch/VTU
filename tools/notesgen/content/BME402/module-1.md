---
code: BME402
subject: Machining Science and Metrology
scheme: VTU 2022 Scheme
module: 1
title: Metal Cutting and Lathe
syllabus: Introduction to Metal cutting: Orthogonal and oblique cutting. Classification of cutting tools: single, and multipoint; tool signature for single point cutting tool. Mechanics of orthogonal cutting; chip formation, shear angle and its significance, Merchant circle diagram. Numerical problems. Cutting tool materials and applications. Introduction to basic metal cutting machine tools: Lathe - Parts of lathe machine, accessories of lathe Machine and various operations carried out on lathe. Kinematics of lathe. Turret and Capstan lathe.
---

# 1.1 Introduction to Metal Cutting

**Metal cutting (machining)** is the process of producing a workpiece of the required shape, size and finish by removing the extra material in the form of **chips** with a wedge-shaped tool that is harder than the work.

Three things are needed for every cutting process:

- **Relative motion** between the tool and the work.
- **Interference** between them (the depth of cut).
- A **tool harder** than the work material at the cutting temperature.

The motions and the size of the cut are described by three **cutting parameters**:

| Parameter | Meaning | Formula or unit (turning) |
|---|---|---|
| **Cutting speed V** | Speed of the work surface past the cutting edge | V = πDN/1000 m/min (D in mm, N in rpm) |
| **Feed f** | Distance the tool moves in one revolution of the work | mm/rev |
| **Depth of cut d** | Thickness of the layer removed in one pass, measured at right angles to the machined surface | d = (D_{1} − D_{2})/2 mm |
| **Material removal rate** | Volume of metal removed per minute | MRR = 1000 V f d mm^{3}/min |

## 1.1.1 Orthogonal and oblique cutting

The two types differ in the angle between the cutting edge and the direction of the cutting velocity.

- **Orthogonal cutting (two-dimensional):** the cutting edge is **perpendicular (90°)** to the cutting velocity.
- **Oblique cutting (three-dimensional):** the cutting edge is **inclined** at an acute angle to the normal of the cutting velocity. This angle is the **inclination angle i**.

:::fig Orthogonal cutting and oblique cutting
type: draw
size: 460 127.1
poly 35 31.7 145 31.7 145 75.7 35 75.7 thin fill=grey
text 60 51.1 "work" center size=7
poly 260 31.7 370 31.7 370 75.7 260 75.7 thin fill=grey
text 285 51.1 "work" center size=7
poly 118 25.7 170 25.7 170 81.7 118 81.7 thin fill=blue
text 146 51.1 "tool" center size=7
line 118 25.7 118 81.7 red
arrow 172 93.7 132 93.7 navy
text 176 91.1 "V" left italic size=7.6
line 118 53.7 86 53.7 dash
arrow 114 53.7 88 53.7 gold
text 84 61.1 "chip" center size=6.8
line 118 81.7 118 101.7 dash
text 112 87.1 "90°" right size=7
text 90 105.1 "Orthogonal cutting" center bold size=7.6
poly 331.7 22.7 354.3 84.7 397.5 69 374.9 7 thin fill=blue
pline 331.7 22.7 354.3 84.7 red
text 365.6 42.9 "tool" center size=7
arrow 420 93.7 380 93.7 navy
text 424 91.1 "V" left italic size=7.6
line 343 53.7 343 101.7 dash
pline 343.0 53.7 359.4 98.8 dash
pline 358.0 95 357.0 95.4 356.0 95.7 354.9 96.1 353.9 96.3 352.8 96.6 351.7 96.8 350.6 97 349.6 97.2 348.5 97.4 347.4 97.5 346.3 97.6 345.2 97.6 344.1 97.7 343.0 97.7 thin
text 350 101.1 "i" center italic size=7.6
arrow 340 51.7 309.2 35.4 gold
text 301 23.1 "chip" center size=6.8
text 330 115.1 "Oblique cutting" center bold size=7.6
text 240 7.1 "top view; the cutting edge is shown in red" center italic size=6.8
:::

| Orthogonal cutting | Oblique cutting |
|---|---|
| Cutting edge is at 90° to the cutting velocity | Cutting edge is inclined to it |
| Chip flows over the rake face normal to the cutting edge | Chip flows sideways, at an angle to the normal of the edge |
| Chip coils in a tight flat spiral | Chip coils in a long helix |
| Two force components act on the tool | Three force components act |
| The cutting edge is longer than the width of cut | The edge may or may not be longer than the width of cut |
| Force acts on a small area, so heat per unit area is high and tool life is shorter | Force acts on a larger area, so tool life is longer |
| Examples: parting-off, slotting, facing the end of a tube, broaching | Examples: turning, drilling, helical milling, shaping with an inclined tool |

Most practical operations are oblique. Orthogonal cutting is studied first because it is simple and explains the main facts.

# 1.2 Classification of Cutting Tools

Cutting tools are grouped by the number of cutting edges that work.

**1. Single-point cutting tool.** One main cutting edge removes the metal. Used on lathes, shapers, planers, slotters and boring machines. By construction it may be:

- **Solid tool:** made from one piece of tool steel or HSS.
- **Brazed tool:** a carbide tip is brazed on a steel shank.
- **Insert (throw-away) tool:** an indexable insert is clamped on the holder and turned to a new edge when it is worn.

It may also be **right-hand** (cuts from right to left) or **left-hand** (cuts from left to right).

**2. Multi-point cutting tool.** Two or more cutting edges share the work, for example the **drill** (2 edges), **reamer, tap, milling cutter, hob, broach** and the **grinding wheel** (a very large number of grains).

| Single-point tool | Multi-point tool |
|---|---|
| One cutting edge in action | Several edges cut at once or one after another |
| Edge is in contact all the time, so it gets hot | Each tooth cuts for a short time and then cools |
| Smaller removal rate | Larger removal rate |
| Easy to make and to sharpen | Costly to make and to sharpen |
| Turning, shaping, boring tools | Drills, milling cutters, broaches |

# 1.3 Geometry of a Single-Point Cutting Tool

## 1.3.1 Parts of the tool

- **Shank:** the main body, held in the tool post.
- **Face (rake face):** the surface over which the chip flows.
- **Flank:** the surface below the cutting edge that faces the work. The **major flank** is below the side cutting edge and the **minor flank** is below the end cutting edge.
- **Base:** the bottom surface that rests in the tool holder.
- **Cutting edge:** the line where the face meets the flank. The **side (major) cutting edge** does most of the cutting; the **end (minor) cutting edge** makes a small part of it.
- **Nose:** the point where the two cutting edges meet. It is rounded with the **nose radius**.

:::fig Geometry of a single-point cutting tool
type: draw
size: 460 190
text 188 178 "Top view" center bold size=7.4
poly 50 118.6 58.5 166.6 206 166.6 206 103.7 96 103.7 thin fill=blue
pline 50.0 118.6 96.0 103.7 red
pline 50.0 118.6 58.5 166.6 red
line 50 118.6 50 176.6 dash
pline 58.7 167.8 58.1 167.9 57.5 168 56.8 168.1 56.2 168.2 55.6 168.3 55.0 168.4 54.4 168.4 53.7 168.5 53.1 168.5 52.5 168.5 51.9 168.6 51.2 168.6 50.6 168.6 50.0 168.6 thin
line 54.5 168.6 72 179.6 thin
dot 54.5 168.6
text 75 177 "end cutting edge angle" left size=6.8
line 96 103.7 34 103.7 dash
pline 58.0 116 57.7 115.2 57.4 114.3 57.2 113.4 57.0 112.6 56.8 111.7 56.6 110.8 56.5 109.9 56.4 109 56.3 108.1 56.2 107.2 56.1 106.3 56.0 105.4 56.0 104.6 56.0 103.7 thin
line 56 109.7 40 93.7 thin
text 18 86.1 "side cutting edge angle" left size=6.8
line 50 118.6 34 128.6 thin
text 32 134 "nose" center size=6.8
text 150 136 "shank" center size=7
text 104 124 "face" center size=7
text 170 79 "Side view" center bold size=7.4
poly 50 62.6 98 54.1 98 66.6 206 66.6 206 18.6 57 18.6 thin fill=blue
line 50 62.6 116 62.6 dash
pline 87.4 56 87.5 56.5 87.6 56.9 87.6 57.4 87.7 57.9 87.8 58.3 87.8 58.8 87.9 59.3 87.9 59.8 87.9 60.2 88.0 60.7 88.0 61.2 88.0 61.7 88.0 62.1 88.0 62.6 thin
line 89 59.6 108 48.6 thin
text 111 44 "back rake" left size=6.8
line 50 62.6 50 12.6 dash
pline 50.0 28.6 50.4 28.6 50.8 28.6 51.1 28.6 51.5 28.6 51.9 28.7 52.3 28.7 52.7 28.7 53.0 28.7 53.4 28.8 53.8 28.8 54.2 28.9 54.6 28.9 54.9 29 55.3 29 thin
line 53 28.6 72 31.6 thin
text 75 29 "end relief" left size=6.8
text 130 7 "base" center size=6.8
text 340 154 "End view" center bold size=7.4
poly 300 112.6 380 92.7 380 50.6 309.8 50.6 thin fill=blue
line 300 112.6 388 112.6 dash
pline 354.3 99.1 354.6 100 354.8 101 355.0 101.9 355.1 102.9 355.3 103.8 355.5 104.8 355.6 105.8 355.7 106.7 355.8 107.7 355.9 108.7 355.9 109.7 356.0 110.6 356.0 111.6 356.0 112.6 thin
line 357 105.6 374 127.6 thin
text 376 128 "side rake" left size=6.8
line 300 112.6 300 44.6 dash
pline 300.0 66.6 300.5 66.6 301.0 66.6 301.5 66.6 302.1 66.6 302.6 66.7 303.1 66.7 303.6 66.7 304.1 66.8 304.6 66.8 305.2 66.9 305.7 66.9 306.2 67 306.7 67.1 307.2 67.2 thin
line 304 67.6 320 72.6 thin
text 323 70 "side relief" left size=6.8
text 340 39 "base" center size=6.8
line 297 112.6 278 126.6 thin
text 276 128 "cutting edge" center size=6.8
:::

## 1.3.2 Tool angles and what they do

| Angle | Meaning | Effect |
|---|---|---|
| **Back rake angle** | Slope of the face from the nose towards the shank, seen from the side | Guides the chip away from the work. A larger rake lowers force and power but weakens the edge |
| **Side rake angle** | Slope of the face away from the side cutting edge | Lets the chip flow to the side; lowers the force |
| **End relief angle** | Angle between the end flank and a line at right angles to the base | Stops the flank from rubbing on the machined surface |
| **Side relief angle** | Angle between the side flank and a line at right angles to the base | Lets the tool feed sideways without rubbing |
| **End cutting edge angle** | Angle between the end cutting edge and a line at right angles to the shank | Keeps the end edge clear of the finished surface |
| **Side cutting edge angle (lead angle)** | Angle between the side cutting edge and the side of the shank | Spreads the cut over a longer edge, so the chip is thinner and tool life longer |
| **Nose radius** | Radius of the rounded point | Stronger point and better finish; if too large it causes chatter |

**Rake angle can be positive, zero or negative.**

- **Positive rake:** face slopes down away from the edge. Low force. Used for soft, ductile metals with HSS tools.
- **Zero rake:** used for brass and cast iron, and for form tools.
- **Negative rake:** face slopes up away from the edge. Very strong edge. Used with carbide and ceramic tools, for hard materials and interrupted cuts.

## 1.3.3 Tool signature

The **tool signature** (tool designation) is a series of numbers that gives the angles and the nose radius of a tool in a fixed order. In the **ASA (American Standards Association) system** the order is:

**Back rake – Side rake – End relief – Side relief – End cutting edge angle – Side cutting edge angle – Nose radius**

:::note Example 1 (reading a tool signature)
Explain the signature 8 – 14 – 6 – 6 – 8 – 15 – 1 (ASA).
Back rake = **8°**; side rake = **14°**; end relief = **6°**; side relief = **6°**; end cutting edge angle = **8°**; side cutting edge angle = **15°**; nose radius = **1 mm**.
The face has positive rake in both directions, so the tool suits a ductile material such as mild steel.
:::

In the **ORS (orthogonal rake system)** the order is: inclination angle – orthogonal rake angle – side relief angle – end relief angle – auxiliary (end) cutting edge angle – approach angle – nose radius.

# 1.4 Mechanics of Chip Formation

As the tool moves into the work, the metal just ahead of the cutting edge is **compressed**. The stress rises until the metal **yields and shears** along a narrow zone that runs from the cutting edge to the free surface. The sheared metal then flows up the rake face as the chip.

:::fig Chip formation: t1 = uncut chip thickness, t2 = chip thickness
type: draw
size: 460 147
poly 100 63 191.6 63 250 37 370 37 370 7 100 7 thin fill=grey
poly 250 37 269.6 129 335.6 129 316 45.1 thin fill=blue
poly 191.6 63 250 37 267.9 121.1 207 135.3 thin fill=cream
line 250 37 191.6 63 red
line 250 37 250 141 dash
pline 267.5 119.2 266.2 119.4 265.0 119.7 263.8 119.9 262.5 120.1 261.3 120.2 260.0 120.4 258.8 120.5 257.5 120.7 256.3 120.8 255.0 120.8 253.8 120.9 252.5 121 251.3 121 250.0 121 thin
text 258 131.4 "α" center size=8
line 250 37 132 37 dash
pline 218.9 50.8 218.5 49.9 218.2 48.9 217.8 48 217.5 47 217.2 46 217.0 45.1 216.7 44.1 216.5 43.1 216.4 42.1 216.2 41.1 216.1 40 216.1 39 216.0 38 216.0 37 thin
text 208.9 43.1 "φ" center size=8
dim 122.0 37 122.0 63 ""
text 128 47.4 "t1" left size=7.4
dim 201.3 108.7 262.5 95.7 ""
text 225.2 108.1 "t2" center size=7.4
text 255 26.4 "A" center bold size=7.4
text 186.6 67.4 "B" center bold size=7.4
text 302 86.4 "tool" center bold size=7.6
text 160 20.4 "work" center bold size=7.6
line 220.8 50 146 103 thin
dot 220.8 50
text 143 100.4 "primary shear zone" right size=6.8
text 143 91.4 "(shear plane AB)" right size=6.4
line 255 60.5 380 113 thin
dot 255.0 60.5
text 383 110.4 "secondary zone" left size=6.8
text 383 101.4 "(chip rubs on the face)" left size=6.4
line 259 38 380 61 thin
dot 259.0 38
text 383 58.4 "tertiary zone" left size=6.8
text 383 49.4 "(flank rubs on the work)" left size=6.4
arrow 372 137 332 137 navy
text 376 134.4 "tool moves" left size=6.8
:::

- **Primary shear zone (shear plane AB):** the main plastic deformation. It is so thin that it is treated as a plane inclined at the **shear angle φ** to the cutting direction.
- **Secondary shear zone:** along the rake face, where the chip rubs on the tool.
- **Tertiary zone:** at the flank, where the fresh surface rubs on the tool.

The chip thickness t_{2} is always **larger** than the uncut chip thickness t_{1}. The chip is therefore shorter than the length of cut, and it moves more slowly than the work.

## 1.4.1 Types of chips

:::fig The three types of chips
type: draw
size: 460 112.6
poly 26 58.6 57.1 58.6 92 41.6 138 41.6 138 21.6 26 21.6 thin fill=grey
poly 92 41.6 106.5 99.6 146.5 99.6 132 46.5 thin fill=blue
poly 57.1 58.6 92 41.6 105.1 94 68.4 103.7 thin fill=cream
line 94.4 51.3 62.6 67.3 cons
line 96.8 61 65 77 cons
line 99.3 70.7 67.4 86.7 cons
line 101.7 80.4 69.8 96.4 cons
text 86 7 "Continuous chip" center bold size=7.4
poly 180 58.6 211.1 58.6 246 41.6 292 41.6 292 21.6 180 21.6 thin fill=grey
poly 246 41.6 250.1 99.6 290.1 99.6 286 46.5 thin fill=blue
poly 211.1 58.6 246 41.6 245 53.6 210.1 67.6 thin fill=cream
poly 223.9 72.4 238.5 76.1 237.6 85.2 224.3 84.1 thin fill=cream
poly 213.1 84.6 225.2 93.5 221 101.7 209.1 95.6 thin fill=cream
poly 226.8 97.6 240.5 91.6 245.5 99.3 234.3 106.6 thin fill=cream
poly 206 72.4 212 86.1 204.3 91.1 197 79.9 thin fill=cream
text 240 7 "Discontinuous chip" center bold size=7.4
poly 334 58.6 361.8 58.6 400 41.6 446 41.6 446 21.6 334 21.6 thin fill=grey
poly 400 41.6 414.5 99.6 454.5 99.6 440 46.5 thin fill=blue
poly 361.8 58.6 393 42.6 398 53.6 413.1 94 372.9 103.2 thin fill=cream
poly 402 40.1 393 42.1 397 51.6 404.8 61 thin fill=pink
line 398 45.6 366 73.6 thin
dot 398.0 45.6
text 363 71 "built-up edge" right size=6.6
text 394 7 "With built-up edge" center bold size=7.4
:::

| Type | How it forms | Conditions | Effect |
|---|---|---|---|
| **Continuous chip** | The metal flows as a long ribbon without breaking | Ductile material, high speed, small feed and depth, large rake angle, sharp tool, good cutting fluid | Good finish, steady force, low power. The long chip can tangle, so a **chip breaker** is used |
| **Discontinuous chip** | The metal breaks into small separate pieces | Brittle material (cast iron, bronze); or ductile material at very low speed, large feed and small rake | Easy to dispose of. Force varies, which can cause chatter |
| **Continuous chip with built-up edge (BUE)** | High pressure and heat weld particles of the chip to the tool point. The lump grows, breaks off and forms again | Ductile material at low or medium speed, small rake, high friction, no coolant | Rough surface, because pieces of the edge stick to the work; changes the tool geometry; may chip the tool |

**How to reduce a built-up edge:** raise the cutting speed, increase the rake angle, use a cutting fluid, reduce the feed, and use a tool material with low friction.

# 1.5 Shear Angle

## 1.5.1 Chip thickness ratio

The **chip thickness ratio (cutting ratio)** is

r = t_{1}/t_{2} = l_{2}/l_{1} = V_{c}/V (always less than 1)

where l_{1} = length of the uncut chip, l_{2} = length of the chip, V_{c} = chip velocity. The equal ratios come from the fact that the volume does not change: t_{1}·b·l_{1} = t_{2}·b·l_{2}. Its inverse, 1/r, is the **chip reduction coefficient**.

## 1.5.2 Derivation of the shear angle

In the figure of section 1.4, AB is the shear plane, A is the cutting edge, and α is the rake angle.

From the triangle on the work side: t_{1} = AB sin φ

From the triangle on the chip side: t_{2} = AB cos(φ − α)

Divide the two:

r = t_{1}/t_{2} = sin φ / cos(φ − α)

r (cos φ cos α + sin φ sin α) = sin φ

Divide by cos φ:

r cos α + r tan φ sin α = tan φ

**tan φ = r cos α / (1 − r sin α)**

**Measuring it:** measure the chip thickness with a ball-ended micrometer, or the chip length, find r, and then use the formula.

:::note Example 2 (shear angle from the chip length)
A bar of 60 mm diameter has a 6 mm wide slot along its length, so that the chip breaks once in every revolution. It is turned with a tool of 12° rake angle. The average length of the chip pieces is 74 mm. Find the shear angle.
Uncut length in one revolution: l_{1} = π × 60 − 6 = 182.5 mm.
r = l_{2}/l_{1} = 74/182.5 = **0.4055**.
tan φ = 0.4055 cos 12° / (1 − 0.4055 sin 12°) = 0.3966/0.9157 = 0.4331, so φ = **23.4°**.
:::

## 1.5.3 Significance of the shear angle

- A **large shear angle** gives a **short shear plane**, so the shear area is small. The cutting force, the power and the heat are low and the chip is thin.
- A **small shear angle** gives a long shear plane, a thick chip, a large force and more heat.
- The shear angle increases when the **rake angle increases** or the **friction decreases** (higher speed, cutting fluid, smooth tool face).
- It therefore shows how efficient the cutting is and how easily a material can be machined.

## 1.5.4 Shear strain and velocities

**Shear strain:** γ = cot φ + tan(φ − α)

**Velocities.** Three velocities act at the cutting edge: the **cutting velocity V** (tool relative to work), the **chip velocity V_{c}** (chip relative to tool, along the rake face), and the **shear velocity V_{s}** (chip relative to work, along the shear plane). They form a closed triangle.

:::fig Velocity triangle
type: draw
size: 460 108.6
arrow 110 18.6 300 18.6 navy
arrow 300 18.6 127.8 102.6 red
arrow 110 18.6 127.8 102.6 gold
text 205 7 "V (cutting velocity)" center size=7.2
text 232 64 "shear velocity Vs" left size=7.2
text 104 58 "chip velocity Vc" right size=7.2
pline 269.4 33.5 269.0 32.5 268.5 31.5 268.1 30.5 267.8 29.4 267.4 28.4 267.1 27.3 266.9 26.2 266.6 25.2 266.4 24.1 266.3 23 266.2 21.9 266.1 20.8 266.0 19.7 266.0 18.6 thin
text 259.1 25.4 "φ" center size=8
line 110 18.6 110 84.6 dash
pline 121.2 71.4 120.4 71.6 119.6 71.7 118.8 71.9 118.0 72 117.2 72.1 116.4 72.2 115.6 72.3 114.8 72.4 114.0 72.4 113.2 72.5 112.4 72.5 111.6 72.6 110.8 72.6 110.0 72.6 thin
text 116 88 "α" center size=8
:::

Using the sine rule in this triangle:

V/sin(90° − φ + α) = V_{c}/sin φ = V_{s}/sin(90° − α)

**V_{c} = V sin φ / cos(φ − α) = rV** and **V_{s} = V cos α / cos(φ − α)**

# 1.6 Merchant Circle Diagram

**M. E. Merchant** showed that all the forces acting on the chip in orthogonal cutting can be drawn in **one circle**, whose diameter is the resultant force R.

**Assumptions**

- The tool is perfectly sharp and does not rub on its flank.
- The cutting is orthogonal, and the depth of cut is constant.
- The shear surface is a plane that starts at the cutting edge.
- The cutting velocity is uniform and the chip is continuous, without a built-up edge.
- The width of the chip does not change.
- The chip is a separate body in equilibrium under two equal and opposite resultant forces.

**Forces**

- **Cutting force F_{c}** in the direction of cutting and **thrust force F_{t}** at right angles to it. These two are measured with a dynamometer.
- **Shear force F_{s}** along the shear plane and **normal force F_{n}** on the shear plane.
- **Friction force F** along the rake face and **normal force N** on the rake face.

Each pair has the same resultant R.

:::fig Merchant circle diagram
type: draw
size: 460 199.3
poly 130 145.3 245.7 145.3 300 121.3 370 121.3 370 113.3 130 113.3 thin fill=white
poly 300 121.3 310.9 183.3 350.9 183.3 340 126.2 thin fill=grey
poly 245.7 145.3 300 121.3 309.7 176.4 254.1 192.7 thin fill=white
circle 225.8 88.3 81.3 blue
arrow 300 121.3 151.5 121.3 navy
arrow 151.5 121.3 151.5 55.3 navy
arrow 300 121.3 151.5 55.3 red
arrow 300 121.3 200.2 165.4 gold
arrow 200.2 165.4 151.5 55.3 gold
arrow 300 121.3 284.2 31.9 thick
arrow 284.2 31.9 151.5 55.3 thick
text 208 125.7 "Fc" center bold size=8
text 160.5 84.7 "Ft" center bold size=8
text 222 74.7 "R" center bold size=8
text 234 156.7 "Fs" center bold size=8
text 171.5 135.7 "Fn" center bold size=8
text 298 72.7 "F" center bold size=8
text 208 32.7 "N" center bold size=8
pline 257.9 139.9 257.4 138.6 256.9 137.4 256.4 136.1 256.0 134.8 255.6 133.5 255.3 132.1 255.0 130.8 254.7 129.5 254.5 128.1 254.3 126.8 254.2 125.4 254.1 124 254.0 122.7 254.0 121.3 thin
text 247.2 129.9 "φ" center size=8
line 300 121.3 300 193.3 dash
pline 309.0 172.5 308.4 172.6 307.8 172.7 307.1 172.8 306.5 172.9 305.8 173 305.2 173 304.5 173.1 303.9 173.2 303.2 173.2 302.6 173.2 301.9 173.3 301.3 173.3 300.6 173.3 300.0 173.3 thin
text 305 178.7 "α" center size=8
pline 190.9 48.4 191.2 50 191.3 51.7 191.5 53.4 191.5 55.1 191.5 56.8 191.4 58.5 191.2 60.2 191.0 61.8 190.6 63.5 190.3 65.2 189.8 66.8 189.3 68.4 188.7 70 188.1 71.5 thin
text 200.1 58.7 "β" center size=8
text 334 162.7 "tool" center size=7
text 307 111.7 "A" center bold size=7.4
:::

**How to draw the diagram**

1. Draw F_{c} horizontally and F_{t} vertically to scale from the tool point A, and join them to get R.
2. Draw a circle with R as the diameter.
3. Draw the rake face from A at the angle α to the vertical, and extend it to the circle. The length inside the circle is F. Join its end to the end of R to get N.
4. Draw the shear plane from A at the angle φ. The length inside the circle is F_{s}. Join its end to the end of R to get F_{n}.
5. The angle between R and N is the **friction angle β**.

**Force relations from the diagram**

| Quantity | Relation |
|---|---|
| Friction force | F = F_{c} sin α + F_{t} cos α |
| Normal force on the rake face | N = F_{c} cos α − F_{t} sin α |
| Coefficient of friction | μ = tan β = F/N = (F_{t} + F_{c} tan α)/(F_{c} − F_{t} tan α) |
| Shear force | F_{s} = F_{c} cos φ − F_{t} sin φ |
| Normal force on the shear plane | F_{n} = F_{c} sin φ + F_{t} cos φ |
| Area of the shear plane | A_{s} = b t_{1}/sin φ |
| Shear stress | τ = F_{s}/A_{s} = (F_{c} cos φ − F_{t} sin φ) sin φ/(b t_{1}) |
| Normal stress | σ = F_{n}/A_{s} |
| Cutting power | P = F_{c} V/60 watt (F_{c} in N, V in m/min) |
| Specific cutting energy | u = F_{c}/(b t_{1}) N/mm^{2} |

Here b is the width of cut. In orthogonal turning with a zero side cutting edge angle, t_{1} = feed and b = depth of cut.

:::note Example 3 (complete force analysis)
In orthogonal cutting the rake angle is 10°, the uncut chip thickness 0.25 mm, the chip thickness 0.60 mm, the width of cut 2.5 mm, and the cutting speed 120 m/min. The dynamometer shows F_{c} = 900 N and F_{t} = 400 N. Find the shear angle, the coefficient of friction, the shear stress, the chip and shear velocities, and the power.

**Shear angle:** r = 0.25/0.60 = 0.4167. tan φ = 0.4167 cos 10°/(1 − 0.4167 sin 10°) = 0.4423, so φ = **23.86°**.

**Friction:** F = 900 sin 10° + 400 cos 10° = **550.2 N**. N = 900 cos 10° − 400 sin 10° = **816.9 N**. μ = 550.2/816.9 = **0.674** and β = **33.96°**.

**Shear stress:** F_{s} = 900 cos 23.86° − 400 sin 23.86° = **661.3 N**. A_{s} = 2.5 × 0.25/sin 23.86° = 1.545 mm^{2}. τ = 661.3/1.545 = **428 N/mm^{2}**.

**Velocities:** V_{c} = 0.4167 × 120 = **50 m/min**. V_{s} = 120 cos 10°/cos 13.86° = **121.7 m/min**.

**Power:** P = 900 × 120/60 = **1800 W = 1.8 kW**.

**Check:** shear power F_{s}V_{s}/60 = 1341.5 W, friction power F V_{c}/60 = 458.5 W; the sum is 1800 W.
:::

## 1.6.1 Merchant's shear angle relation

From the circle, R = F_{c}/cos(β − α) and F_{s} = R cos(φ + β − α). Since F_{s} = τ b t_{1}/sin φ,

F_{c} = τ b t_{1} cos(β − α) / [sin φ cos(φ + β − α)]

Merchant assumed that the metal shears at the angle for which the **cutting force (and the work) is least**. The force is least when the denominator is largest:

d/dφ [sin φ cos(φ + β − α)] = cos φ cos(φ + β − α) − sin φ sin(φ + β − α) = 0

cos(2φ + β − α) = 0, so 2φ + β − α = 90°

**φ = 45° + α/2 − β/2**

This shows again that the shear angle increases with the rake angle and decreases with friction. Another well-known relation is that of **Lee and Shaffer**: φ = 45° + α − β.

:::note Example 4 (cutting force from Merchant's relation)
A tube is cut orthogonally with a tool of 10° rake angle. The width of cut is 3 mm, the uncut thickness 0.2 mm, the coefficient of friction 0.5, and the shear strength of the work 350 N/mm^{2}. Find the shear angle, F_{c} and F_{t}.
β = tan^{−1} 0.5 = 26.57°. φ = 45 + 10/2 − 26.57/2 = **36.72°**.
F_{c} = 350 × 3 × 0.2 × cos 16.57°/(sin 36.72° × cos 53.28°) = 201.3/0.3574 = **563 N**.
F_{t} = F_{c} tan(β − α) = 563 × tan 16.57° = **167.5 N**.
:::

# 1.7 Cutting Tool Materials and Applications

A tool material must be **harder than the work**, keep its hardness when hot (**hot hardness**), be **tough** enough to take shocks, **resist wear**, have low friction and a reasonable cost.

| Material | Main contents | Works up to about | Applications |
|---|---|---|---|
| **High carbon steel** | 0.8 to 1.3% C | 200 to 250 °C | Hand tools, files, taps, drills for wood and soft metals at low speed |
| **High speed steel (HSS)** | 18% W, 4% Cr, 1% V (18-4-1) | 600 °C | Drills, taps, reamers, milling cutters, broaches, form tools |
| **Cast cobalt alloy (stellite)** | Co, Cr, W | 800 °C | Rough turning of cast iron and steel; wear parts |
| **Cemented carbide** | WC (with TiC, TaC) in a cobalt binder | 1000 °C | Turning and milling inserts for steel, cast iron and non-ferrous metals at high speed |
| **Coated carbide** | Carbide with a thin layer of TiN, TiC, TiAlN or Al_{2}O_{3} | 1100 °C | Most general turning and milling work today |
| **Ceramics** | Al_{2}O_{3} or Si_{3}N_{4} | 1200 to 1400 °C | High-speed finishing of cast iron and hard steel; needs a rigid machine |
| **Cubic boron nitride (CBN)** | BN crystals on a carbide base | 1400 °C | Hardened steel (above 45 HRC), chilled iron, nickel alloys |
| **Diamond** | Carbon | 650 to 800 °C in air | Aluminium, copper, glass, plastics, composites. Not for steel, because carbon reacts with hot iron |

Module 3 describes these materials in detail.

# 1.8 The Lathe

The **lathe** is a machine tool that produces mainly **cylindrical surfaces**. The work is held and **rotated**, while a single-point tool is **fed** along or across the axis.

## 1.8.1 Parts of a centre lathe

:::fig Main parts of a centre lathe
type: draw
size: 460 165.4
poly 40 37 420 37 420 55 40 55 thin fill=grey
poly 52 7 104 7 98 37 58 37 thin fill=grey
poly 360 7 412 7 406 37 366 37 thin fill=grey
poly 42 55 110 55 110 127 42 127 thin fill=blue
poly 51 119.5 101 119.5 101 122.5 51 122.5 thin fill=white
circle 60.0 103 6.0 thin fill=white
circle 80.0 103 6.0 thin fill=white
circle 98.0 103 6.0 thin fill=white
poly 110 88 120 88 120 106 110 106 thin fill=cream
poly 120 76 134 76 134 118 120 118 thin fill=cream
poly 129 106 137 106 137 112 129 112 thin fill=grey
poly 129 82 137 82 137 88 129 88 thin fill=grey
poly 137 90 287 90 287 104 137 104 thin fill=pink
poly 350 55 410 55 404 83 404 109 360 109 360 83 thin fill=blue
poly 324 93 360 93 360 101 324 101 thin fill=cream
poly 324 101 287 97 324 93 thin fill=cream
circle 414.0 97 8.0 thin fill=white
line 414 85 414 109 thin
poly 190 55 274 55 274 67 190 67 thin fill=green
poly 209 67 255 67 255 75 209 75 thin fill=cream
poly 217 75 247 75 247 81 217 81 thin fill=lav
poly 225 81 239 81 239 91 225 91 thin fill=grey
poly 225 87 238 87 238 91 229 91 thin fill=blue
poly 202 31 262 31 262 55 202 55 thin fill=green
circle 216.0 43 5.0 thin fill=white
poly 100 45 200 45 200 49 100 49 thin fill=grey
line 101 45 103 49 cons
line 105 45 107 49 cons
line 109 45 111 49 cons
line 113 45 115 49 cons
line 117 45 119 49 cons
line 121 45 123 49 cons
line 125 45 127 49 cons
line 129 45 131 49 cons
line 133 45 135 49 cons
line 137 45 139 49 cons
line 141 45 143 49 cons
line 145 45 147 49 cons
line 149 45 151 49 cons
line 153 45 155 49 cons
line 157 45 159 49 cons
line 161 45 163 49 cons
line 165 45 167 49 cons
line 169 45 171 49 cons
line 173 45 175 49 cons
line 177 45 179 49 cons
line 181 45 183 49 cons
line 185 45 187 49 cons
line 189 45 191 49 cons
line 193 45 195 49 cons
line 197 45 199 49 cons
poly 262 45 366 45 366 49 262 49 thin fill=grey
line 263 45 265 49 cons
line 267 45 269 49 cons
line 271 45 273 49 cons
line 275 45 277 49 cons
line 279 45 281 49 cons
line 283 45 285 49 cons
line 287 45 289 49 cons
line 291 45 293 49 cons
line 295 45 297 49 cons
line 299 45 301 49 cons
line 303 45 305 49 cons
line 307 45 309 49 cons
line 311 45 313 49 cons
line 315 45 317 49 cons
line 319 45 321 49 cons
line 323 45 325 49 cons
line 327 45 329 49 cons
line 331 45 333 49 cons
line 335 45 337 49 cons
line 339 45 341 49 cons
line 343 45 345 49 cons
line 347 45 349 49 cons
line 351 45 353 49 cons
line 355 45 357 49 cons
line 359 45 361 49 cons
line 363 45 365 49 cons
poly 100 38.5 200 38.5 200 41.5 100 41.5 thin fill=white
poly 262 38.5 366 38.5 366 41.5 262 41.5 thin fill=white
poly 52 38 100 38 100 54 52 54 thin fill=cream
line 76 119 64 143 thin
dot 76.0 119
text 64 145.4 "headstock" center size=6.8
line 127 111 130 151 thin
dot 127.0 111
text 130 153.4 "chuck" center size=6.8
line 180 101 186 143 thin
dot 180.0 101
text 186 145.4 "work" center size=6.8
line 233 87 240 151 thin
dot 233.0 87
text 240 153.4 "tool post" center size=6.8
line 246 78 300 139 thin
dot 246.0 78
text 300 141.4 "compound rest" center size=6.8
line 382 105 390 143 thin
dot 382.0 105
text 390 145.4 "tailstock" center size=6.8
line 306 97 352 151 thin
dot 306.0 97
text 352 153.4 "dead centre" center size=6.8
line 212 71 168 69 thin
dot 212.0 71
text 165 66.4 "cross slide" right size=6.8
line 268 62 300 71 thin
dot 268.0 62
text 303 68.4 "saddle" left size=6.8
line 244 37 250 17 thin
dot 244.0 37
text 250 9.4 "apron" center size=6.8
line 310 47 316 21 thin
dot 310.0 47
text 316 13.4 "lead screw" center size=6.8
line 150 40 154 17 thin
dot 150.0 40
text 154 9.4 "feed rod" center size=6.8
line 84 41 24 23 thin
dot 84.0 41
text 24 15.4 "feed gearbox" center size=6.8
line 414 46 436 29 thin
dot 414.0 46
text 436 21.4 "bed" center size=6.8
:::

- **Bed:** a heavy cast-iron base with accurate V and flat **guideways**. It carries all other parts, absorbs vibration, and guides the carriage and the tailstock.
- **Headstock:** fixed at the left end. It holds the hollow **main spindle**, its bearings, and the **speed-changing gears** or cone pulley. The spindle nose carries the chuck or face plate.
- **Tailstock:** slides along the bed at the right end and can be clamped anywhere. Its sleeve (quill) holds the **dead centre** for long work, or a drill or reamer. The body can be shifted sideways for taper turning.
- **Carriage:** moves the tool. Its parts are:
  - **Saddle:** H-shaped casting that slides on the bed.
  - **Cross slide:** moves the tool at right angles to the axis (depth of cut, facing).
  - **Compound rest:** sits on the cross slide and can be **swivelled** to an angle for short tapers.
  - **Tool post:** clamps the tool.
  - **Apron:** the front part, with the gears and clutches for automatic feed and the **half nut** for thread cutting.
- **Feed gearbox:** gives different feeds to the feed rod and the lead screw.
- **Feed rod:** a plain shaft with a keyway that drives the automatic feed for turning and facing.
- **Lead screw:** a long accurate screw that moves the carriage in **thread cutting** only.

**Specification of a lathe:** swing over the bed (largest diameter of work), distance between centres (longest work), swing over the carriage, spindle bore, number and range of spindle speeds, number of feeds, pitch of the lead screw, and motor power.

## 1.8.2 Accessories of a lathe

Accessories hold or support the work and the tool.

:::fig Common lathe accessories
type: draw
size: 460 95.6
circle 58.0 55.6 34.0 thin fill=blue
poly 62 67.6 64 84.6 52 84.6 54 67.6 thin fill=cream
poly 45.6 53.1 29.9 46.3 35.9 35.9 49.6 46.1 thin fill=cream
poly 66.4 46.1 80.1 35.9 86.1 46.3 70.4 53.1 thin fill=cream
circle 58.0 55.6 12.0 thin fill=pink
text 58 7 "3-jaw chuck" center bold size=7
circle 144.0 55.6 34.0 thin fill=blue
poly 155 50.6 173 50.6 173 60.6 155 60.6 thin fill=cream
poly 149 66.6 149 84.6 139 84.6 139 66.6 thin fill=cream
poly 133 60.6 115 60.6 115 50.6 133 50.6 thin fill=cream
poly 139 44.6 139 26.6 149 26.6 149 44.6 thin fill=cream
poly 133 44.6 155 44.6 155 66.6 133 66.6 thin fill=pink
text 144 7 "4-jaw chuck" center bold size=7
circle 230.0 55.6 34.0 thin fill=blue
circle 230.0 55.6 7.0 thin fill=white
poly 241 63 253 75 249.4 78.6 237.4 66.6 thin fill=white
poly 222.6 66.6 210.6 78.6 207 75 219 63 thin fill=white
poly 219 48.2 207 36.2 210.6 32.6 222.6 44.6 thin fill=white
poly 237.4 44.6 249.4 32.6 253 36.2 241 48.2 thin fill=white
text 230 7 "face plate" center bold size=7
circle 316.0 59.6 30.0 thin fill=blue
circle 316.0 59.6 19.0 thin fill=white
poly 292 31.6 340 31.6 346 23.6 286 23.6 thin fill=grey
circle 316.0 59.6 8.0 thin fill=pink
poly 318.5 67.6 318.5 87.6 313.5 87.6 313.5 67.6 thin fill=cream
poly 307.8 57.8 290.5 47.8 293 43.4 310.3 53.4 thin fill=cream
poly 321.7 53.4 339 43.4 341.5 47.8 324.2 57.8 thin fill=cream
text 316 7 "steady rest" center bold size=7
poly 366 62.6 434 64.6 434 46.6 366 48.6 thin fill=cream
poly 383 39.6 417 39.6 417 71.6 383 71.6 thin fill=pink
poly 366 62.6 434 64.6 434 46.6 366 48.6 thin fill=cream
line 358 55.6 442 55.6 center
text 402 78 "hollow work" center size=6.6
text 404 7 "mandrel" center bold size=7
:::

| Accessory | Use |
|---|---|
| **Three-jaw (universal) chuck** | All jaws move together, so round and hexagonal work is centred by itself. Quick, but less grip |
| **Four-jaw (independent) chuck** | Each jaw moves alone. Holds square, irregular and eccentric work with a strong grip; centring takes time |
| **Collet chuck** | Split sleeve that grips bar stock quickly and accurately |
| **Magnetic chuck** | Holds thin steel parts that jaws would bend |
| **Face plate** | Large slotted disc on which odd-shaped work is clamped with bolts, T-nuts and angle plates |
| **Driving plate and lathe dog (carrier)** | The dog is clamped on work held between centres, and the driving plate turns it |
| **Centres** | The **live centre** in the headstock turns with the work; the **dead centre** in the tailstock is fixed and needs grease, or a revolving centre is used |
| **Mandrel** | A slightly tapered bar pressed into the bore of hollow work, so that the outside runs true with the bore |
| **Steady rest** | Bolted to the bed; three jaws support a long slender shaft at one place |
| **Follower rest** | Bolted to the saddle; moves with the tool and supports the shaft just behind the cut |

## 1.8.3 Operations carried out on a lathe

:::fig Operations on a lathe (red arrows show the feed)
type: draw
size: 460 177.6
poly 17 127.6 29 127.6 29 171.6 17 171.6 thin fill=grey
text 60 105 "plain turning" center bold size=7
poly 29 134.6 55 134.6 55 164.6 29 164.6 thin fill=pink
poly 55 138.6 95 138.6 95 160.6 55 160.6 thin fill=pink
poly 56 138.6 51 122.6 64 122.6 60 135.6 thin fill=blue
arrow 53 118.6 33 118.6 red
poly 129 127.6 141 127.6 141 171.6 129 171.6 thin fill=grey
text 172 105 "facing" center bold size=7
poly 141 134.6 197 134.6 197 164.6 141 164.6 thin fill=pink
poly 197 145.6 215 147.6 215 139.6 201 139.6 thin fill=blue
arrow 221 135.6 221 159.6 red
poly 241 127.6 253 127.6 253 171.6 241 171.6 thin fill=grey
text 284 105 "taper turning" center bold size=7
poly 253 165.6 265 165.6 319 157.6 319 141.6 265 133.6 253 133.6 thin fill=pink
poly 293 137.6 288 121.6 301 121.6 297 134.6 thin fill=blue
arrow 325 127.6 303 123.6 red
poly 353 127.6 365 127.6 365 171.6 353 171.6 thin fill=grey
text 396 105 "thread cutting" center bold size=7
poly 365 140.6 431 140.6 431 158.6 365 158.6 thin fill=pink
line 377 140.6 380 158.6 thin
line 383 140.6 386 158.6 thin
line 389 140.6 392 158.6 thin
line 395 140.6 398 158.6 thin
line 401 140.6 404 158.6 thin
line 407 140.6 410 158.6 thin
line 413 140.6 416 158.6 thin
line 419 140.6 422 158.6 thin
line 425 140.6 428 158.6 thin
poly 403 141.6 399 134.6 399 123.6 407 123.6 407 134.6 thin fill=blue
arrow 393 121.6 373 121.6 red
poly 17 29.6 29 29.6 29 73.6 17 73.6 thin fill=grey
text 60 7 "drilling" center bold size=7
poly 29 35.6 77 35.6 77 67.6 29 67.6 thin fill=pink
poly 53 47.6 77 47.6 77 55.6 53 55.6 thin fill=white
poly 51 51.6 55 55.6 101 55.6 101 47.6 55 47.6 thin fill=blue
arrow 101 63.6 83 63.6 red
poly 129 29.6 141 29.6 141 73.6 129 73.6 thin fill=grey
text 172 7 "boring" center bold size=7
poly 141 34.6 189 34.6 189 68.6 141 68.6 thin fill=pink
poly 141 43.6 189 43.6 189 59.6 141 59.6 thin fill=white
poly 159 48.1 215 48.1 215 53.1 159 53.1 thin fill=blue
poly 159 48.6 161 43.6 166 48.6 thin fill=blue
arrow 217 61.6 197 61.6 red
poly 241 29.6 253 29.6 253 73.6 241 73.6 thin fill=grey
text 284 7 "knurling" center bold size=7
poly 253 39.6 319 39.6 319 63.6 253 63.6 thin fill=pink
line 273 39.6 283 63.6 cons
line 283 39.6 273 63.6 cons
line 278 39.6 288 63.6 cons
line 288 39.6 278 63.6 cons
line 283 39.6 293 63.6 cons
line 293 39.6 283 63.6 cons
line 288 39.6 298 63.6 cons
line 298 39.6 288 63.6 cons
line 293 39.6 303 63.6 cons
line 303 39.6 293 63.6 cons
line 298 39.6 308 63.6 cons
line 308 39.6 298 63.6 cons
circle 287.0 33.6 6.0 thin fill=cream
poly 283 18.6 291 18.6 291 28.6 283 28.6 thin fill=blue
arrow 311 21.6 311 36.6 red
poly 353 29.6 365 29.6 365 73.6 353 73.6 thin fill=grey
text 396 7 "parting-off" center bold size=7
poly 365 37.6 401 37.6 401 65.6 365 65.6 thin fill=pink
poly 405 37.6 429 37.6 429 65.6 405 65.6 thin fill=pink
poly 401 46.6 405 46.6 405 56.6 401 56.6 thin fill=pink
poly 401 18.6 405 18.6 405 46.6 401 46.6 thin fill=blue
arrow 417 17.6 417 33.6 red
:::

- **Plain (straight) turning:** the tool moves parallel to the axis and reduces the diameter.
- **Step (shoulder) turning:** produces different diameters along the length.
- **Facing:** the tool moves across the end and makes a flat surface at right angles to the axis.
- **Taper turning:** the diameter changes uniformly along the length.
- **Eccentric turning:** turning about an axis that is shifted from the axis of the work, as in a crankshaft.
- **Thread cutting:** the tool moves one pitch in every revolution of the work and cuts a helical groove.
- **Drilling, boring and reaming:** a drill in the tailstock makes a hole; a boring tool enlarges it and makes it true; a reamer finishes it.
- **Knurling:** two hardened rollers are pressed on the slowly turning work and raise a diamond or straight pattern for grip. No chip is produced.
- **Grooving, parting-off and chamfering:** a narrow recess is cut, the finished piece is cut off, and a sharp corner is bevelled.

:::note Example 5 (turning)
A 50 mm diameter bar is turned over a length of 300 mm at 30 m/min with a feed of 0.25 mm/rev and a depth of cut of 2 mm. Allow 5 mm for the approach. Find the spindle speed, the time for one pass and the material removal rate.
N = 1000V/(πD) = 1000 × 30/(π × 50) = **191 rpm**.
T = (L + approach)/(f N) = 305/(0.25 × 191) = **6.39 min**.
MRR = 1000 V f d = 1000 × 30 × 0.25 × 2 = **15000 mm^{3}/min** (15 cm^{3}/min).
:::

## 1.8.4 Methods of taper turning

For a taper with large diameter D, small diameter d and length l, half the taper angle is

**tan α = (D − d)/(2l)**

:::fig Two methods of taper turning
type: draw
size: 460 123
text 120 111 "(a) Compound rest swivelled" center bold size=7.2
poly 20 43.6 32 43.6 32 95.6 20 95.6 thin fill=grey
poly 32 87.6 70 87.6 176 76.6 176 62.6 70 51.6 32 51.6 thin fill=pink
line 20 69.6 196 69.6 center
poly 81.1 18.5 160.7 26.8 158.9 44.7 79.3 36.4 thin fill=cream
poly 118 56.6 113 41.6 125 41.6 thin fill=blue
arrow 170 46.6 136 43.1 red
text 120 7 "compound rest set at the angle α" center size=6.8
dim 44.0 51.6 44.0 87.6 ""
text 50 59 "D" left italic size=7
dim 166.0 63.6 166.0 75.6 ""
text 180 75 "d" left italic size=7
text 350 111 "(b) Tailstock set over by S" center bold size=7.2
line 250 69.6 450 69.6 center
poly 254 73.6 266 69.6 254 65.6 thin fill=grey
poly 267.1 86.6 307 83.9 416.1 66.6 415.2 52.6 304.8 50 264.9 52.6 thin fill=pink
poly 428 63.6 415.5 59.6 428 55.6 thin fill=grey
poly 428 50.6 448 50.6 448 68.6 428 68.6 thin fill=grey
line 448 59.6 458 59.6 thin
text 461 62 "S" left bold size=7.4
poly 360 51.3 355 36.3 367 36.3 thin fill=blue
arrow 400 29.6 372 29.6 red
text 404 27 "feed" left size=6.8
:::

1. **Swivelling the compound rest:** the rest is set at the angle α and the tool is fed by hand along it. Good for **short, steep** tapers, outside or inside. The length is limited by the travel of the rest.
2. **Setting over the tailstock:** the tailstock body is shifted by S, so that the work axis is inclined to the tool path. **S = L(D − d)/(2l)**, where L is the full length of the work. Good for **long, slight** tapers on work between centres. It cannot be used for bores.
3. **Taper turning attachment:** a guide bar behind the bed, set at the angle α, moves the cross slide while the carriage moves. Accurate, automatic, good for long tapers, outside and inside.
4. **Form tool:** a wide tool with its edge at the angle α is fed straight in. Only for **very short** tapers and chamfers.

:::note Example 6 (taper turning)
A shaft 200 mm long has a taper from 40 mm to 30 mm diameter over a length of 80 mm. Find the angle for the compound rest and the set-over of the tailstock.
tan α = (40 − 30)/(2 × 80) = 0.0625, so α = **3.58°**.
S = L(D − d)/(2l) = 200 × 10/160 = **12.5 mm**.
:::

## 1.8.5 Thread cutting

The spindle and the lead screw are connected by **change gears**, so that the tool moves exactly one lead per revolution of the work.

**Driver teeth/Driven teeth = Lead of the thread to be cut/Pitch of the lead screw**

**Steps:** turn the work to the major diameter, fit the change gears, set a 60° tool square to the work with a thread gauge, engage the **half nut**, take several light cuts, and use the **chasing dial** (thread indicator) so that the tool enters the same groove in each pass.

:::note Example 7 (change gears)
The lead screw has a pitch of 6 mm. Gears from 20 to 120 teeth in steps of 5 are available. Find the gears for threads of 2 mm and 1.5 mm pitch.
**2 mm pitch:** driver/driven = 2/6 = 1/3 = **20/60** (simple gear train).
**1.5 mm pitch:** driver/driven = 1.5/6 = 1/4 = (30/60) × (40/80). Drivers **30 and 40**, driven **60 and 80** (compound train); 20/80 also works.
:::

# 1.9 Kinematics of a Lathe

The **kinematic system** is the chain of belts, gears, screws and racks that carries motion from the motor to the work and the tool. A lathe has three chains.

:::fig Kinematic system of a lathe
type: draw
size: 460 117
poly 13 87 79 87 79 111 13 111 thin fill=grey
text 46 96.6 "motor" center size=6.8
poly 97 87 163 87 163 111 97 111 thin fill=blue
text 130 96.6 "belt drive" center size=6.8
poly 187 87 253 87 253 111 187 111 thin fill=blue
text 220 100.9 "speed" center size=6.8
text 220 92.3 "gearbox" center size=6.8
poly 283 87 349 87 349 111 283 111 thin fill=pink
text 316 100.9 "spindle" center size=6.8
text 316 92.3 "and work" center size=6.8
arrow 79 99 97 99 navy
arrow 163 99 187 99 navy
arrow 253 99 283 99 navy
arrow 316 88 316 70 navy
poly 283 47 349 47 349 71 283 71 thin fill=blue
text 316 56.6 "end gears" center size=6.8
arrow 283 59 253 59 navy
poly 187 47 253 47 253 71 187 71 thin fill=blue
text 220 60.9 "feed" center size=6.8
text 220 52.3 "gearbox" center size=6.8
arrow 187 59 163 59 navy
poly 97 47 163 47 163 71 97 71 thin fill=green
text 130 56.6 "feed rod" center size=6.8
arrow 97 59 79 59 navy
poly 13 47 79 47 79 71 13 71 thin fill=blue
text 46 56.6 "apron gears" center size=6.8
arrow 34 48 34 30 navy
poly 7 7 85 7 85 31 7 31 thin fill=cream
text 46 20.9 "rack: feed" center size=6.8
text 46 12.3 "along the bed" center size=6.8
arrow 76 48 120 30 navy
poly 97 7 183 7 183 31 97 31 thin fill=cream
text 140 20.9 "cross-slide screw:" center size=6.8
text 140 12.3 "feed across" center size=6.8
arrow 236 48 260 30 red
poly 229 7 295 7 295 31 229 31 thin fill=green
text 262 16.6 "lead screw" center size=6.8
arrow 295 19 319 19 red
poly 319 7 385 7 385 31 319 31 thin fill=green
text 352 16.6 "half nut" center size=6.8
arrow 385 19 404 19 red
poly 405 7 451 7 451 31 405 31 thin fill=cream
text 428 16.6 "carriage" center size=6.8
text 355 96.4 "primary motion" left italic size=6.8
text 330 36.4 "red: thread cutting" left italic size=6.8
:::

- **Speed chain (primary motion):** motor → belt → speed gearbox → **spindle and work**. It gives the cutting speed.
- **Feed chain:** spindle → end gears → feed gearbox → **feed rod** → worm and gears in the apron → pinion on the **rack** of the bed (longitudinal feed) or the **cross-slide screw** (cross feed).
- **Thread cutting chain:** spindle → change gears → feed gearbox → **lead screw** → half nut → carriage. This chain has no belt or other part that can slip, because the ratio must be exact.

**Spindle speeds in geometric progression.** The speeds of a gearbox are chosen so that each is a constant multiple φ of the one before. If there are n speeds from N_{min} to N_{max},

**φ = (N_{max}/N_{min})^{1/(n − 1)}**

This gives the same percentage loss of cutting speed between any two steps, for small and large diameters alike. The standard ratios are 1.06, 1.12, 1.26, 1.41, 1.58, 1.78 and 2.

:::note Example 8 (speeds of a lathe gearbox)
A lathe has 12 spindle speeds from 31.5 rpm to 1400 rpm in geometric progression. Find the ratio and the speeds.
φ = (1400/31.5)^{1/11} = 1.412, so the standard ratio is **1.41**.
Standard speeds: **31.5, 45, 63, 90, 125, 180, 250, 355, 500, 710, 1000 and 1400 rpm**.
:::

**Cone pulley and back gear (older lathes).** A stepped (cone) pulley gives a few direct speeds. When the back gear is engaged, the motion passes through two extra pairs of gears, and the same number of **slow speeds with a high torque** is added. These are used for large work and thread cutting.

# 1.10 Capstan and Turret Lathes

A centre lathe loses much time in changing tools. **Capstan and turret lathes** are **semi-automatic production lathes**. In place of the tailstock they have a **hexagonal turret head** that carries six tools (or sets of tools). The turret **turns (indexes) to the next tool** after each operation, so a part is finished without resetting any tool.

:::fig Turret on a ram (capstan) and on the saddle (turret lathe)
type: draw
size: 460 117
poly 20 27.6 210 27.6 210 39.6 20 39.6 thin fill=grey
poly 23 39.6 61 39.6 61 87.6 23 87.6 thin fill=blue
poly 61 53.6 71 53.6 71 81.6 61 81.6 thin fill=cream
poly 70 63.6 98 63.6 98 71.6 70 71.6 thin fill=pink
poly 89 40.6 115 40.6 115 52.6 89 52.6 thin fill=green
poly 96 52.6 108 52.6 108 62.6 96 62.6 thin fill=lav
poly 150 39.6 206 39.6 206 51.6 150 51.6 thin fill=green
poly 124 51.1 192 51.1 192 58.1 124 58.1 thin fill=cream
text 184 65 "ram" left size=6.8
line 182 65.6 172 56.6 thin
text 186 43 "saddle" center size=6.6
poly 151.3 76.1 140 82.6 128.7 76.1 128.7 63.1 140 56.6 151.3 63.1 thin fill=pink
poly 114.5 67.1 127.5 67.1 127.5 72.1 114.5 72.1 thin fill=grey
poly 152.5 67.1 163.5 67.1 163.5 72.1 152.5 72.1 thin fill=grey
text 140 86 "turret" center size=6.8
text 115 105 "Capstan lathe" center bold size=7.6
text 42 65.5 "head" center size=6.6
text 42 56.9 "stock" center size=6.6
text 40 31 "bed" center size=6.6
dim 132.0 17.6 178.0 17.6 ""
text 155 7 "short travel of the ram" center italic size=6.8
poly 245 27.6 435 27.6 435 39.6 245 39.6 thin fill=grey
poly 248 39.6 286 39.6 286 87.6 248 87.6 thin fill=blue
poly 286 53.6 296 53.6 296 81.6 286 81.6 thin fill=cream
poly 295 63.6 323 63.6 323 71.6 295 71.6 thin fill=pink
poly 314 40.6 340 40.6 340 52.6 314 52.6 thin fill=green
poly 321 52.6 333 52.6 333 62.6 321 62.6 thin fill=lav
poly 352 39.6 418 39.6 418 57.6 352 57.6 thin fill=green
text 389 45 "saddle" center size=6.6
poly 384.3 76.1 373 82.6 361.7 76.1 361.7 63.1 373 56.6 384.3 63.1 thin fill=pink
poly 347.5 67.1 360.5 67.1 360.5 72.1 347.5 72.1 thin fill=grey
poly 385.5 67.1 396.5 67.1 396.5 72.1 385.5 72.1 thin fill=grey
text 373 86 "turret" center size=6.8
text 340 105 "Turret lathe" center bold size=7.6
text 267 65.5 "head" center size=6.6
text 267 56.9 "stock" center size=6.6
text 265 31 "bed" center size=6.6
dim 331.0 17.6 429.0 17.6 ""
text 380 7 "long travel along the bed" center italic size=6.8
:::

**Main parts:** bed, headstock (with quick speed change), cross slide with a front four-way tool post and a rear tool post, turret head on its slide, stops for every turret position, and a bar feeding mechanism.

| Capstan lathe | Turret lathe |
|---|---|
| Turret is mounted on a short **slide (ram)** that moves on a saddle clamped to the bed | Turret is mounted **directly on the saddle**, which moves along the bed |
| Tool travel is short | Tool travel is long, equal to the length of the bed |
| Light and quick; for bars up to about 60 mm diameter | Heavy and rigid; for bars up to about 125 mm and chucked work up to about 300 mm |
| Not suited to heavy cuts, because the ram overhangs | Suited to heavy cuts |
| Turret is moved by hand (star wheel); easier for the operator | Saddle is heavy; usually power feed |
| Turret indexes by itself at the end of the return stroke | Turret is usually indexed by hand after unlocking |
| Collet chucks are common | Power chucks are common |

| Centre lathe | Capstan and turret lathe |
|---|---|
| One tool at a time in the tool post | Six turret stations and tool posts on both sides |
| Tailstock at the right end | Turret in place of the tailstock |
| Skilled operator needed | Semi-skilled operator after the setting is done |
| One-off jobs and repair work | Batch and mass production of identical parts |
| Lead screw for threads | Threads are made with taps and dies; usually no lead screw |

**Tool layout.** Before production, a **tool layout** is planned: the list of operations in order, the turret station or slide for each, the tools, the speeds and feeds, and the length of each stop. For a hexagonal bolt: (1) feed the bar to the stop, (2) turn the shank with a roller box tool, (3) form the end, (4) cut the thread with a die head, (5) chamfer the head from the front tool post, (6) part off from the rear tool post.

# 1.11 Practice (with answers)

:::panel
1. **t_{1} = 0.2 mm, t_{2} = 0.5 mm and α = 0°. Find the shear angle.** tan φ = 0.4, so φ = 21.8°.
2. **r = 0.5 and α = 0°. Find φ and the shear strain.** φ = 26.57°, γ = 2 + 0.5 = 2.5.
3. **V = 90 m/min and r = 0.4. Find the chip velocity.** 36 m/min.
4. **F_{c} = 500 N and V = 90 m/min. Find the power.** 750 W.
5. **F_{c} = 500 N, F_{t} = 200 N and α = 10°. Find μ.** F = 283.8 N, N = 457.7 N, μ = 0.62.
6. **D = 40 mm and N = 400 rpm. Find V.** 50.3 m/min.
7. **Which angle comes first in the ASA signature?** The back rake angle.
8. **Which chip forms in cutting cast iron?** Discontinuous chip.
9. **Which chuck centres round work by itself?** Three-jaw chuck.
10. **Which lathe has its turret on a ram?** Capstan lathe.
:::

# Quick Revision

:::panel
- Orthogonal: edge at 90° to the velocity, two forces. Oblique: edge inclined, three forces.
- ASA signature: back rake, side rake, end relief, side relief, end cutting edge, side cutting edge, nose radius.
- r = t_{1}/t_{2} < 1 and tan φ = r cos α/(1 − r sin α).
- Large φ: short shear plane, thin chip, small force. γ = cot φ + tan(φ − α).
- F = F_{c} sin α + F_{t} cos α, N = F_{c} cos α − F_{t} sin α, μ = F/N.
- F_{s} = F_{c} cos φ − F_{t} sin φ, F_{n} = F_{c} sin φ + F_{t} cos φ. Merchant: φ = 45° + α/2 − β/2.
- Taper: tan α = (D − d)/(2l), set-over S = L(D − d)/(2l).
- Thread gears: driver/driven = lead of the work/pitch of the lead screw.
- Capstan: turret on a ram, light work. Turret lathe: turret on the saddle, heavy work.
:::

# 1.12 Important Exam Questions

:::panel
1. Differentiate between orthogonal and oblique cutting with neat sketches.
2. Draw a single-point cutting tool, show its angles, and explain the effect of each angle.
3. What is tool signature? Explain it with an example in the ASA system.
4. Explain chip formation and the types of chips with sketches and conditions.
5. What is a built-up edge? How is it reduced?
6. Define chip thickness ratio and derive the expression for the shear angle.
7. Draw the Merchant circle diagram, state the assumptions and derive the force relations.
8. Numerical problems on shear angle, friction, shear stress, velocities and power.
9. Derive Merchant's relation φ = 45° + α/2 − β/2.
10. List the cutting tool materials with their composition and applications.
11. Draw a centre lathe, name its parts and explain their functions.
12. Explain the lathe accessories: chucks, face plate, mandrel, steady and follower rest.
13. Explain the lathe operations with sketches, and the methods of taper turning.
14. Explain the kinematics of a lathe with a block diagram.
15. Differentiate between capstan and turret lathes, and between a centre lathe and a turret lathe.
:::
