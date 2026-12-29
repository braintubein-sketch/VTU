---
code: BME303
subject: Material Science and Engineering
scheme: VTU 2022 Scheme
module: 3
title: Nucleation, Heat Treatment and Strengthening
syllabus: homogeneous and heterogeneous nucleation, critical radius, annealing, normalizing, hardening, tempering, nitriding, cyaniding, induction and flame hardening, TTT diagram, recovery, recrystallization, grain growth, strengthening mechanisms
---

# 3.1 Homogeneous Nucleation and Critical Radius

Solidification and most changes in the solid state take place in two steps: **nucleation** (small stable particles of the new phase appear) and **growth** (the particles become larger).

In **homogeneous nucleation** the nuclei form inside the pure liquid itself, without the help of any foreign surface. The liquid must be cooled far below its melting point. The difference ΔT = T_{m} − T is the **undercooling**.

:::fig Free energy of a nucleus and critical radius
type: draw
size: 460 146
arrow 60.0 18.0 60.0 138.0 navy
arrow 60.0 78.0 236.0 78.0 navy
text 66.0 131.4 "ΔG" left size=7.4
text 238.0 65.4 "radius r" right size=7
pline 60.0 78.0 62.2 78.0 64.4 78.2 66.6 78.4 68.8 78.8 71.0 79.2 73.2 79.8 75.4 80.4 77.6 81.1 79.8 81.9 82.0 82.9 84.2 83.9 86.4 85.0 88.6 86.2 90.8 87.6 93.0 89.0 95.2 90.5 97.4 92.1 99.6 93.8 101.8 95.6 104.0 97.5 106.2 99.5 108.4 101.6 110.6 103.8 112.8 106.1 115.0 108.5 117.2 111.0 119.4 113.5 121.6 116.2 123.8 119.0 126.0 121.9 128.2 124.8 130.4 127.9 132.6 131.1 blue
pline 60.0 78.0 62.2 78.0 64.4 78.0 66.6 78.0 68.8 77.9 71.0 77.9 73.2 77.8 75.4 77.6 77.6 77.4 79.8 77.2 82.0 76.9 84.2 76.6 86.4 76.1 88.6 75.6 90.8 75.0 93.0 74.3 95.2 73.6 97.4 72.7 99.6 71.7 101.8 70.6 104.0 69.3 106.2 68.0 108.4 66.5 110.6 64.8 112.8 63.0 115.0 61.1 117.2 58.9 119.4 56.7 121.6 54.2 123.8 51.6 126.0 48.7 128.2 45.7 130.4 42.5 132.6 39.0 134.8 35.4 137.0 31.5 139.2 27.4 141.4 23.1 gold
pline 60.0 78.0 62.2 78.0 64.4 78.2 66.6 78.4 68.8 78.7 71.0 79.1 73.2 79.5 75.4 80.0 77.6 80.6 79.8 81.2 82.0 81.8 84.2 82.5 86.4 83.1 88.6 83.9 90.8 84.6 93.0 85.3 95.2 86.0 97.4 86.8 99.6 87.5 101.8 88.2 104.0 88.8 106.2 89.5 108.4 90.1 110.6 90.6 112.8 91.1 115.0 91.5 117.2 91.9 119.4 92.2 121.6 92.4 123.8 92.6 126.0 92.6 128.2 92.6 130.4 92.4 132.6 92.1 134.8 91.8 137.0 91.2 139.2 90.6 141.4 89.8 143.6 88.9 145.8 87.9 148.0 86.6 150.2 85.2 152.4 83.7 154.6 82.0 156.8 80.1 159.0 78.0 161.2 75.7 163.4 73.2 165.6 70.5 167.8 67.5 170.0 64.4 172.2 61.0 174.4 57.4 176.6 53.6 178.8 49.5 181.0 45.1 183.2 40.5 185.4 35.7 187.6 30.5 189.8 25.1 red
line 126.0 78.0 126.0 92.6 hidden
line 60.0 92.6 126.0 92.6 hidden
dot 126.0 92.6
text 126.0 65.4 "r*" center bold size=7.4
text 56.0 87.0 "ΔG*" right bold size=7.4
line 115.0 108.5 137.0 128.7 thin
dot 115.0 108.5
text 140.0 126.1 "surface energy 4πr^{2}γ" left size=6.8
text 71.0 28.6 "volume energy" left size=6.8
text 71.0 18.2 "(4/3)πr^{3}ΔG_{v}" left size=6.8
line 161.2 75.7 181.0 98.8 thin
dot 161.2 75.7
text 184.0 96.2 "total ΔG" left size=6.8
poly 316.0 44.0 426.0 44.0 426.0 116.0 316.0 116.0 thin fill=cream
circle 336.0 98.0 3.0 thin fill=white
circle 362.0 64.0 4.0 thin fill=white
circle 400.0 102.0 3.4 thin fill=white
circle 410.0 62.0 2.6 thin fill=white
circle 374.0 88.0 13.0 thin fill=blue
text 374.0 82.4 "r > r*" center size=6.4
text 371.0 30.4 "small embryos melt again," center size=6.8
text 371.0 21.4 "the large nucleus grows" center size=6.8
text 371.0 119.4 "liquid" center bold size=7
:::

**Derivation of the critical radius.** When a solid sphere of radius r forms in the liquid, the free energy changes in two ways.

- **Volume energy** is released, because the solid is more stable: (4/3)πr^{3}ΔG_{v}. ΔG_{v} is negative below T_{m}.
- **Surface energy** is needed to make the new surface: 4πr^{2}γ. It is positive.

**ΔG = (4/3)πr^{3}ΔG_{v} + 4πr^{2}γ**

At the critical radius r* the curve has its highest point, so d(ΔG)/dr = 0:

- 4πr^{2}ΔG_{v} + 8πrγ = 0
- **r* = −2γ/ΔG_{v}**
- Putting r* into ΔG gives **ΔG* = 16πγ^{3}/(3ΔG_{v}^{2})**

With ΔG_{v} = −ΔH_{f}ΔT/T_{m}, where ΔH_{f} is the latent heat of fusion per unit volume:

**r* = 2γT_{m}/(ΔH_{f}ΔT)**

- A particle with **r < r*** is an **embryo**. Its energy falls when it becomes smaller, so it melts again.
- A particle with **r > r*** is a **nucleus**. Its energy falls when it grows, so it grows.
- A larger undercooling gives a smaller r* and more nuclei, and so a **finer grain size**.

:::note Example 1 (critical radius of copper)
Copper: T_{m} = 1356 K, ΔH_{f} = 1.88 × 10^{9} J/m^{3}, γ = 0.177 J/m^{2}, undercooling 236 K. Find r* and ΔG*.
ΔG_{v} = −1.88 × 10^{9} × 236/1356 = −3.27 × 10^{8} J/m^{3}.
r* = 2 × 0.177/(3.27 × 10^{8}) = 1.08 × 10^{−9} m = **1.08 nm**.
ΔG* = 16π × 0.177^{3}/(3 × (3.27 × 10^{8})^{2}) = **8.7 × 10^{−19} J**.
:::

# 3.2 Heterogeneous Nucleation

In **heterogeneous nucleation** the nuclei form on a surface that is already present: the mould wall, an impurity or an added particle. The surface replaces part of the new solid-liquid surface, so less energy is needed. Real castings always solidify in this way, with an undercooling of only a few degrees.

:::fig Nucleation on a mould wall
type: draw
size: 460 118
poly 16.0 22.0 224.0 22.0 224.0 42.0 16.0 42.0 thin fill=grey
poly 72.9 42.0 75.2 46.4 77.8 50.5 80.9 54.3 84.3 57.8 88.0 61.0 92.1 63.9 96.3 66.3 100.8 68.3 105.4 69.9 110.2 71.1 115.1 71.8 120.0 72.0 124.9 71.8 129.8 71.1 134.6 69.9 139.2 68.3 143.7 66.3 147.9 63.9 152.0 61.0 155.7 57.8 159.1 54.3 162.2 50.5 164.8 46.4 167.1 42.0 thin fill=blue
text 58.0 26.4 "mould wall" center size=7.2
text 120.0 49.4 "solid" center bold size=7.2
text 50.0 75.4 "liquid" center bold size=7.2
arrow 167.1 42.0 156.1 65.6 red
arrow 167.1 42.0 201.1 42.0 red
arrow 167.1 42.0 133.1 42.0 red
text 159.1 66.0 "γ_{SL}" left bold size=7.2
text 204.1 43.4 "γ_{LW}" left bold size=7.2
text 155.1 44.4 "θ" right bold size=7.6
text 137.1 30.4 "γ_{SW}" center bold size=7
arrow 290.0 28.0 430.0 28.0 navy
arrow 290.0 28.0 290.0 108.0 navy
text 430.0 16.4 "radius r" right size=7
text 294.0 103.4 "ΔG" left size=7
pline 290.0 44.0 292.6 44.2 295.2 44.7 297.8 45.5 300.4 46.5 303.0 47.8 305.6 49.3 308.2 50.9 310.8 52.7 313.4 54.7 316.0 56.7 318.6 58.8 321.2 60.9 323.8 63.0 326.4 65.0 329.0 67.1 331.6 69.0 334.2 70.8 336.8 72.5 339.4 73.9 342.0 75.2 344.6 76.3 347.2 77.1 349.8 77.5 352.4 77.7 355.0 77.5 357.6 77.0 360.2 76.0 362.8 74.6 365.4 72.7 368.0 70.3 370.6 67.4 373.2 63.9 375.8 59.9 378.4 55.2 381.0 49.9 383.6 43.9 386.2 37.2 388.8 29.8 red
pline 290.0 44.0 292.6 44.1 295.2 44.3 297.8 44.6 300.4 45.0 303.0 45.5 305.6 46.1 308.2 46.8 310.8 47.5 313.4 48.3 316.0 49.1 318.6 49.9 321.2 50.7 323.8 51.6 326.4 52.4 329.0 53.2 331.6 54.0 334.2 54.7 336.8 55.4 339.4 56.0 342.0 56.5 344.6 56.9 347.2 57.2 349.8 57.4 352.4 57.5 355.0 57.4 357.6 57.2 360.2 56.8 362.8 56.2 365.4 55.5 368.0 54.5 370.6 53.4 373.2 52.0 375.8 50.3 378.4 48.5 381.0 46.4 383.6 44.0 386.2 41.3 388.8 38.3 391.4 35.0 394.0 31.4 blue
line 352.4 28.0 352.4 77.8 hidden
text 352.4 15.4 "r*" center bold size=7.2
line 352.4 77.8 378.0 104.0 thin
dot 352.4 77.8
text 381.0 101.4 "homogeneous" left size=6.8
line 368.0 54.5 386.0 72.0 thin
dot 368.0 54.5
text 389.0 69.4 "heterogeneous" left size=6.8
:::

At the edge of the solid cap the surface tensions balance: **γ_{LW} = γ_{SW} + γ_{SL} cos θ**, with θ the **contact angle**.

The critical radius is the same as before, but the energy barrier is smaller:

**ΔG*_{het} = ΔG*_{hom} × S(θ)**, with **S(θ) = (2 + cos θ)(1 − cos θ)^{2}/4**

- θ = 180°: S = 1. The surface does not help.
- θ = 60°: S = 0.156. The barrier is only 16 %.
- θ = 30°: S = 0.013. Nucleation is very easy.
- θ near 0°: the liquid needs almost no undercooling.

**Use: inoculation (grain refinement).** Small amounts of titanium and boron in aluminium, or ferro-silicon in cast iron, give many surfaces for nucleation. The casting becomes fine-grained and strong.

| Point | Homogeneous | Heterogeneous |
|---|---|---|
| Place | Inside the pure liquid | On mould walls and particles |
| Energy barrier | High | Low |
| Undercooling | Large (100 °C and more) | Small (1 to 10 °C) |
| In practice | Only in special experiments | In all castings |

:::note Example 2 (energy barrier on a wall)
The barrier of homogeneous nucleation is 8.7 × 10^{−19} J. Find the barrier on a wall with the contact angle 60°.
S = (2 + 0.5)(1 − 0.5)^{2}/4 = 0.156. ΔG*_{het} = 0.156 × 8.7 × 10^{−19} = **1.36 × 10^{−19} J**.
:::

# 3.3 TTT Diagram

The **time-temperature-transformation (TTT) diagram** shows when the change of austenite starts and ends if the steel is held at a **constant temperature** below 727 °C. It is also called the **isothermal transformation diagram** or **S-curve (C-curve)**.

:::fig TTT diagram of eutectoid steel (0.76 % carbon)
type: draw
size: 460 224
arrow 94.0 36.0 390.0 36.0 navy
arrow 94.0 36.0 94.0 220.0 navy
text 390.0 24.4 "time (log scale)" right size=7
text 98.0 215.4 "T, °C" left size=7
poly 359.8 193.3 282.5 190.0 214.8 183.4 161.7 172.4 130.2 159.2 118.2 154.8 124.0 146.0 144.8 132.8 173.8 119.6 210.0 104.2 243.8 88.8 326.0 88.8 292.2 104.2 248.7 119.6 207.6 132.8 173.8 146.0 164.1 154.8 173.8 159.2 202.8 171.3 258.3 182.3 326.0 188.9 379.2 192.6 thin fill=cream
pline 359.8 193.3 282.5 190.0 214.8 183.4 161.7 172.4 130.2 159.2 118.2 154.8 124.0 146.0 144.8 132.8 173.8 119.6 210.0 104.2 243.8 88.8 blue
pline 379.2 192.6 326.0 188.9 258.3 182.3 202.8 171.3 173.8 159.2 164.1 154.8 173.8 146.0 207.6 132.8 248.7 119.6 292.2 104.2 326.0 88.8 red
line 94.0 195.9 384.0 195.9 hidden
line 94.0 83.3 273.8 83.3 navy
line 94.0 53.6 273.8 53.6 navy
text 89.0 193.3 "727" right size=7
text 89.0 152.2 "540" right size=7
text 89.0 80.7 "M_{s} 215" right size=7
text 89.0 51.0 "M_{f}" right size=7
text 132.7 197.3 "stable austenite" left size=7
text 335.7 177.5 "pearlite" center bold size=7.6
text 338.1 117.0 "bainite" center bold size=7.6
text 195.5 64.2 "austenite + martensite" center bold size=7
text 195.5 39.6 "martensite" center bold size=7.6
text 113.3 97.2 "unstable austenite" left size=6.8
pline 97.9 209.8 102.7 154.8 109.5 83.3 115.8 44.8 dash
text 374.3 88.4 "red: end" right size=7
text 374.3 96.1 "blue: start" right size=7
:::

**How it is made:**

1. Heat many small samples of the steel above 727 °C until they are fully austenite.
2. Quench them into a salt bath at one fixed temperature, for example 600 °C.
3. Take the samples out after different times and quench them in water. The austenite that has not changed becomes martensite.
4. Look at each sample under the microscope. Note the time of the start (1 % changed) and the end (99 % changed).
5. Repeat at other temperatures and join the start points and the end points.

**Structures formed:**

| Temperature | Structure | Hardness |
|---|---|---|
| 727 to 650 °C | Coarse pearlite | 5 to 20 HRC |
| 650 to 540 °C | Fine pearlite | 30 to 40 HRC |
| 540 to 350 °C | Upper bainite (feathery) | 40 to 45 HRC |
| 350 to 215 °C | Lower bainite (needle-like) | 50 to 60 HRC |
| Below M_{s} (215 °C) | Martensite | 64 to 66 HRC |

**Shape of the curve:** just below 727 °C the change is slow, because the driving force is small. At low temperature it is slow, because diffusion is slow. In between, at about 540 °C, it is fastest. This point is the **nose** of the curve.

**Critical cooling rate:** the slowest cooling that just misses the nose (dashed line in the figure) and gives only martensite. For eutectoid steel, **critical cooling rate = (727 − 540)/t_{nose}**.

**Martensite** forms without diffusion. Its amount depends only on the temperature and not on the time.

**Uses of the diagram:**

- **Austempering:** quench to 250 to 400 °C and hold until all austenite is lower bainite. The steel is tough and needs no tempering.
- **Martempering:** quench to just above M_{s}, hold until the temperature is equal everywhere, then cool in air. It gives martensite with little distortion.

**Factors that change the curve:** more carbon (up to 0.76 %), alloying elements and larger austenite grains move the curve to the right, so the steel is easier to harden.

:::note Example 3 (critical cooling rate)
The nose of the TTT curve of a steel is at 540 °C and 0.8 s. The steel is cooled from 727 °C. Find the critical cooling rate.
Rate = (727 − 540)/0.8 = **234 °C per second**.
:::

# 3.4 Annealing, Normalizing, Hardening and Tempering

**Heat treatment** is the controlled heating, holding and cooling of a solid metal to change its structure and properties without changing its shape. In steel it is possible because austenite can change into different structures, depending on the rate of cooling.

:::fig Cooling in annealing, normalizing and hardening
type: draw
size: 460 152
arrow 70.0 32.0 400.0 32.0 navy
arrow 70.0 32.0 70.0 142.0 navy
text 400.0 20.4 "time" right size=7
text 74.0 137.4 "temperature" left size=7
line 70.0 98.0 390.0 98.0 hidden
text 65.0 95.4 "727 °C" right size=7
pline 76.0 36.0 116.0 120.0 146.0 120.0 navy
pline 146.0 120.0 200.0 112.0 270.0 90.0 340.0 62.0 382.0 46.0 blue
pline 146.0 120.0 170.0 96.0 200.0 68.0 240.0 42.0 252.0 37.0 gold
pline 146.0 120.0 152.0 36.0 red
text 130.0 123.4 "hold" center size=7
line 270.0 90.0 306.0 116.0 thin
dot 270.0 90.0
text 309.0 113.4 "annealing: in the furnace" left size=6.8
text 206.0 66.4 "normalizing: in air" left size=7
text 146.0 49.4 "hardening:" right size=7
text 146.0 40.4 "in water or oil" right size=7
:::

## 3.4.1 Annealing

**Process:** heat the steel 30 to 50 °C above A_{3} (hypoeutectoid) or A_{1} (hypereutectoid), hold it until the whole section is hot, and cool it **slowly in the furnace**.

**Result:** coarse pearlite with ferrite, soft and ductile.

**Aims:** to soften the steel for machining, remove internal stresses, refine coarse grains and improve ductility.

**Types:**

- **Full annealing:** as described above.
- **Process annealing:** heating below A_{1} (550 to 650 °C) to soften cold worked low carbon steel between drawing steps.
- **Stress relief annealing:** at 500 to 600 °C, after welding or casting. The structure does not change.
- **Spheroidizing:** long heating just below A_{1}. The cementite turns into small balls. Used for high carbon steels before machining.
- **Diffusion annealing (homogenizing):** at 1100 to 1200 °C, to remove differences of composition in castings.

## 3.4.2 Normalizing

**Process:** heat 40 to 60 °C above A_{3} or A_{cm}, hold and cool in **still air**.

**Result:** fine pearlite. The steel is a little harder and stronger than after annealing. The process is cheaper, because the furnace is free for the next batch.

**Aims:** to refine the grains of forgings and castings, to make the structure uniform and to prepare the steel for hardening.

## 3.4.3 Hardening

**Process:** heat 30 to 50 °C above A_{3} (hypoeutectoid) or A_{1} (hypereutectoid), hold and **quench** in water, brine, oil or a polymer solution.

**Result:** the carbon has no time to leave the austenite, and **martensite** forms: carbon held in a distorted (body centred tetragonal) iron crystal. It is very hard and brittle, up to 65 HRC.

- The steel needs at least about **0.3 % carbon** to become hard.
- Cooling must be faster than the **critical cooling rate**.
- Cooling power: brine > water > oil > air. A faster quench brings more risk of cracks and distortion.

**Hardenability** is the depth to which a steel can be hardened. It is measured with the **Jominy end quench test**. Alloying elements increase it.

## 3.4.4 Tempering

Hardened steel is too brittle for use. **Tempering** is heating the hardened steel below A_{1}, holding it and cooling it in air. Some carbon leaves the martensite as fine carbides, and the internal stresses fall.

| Type | Temperature | Structure | Used for |
|---|---|---|---|
| Low temperature | 150 to 250 °C | Tempered martensite | Cutting tools, ball bearings |
| Medium temperature | 350 to 450 °C | Fine carbides in ferrite (troostite) | Springs, dies |
| High temperature | 500 to 650 °C | Coarser carbides in ferrite (sorbite) | Shafts, gears, connecting rods |

Hardening followed by high temperature tempering is called **toughening**. It gives the best combination of strength and toughness.

| Point | Annealing | Normalizing | Hardening |
|---|---|---|---|
| Cooling | In the furnace | In air | In water or oil |
| Structure | Coarse pearlite | Fine pearlite | Martensite |
| Hardness | Lowest | Medium | Highest |
| Ductility | Highest | Medium | Lowest |

# 3.5 Surface Hardening: Nitriding, Cyaniding, Induction and Flame Hardening

Gears, cams and shafts need a **hard surface** against wear and a **tough core** against shock. Surface hardening gives both. There are two groups:

- **Change of composition** by diffusion (carburizing, nitriding, cyaniding).
- **Change of structure only** by heating the surface quickly and quenching it (induction and flame hardening).

:::fig Gas nitriding and cyaniding
type: draw
size: 460 128
poly 58.0 34.0 208.0 34.0 208.0 116.0 58.0 116.0 thin fill=grey
poly 68.0 44.0 198.0 44.0 198.0 106.0 68.0 106.0 thin fill=cream
poly 86.0 52.0 108.0 52.0 108.0 78.0 86.0 78.0 thin fill=blue
poly 120.0 52.0 142.0 52.0 142.0 78.0 120.0 78.0 thin fill=blue
poly 154.0 52.0 176.0 52.0 176.0 78.0 154.0 78.0 thin fill=blue
arrow 24.0 92.0 74.0 92.0 red
arrow 192.0 92.0 244.0 92.0 red
text 22.0 95.4 "ammonia" left size=7
text 218.0 95.4 "gases" left size=7
text 133.0 89.4 "500 to 570 °C" center bold size=7.2
line 152.0 64.0 226.0 54.0 thin
dot 152.0 64.0
text 229.0 51.4 "steel parts" left size=6.8
text 133.0 17.4 "gas nitriding" center bold size=7
poly 318.0 34.0 418.0 34.0 418.0 110.0 318.0 110.0 thin fill=grey
poly 326.0 43.0 410.0 43.0 410.0 94.0 326.0 94.0 thin fill=pink
poly 340.0 52.0 352.0 52.0 352.0 76.0 340.0 76.0 thin fill=blue
line 346.0 76.0 346.0 116.0 navy
poly 362.0 52.0 374.0 52.0 374.0 76.0 362.0 76.0 thin fill=blue
line 368.0 76.0 368.0 116.0 navy
poly 384.0 52.0 396.0 52.0 396.0 76.0 384.0 76.0 thin fill=blue
line 390.0 76.0 390.0 116.0 navy
line 402.0 50.0 428.0 44.0 thin
dot 402.0 50.0
text 431.0 41.4 "molten salt" left size=6.8
text 368.0 17.4 "cyaniding" center bold size=7
text 424.0 65.4 "800 to" left size=7
text 424.0 56.4 "870 °C" left size=7
:::

## 3.5.1 Nitriding

Finished and tempered parts are heated at **500 to 570 °C** in ammonia for 20 to 100 hours. The ammonia breaks up at the surface: 2NH_{3} → 2N + 3H_{2}. The nitrogen atoms enter the steel and form very hard nitrides with aluminium, chromium and molybdenum.

- Case depth 0.2 to 0.6 mm, hardness up to 1100 HV.
- **No quenching is needed**, so there is almost no distortion.
- The surface resists wear, fatigue and corrosion, and stays hard up to about 500 °C.
- Limits: long time, special alloy steels, thin case.
- Uses: crankshafts, cylinder liners, injection screws, valves.

## 3.5.2 Cyaniding

The parts are dipped in a **molten salt bath with sodium cyanide** (20 to 30 % NaCN) at **800 to 870 °C** for 30 to 60 minutes and then quenched in water or oil. Both **carbon and nitrogen** enter the surface.

- Case depth 0.1 to 0.5 mm, hardness about 60 to 65 HRC.
- It is quick and gives a bright, clean surface. Used for small parts: screws, nuts, small gears.
- **Cyanide salts are very poisonous.** Good ventilation, protection and safe disposal are needed, and gas processes (carbonitriding) replace it today.

:::fig Induction hardening and flame hardening
type: draw
size: 460 132
poly 70.0 38.0 104.0 38.0 104.0 128.0 70.0 128.0 thin fill=grey
poly 70.0 72.0 75.0 72.0 75.0 128.0 70.0 128.0 thin fill=pink
poly 99.0 72.0 104.0 72.0 104.0 128.0 99.0 128.0 thin fill=pink
circle 60.0 86.0 4.0 thin fill=cream
circle 114.0 86.0 4.0 thin fill=cream
circle 60.0 75.0 4.0 thin fill=cream
circle 114.0 75.0 4.0 thin fill=cream
circle 60.0 64.0 4.0 thin fill=cream
circle 114.0 64.0 4.0 thin fill=cream
line 114.0 86.0 148.0 104.0 thin
dot 114.0 86.0
text 151.0 101.4 "copper coil" left size=6.8
line 102.0 118.0 148.0 126.0 thin
dot 102.0 118.0
text 151.0 123.4 "hardened layer" left size=6.8
arrow 46.0 48.0 67.0 45.0 blue
arrow 128.0 48.0 107.0 45.0 blue
arrow 46.0 40.0 67.0 37.0 blue
arrow 128.0 40.0 107.0 37.0 blue
text 132.0 39.4 "water spray" left size=7
text 100.0 9.4 "induction hardening" center bold size=7
poly 270.0 44.0 430.0 44.0 430.0 72.0 270.0 72.0 thin fill=grey
poly 270.0 67.0 362.0 67.0 362.0 72.0 270.0 72.0 thin fill=pink
poly 366.0 118.0 378.0 118.0 374.0 90.0 370.0 90.0 thin fill=cream
poly 369.0 90.0 375.0 90.0 378.0 80.0 372.0 73.0 366.0 80.0 thin fill=pink
poly 336.0 118.0 348.0 118.0 346.0 96.0 338.0 96.0 thin fill=blue
line 338.0 95.0 336.0 74.0 blue
line 342.0 95.0 342.0 74.0 blue
line 346.0 95.0 348.0 74.0 blue
text 382.0 111.4 "gas flame" left size=7
text 332.0 111.4 "water" right size=7
arrow 388.0 84.0 422.0 84.0 red
text 405.0 86.4 "movement" center size=6.6
text 300.0 75.4 "hardened layer" center size=6.8
text 350.0 9.4 "flame hardening" center bold size=7
:::

## 3.5.3 Induction hardening

The part is placed in a **copper coil** with a high frequency current (1 to 500 kHz). The changing magnetic field induces eddy currents in the surface, which becomes red hot within seconds. A water spray then quenches it, and the surface becomes martensite.

- Depth of heating: **δ ∝ 1/√f**. A higher frequency gives a thinner layer.
- The steel must already have 0.35 to 0.55 % carbon.
- Fast, clean, easy to automate, little scale and distortion. The equipment is costly and each shape needs its own coil.
- Uses: axle shafts, crankshaft journals, gear teeth, rail heads.

## 3.5.4 Flame hardening

The surface is heated with an **oxy-acetylene flame** above A_{3} and quenched with water at once. The flame and the water jet move along the part together.

- Case depth 1.5 to 6 mm.
- Cheap equipment, useful for large parts and single pieces. The temperature is harder to control.
- Uses: lathe beds, large gears, rolls, cams.

| Process | Added element | Temperature | Quench | Case depth |
|---|---|---|---|---|
| Nitriding | N | 500 to 570 °C | No | 0.2 to 0.6 mm |
| Cyaniding | C and N | 800 to 870 °C | Yes | 0.1 to 0.5 mm |
| Induction | None | 850 to 950 °C | Yes | 0.5 to 6 mm |
| Flame | None | 850 to 950 °C | Yes | 1.5 to 6 mm |

## 3.5.5 Recent advances in heat treatment

- **Vacuum heat treatment:** heating without air gives a bright surface with no scale and no loss of carbon. High pressure nitrogen cools the parts.
- **Plasma (ion) nitriding:** a glow discharge brings nitrogen ions to the surface. It is faster, cleaner and works at a lower temperature than gas nitriding.
- **Laser and electron beam hardening:** a beam heats a small spot. The cold metal below quenches it, so no water is needed. Distortion is very small.
- **Low pressure carburizing with gas quenching** for gears of vehicles.
- **Cryogenic treatment:** cooling to −80 to −190 °C after quenching changes the remaining austenite into martensite.
- **Austempering and quench-and-partition steels:** give high strength together with ductility for car bodies.
- **Computer control and simulation** of the furnace temperature and the distortion.

# 3.6 Recovery, Recrystallization and Grain Growth

**Cold working** (rolling, drawing at room temperature) makes a metal hard and brittle and stores energy in it as dislocations. On heating, the metal returns to its soft state in three stages.

:::fig Change of properties when a cold worked metal is heated
type: draw
size: 460 164
arrow 72.0 32.0 378.0 32.0 navy
arrow 72.0 32.0 72.0 152.0 navy
text 378.0 20.4 "temperature of heating" right size=7
text 76.0 147.4 "" left size=7
text 68.0 145.4 "property" right size=7
line 162.0 32.0 162.0 144.0 hidden
line 272.0 32.0 272.0 144.0 hidden
pline 72.0 120.0 77.0 120.0 82.0 120.0 87.0 120.0 92.0 120.0 97.0 120.0 102.0 120.0 107.0 119.9 112.0 119.9 117.0 119.9 122.0 119.9 127.0 119.8 132.0 119.7 137.0 119.6 142.0 119.5 147.0 119.3 152.0 119.0 157.0 118.6 162.0 118.1 167.0 117.3 172.0 116.3 177.0 115.0 182.0 113.3 187.0 111.0 192.0 108.1 197.0 104.6 202.0 100.5 207.0 95.9 212.0 91.0 217.0 86.0 222.0 81.3 227.0 76.9 232.0 73.2 237.0 70.1 242.0 67.6 247.0 65.6 252.0 64.1 257.0 63.0 262.0 62.2 267.0 61.6 272.0 61.2 277.0 60.8 282.0 60.6 287.0 60.4 292.0 60.3 297.0 60.2 302.0 60.2 307.0 60.1 312.0 60.1 317.0 60.1 322.0 60.0 327.0 60.0 332.0 60.0 337.0 60.0 342.0 60.0 347.0 60.0 352.0 60.0 357.0 60.0 362.0 60.0 367.0 60.0 372.0 60.0 red
pline 72.0 50.0 77.0 50.1 82.0 50.1 87.0 50.2 92.0 50.3 97.0 50.4 102.0 50.4 107.0 50.5 112.0 50.6 117.0 50.7 122.0 50.8 127.0 50.9 132.0 51.1 137.0 51.3 142.0 51.5 147.0 51.8 152.0 52.2 157.0 52.7 162.0 53.3 167.0 54.2 172.0 55.4 177.0 56.9 182.0 58.9 187.0 61.4 192.0 64.7 197.0 68.6 202.0 73.1 207.0 78.3 212.0 83.8 217.0 89.3 222.0 94.6 227.0 99.4 232.0 103.6 237.0 107.1 242.0 109.9 247.0 112.1 252.0 113.8 257.0 115.1 262.0 116.1 267.0 116.8 272.0 117.4 277.0 117.8 282.0 118.1 287.0 118.4 292.0 118.6 297.0 118.8 302.0 118.9 307.0 119.0 312.0 119.1 317.0 119.2 322.0 119.3 327.0 119.4 332.0 119.4 337.0 119.5 342.0 119.6 347.0 119.7 352.0 119.7 357.0 119.8 362.0 119.9 367.0 119.9 372.0 120.0 blue
pline 72.0 99.5 77.0 98.6 82.0 97.3 87.0 95.8 92.0 93.7 97.0 91.3 102.0 88.3 107.0 85.0 112.0 81.4 117.0 77.8 122.0 74.2 127.0 71.0 132.0 68.1 137.0 65.7 142.0 63.8 147.0 62.2 152.0 61.0 157.0 60.1 162.0 59.4 167.0 58.8 172.0 58.3 177.0 57.8 182.0 57.4 187.0 56.9 192.0 56.5 197.0 56.0 202.0 55.4 207.0 54.8 212.0 54.2 217.0 53.6 222.0 53.0 227.0 52.4 232.0 52.0 237.0 51.5 242.0 51.2 247.0 50.9 252.0 50.7 257.0 50.5 262.0 50.4 267.0 50.3 272.0 50.2 277.0 50.2 282.0 50.1 287.0 50.1 292.0 50.1 297.0 50.1 302.0 50.0 307.0 50.0 312.0 50.0 317.0 50.0 322.0 50.0 327.0 50.0 332.0 50.0 337.0 50.0 342.0 50.0 347.0 50.0 352.0 50.0 357.0 50.0 362.0 50.0 367.0 50.0 372.0 50.0 gold
text 117.0 133.4 "recovery" center bold size=7.4
text 217.0 133.4 "recrystallization" center bold size=7.4
text 324.0 133.4 "grain growth" center bold size=7.4
text 376.0 117.4 "ductility" left size=7
text 376.0 57.4 "strength" left size=7
text 376.0 44.4 "internal stress" left size=7
:::

:::fig Grains before and after heating
type: draw
size: 460 100
poly 30.0 38.0 122.0 38.0 122.0 92.0 30.0 92.0 thin fill=white
pline 30.0 51.5 41.5 55.5 53.0 51.5 64.5 55.5 76.0 51.5 87.5 55.5 99.0 51.5 110.5 55.5 122.0 51.5 navy
pline 30.0 65.0 41.5 69.0 53.0 65.0 64.5 69.0 76.0 65.0 87.5 69.0 99.0 65.0 110.5 69.0 122.0 65.0 navy
pline 30.0 78.5 41.5 82.5 53.0 78.5 64.5 82.5 76.0 78.5 87.5 82.5 99.0 78.5 110.5 82.5 122.0 78.5 navy
line 50.0 40.0 54.0 51.5 navy
line 96.0 40.0 100.0 51.5 navy
line 73.0 53.5 77.0 65.0 navy
line 50.0 67.0 54.0 78.5 navy
line 96.0 67.0 100.0 78.5 navy
line 73.0 80.5 77.0 92.0 navy
text 76.0 17.4 "cold worked" center bold size=7
poly 184.0 38.0 276.0 38.0 276.0 92.0 184.0 92.0 thin fill=white
pline 184.0 48.8 189.8 47.1 201.2 50.5 212.8 47.1 224.2 50.5 235.8 47.1 247.2 50.5 258.8 47.1 270.2 50.5 276.0 48.8 navy
pline 184.0 59.6 189.8 57.9 201.2 61.3 212.8 57.9 224.2 61.3 235.8 57.9 247.2 61.3 258.8 57.9 270.2 61.3 276.0 59.6 navy
pline 184.0 70.4 189.8 68.7 201.2 72.1 212.8 68.7 224.2 72.1 235.8 68.7 247.2 72.1 258.8 68.7 270.2 72.1 276.0 70.4 navy
pline 184.0 81.2 189.8 79.5 201.2 82.9 212.8 79.5 224.2 82.9 235.8 79.5 247.2 82.9 258.8 79.5 270.2 82.9 276.0 81.2 navy
line 189.8 38.0 189.8 47.1 navy
line 212.8 38.0 212.8 47.1 navy
line 235.8 38.0 235.8 47.1 navy
line 258.8 38.0 258.8 47.1 navy
line 201.2 50.5 201.2 61.3 navy
line 224.2 50.5 224.2 61.3 navy
line 247.2 50.5 247.2 61.3 navy
line 270.2 50.5 270.2 61.3 navy
line 189.8 57.9 189.8 68.7 navy
line 212.8 57.9 212.8 68.7 navy
line 235.8 57.9 235.8 68.7 navy
line 258.8 57.9 258.8 68.7 navy
line 201.2 72.1 201.2 82.9 navy
line 224.2 72.1 224.2 82.9 navy
line 247.2 72.1 247.2 82.9 navy
line 270.2 72.1 270.2 82.9 navy
line 189.8 79.5 189.8 92.0 navy
line 212.8 79.5 212.8 92.0 navy
line 235.8 79.5 235.8 92.0 navy
line 258.8 79.5 258.8 92.0 navy
text 230.0 17.4 "recrystallized" center bold size=7
poly 338.0 38.0 430.0 38.0 430.0 92.0 338.0 92.0 thin fill=white
pline 338.0 65.0 353.3 60.7 384.0 69.3 414.7 60.7 430.0 65.0 navy
line 353.3 38.0 353.3 60.7 navy
line 414.7 38.0 414.7 60.7 navy
line 384.0 69.3 384.0 92.0 navy
text 384.0 17.4 "grain growth" center bold size=7
arrow 130.0 65.0 176.0 65.0 red
arrow 284.0 65.0 330.0 65.0 red
:::

**1. Recovery** (low temperature): dislocations of opposite sign cancel each other and the rest arrange themselves in walls. The internal stresses fall and the electrical conductivity is restored. The grains look the same, and strength and hardness hardly change.

**2. Recrystallization:** new small grains without strain form at the boundaries of the deformed grains and grow until they fill the metal. **Strength and hardness fall sharply, ductility rises.** The **recrystallization temperature** is the temperature at which the change is complete in one hour. It is about **0.4 T_{m}** (in kelvin) for alloys and lower for very pure metals.

**3. Grain growth:** if the heating goes on, large grains grow and small ones disappear, because the total boundary area and its energy become smaller. Strength and toughness fall further, so this stage is avoided.

d^{n} − d_{0}^{n} = Kt, with n about 2, d_{0} the starting grain size and t the time.

**Factors that affect the recrystallization temperature:**

- More cold work lowers it. A minimum of 2 to 10 % cold work is needed.
- A smaller original grain size lowers it.
- A longer heating time lowers it.
- Impurities and alloying elements raise it.

**Hot working** is done above the recrystallization temperature: the metal softens as fast as it hardens. **Cold working** is done below it. Lead and tin recrystallize at or below room temperature, so they do not harden when they are bent in the hand.

:::note Example 4 (recrystallization temperature)
Estimate the recrystallization temperature of copper (T_{m} = 1356 K) and aluminium (T_{m} = 933 K).
Copper: 0.4 × 1356 = 542 K = **269 °C**. Aluminium: 0.4 × 933 = 373 K = **100 °C**.
(Commercial alloys need more, because impurities slow the process.)
:::

# 3.7 Strengthening Mechanisms

A metal deforms plastically when dislocations move. **All strengthening methods work by making the movement of dislocations more difficult.** As the strength grows, the ductility usually falls. The main methods are strain hardening, precipitation hardening, grain refinement and solid solution strengthening (see Module 2).

## 3.7.1 Strain hardening

**Strain hardening (work hardening)** is the increase of strength and hardness when a metal is deformed below its recrystallization temperature.

:::fig Strain hardening
type: draw
size: 460 150
arrow 66.0 34.0 226.0 34.0 navy
arrow 66.0 34.0 66.0 140.0 navy
text 226.0 22.4 "strain" right size=7
text 70.0 135.4 "stress" left size=7
pline 66.0 34.0 76.0 92.0 80.0 94.9 84.0 97.5 88.0 100.0 92.0 102.2 96.0 104.2 100.0 106.1 104.0 107.8 108.0 109.3 112.0 110.7 116.0 112.0 120.0 113.2 124.0 114.3 128.0 115.3 132.0 116.2 136.0 117.0 140.0 117.8 144.0 118.5 148.0 119.1 152.0 119.7 156.0 120.3 160.0 120.7 164.0 121.2 168.0 121.6 172.0 122.0 176.0 122.3 180.0 122.6 184.0 122.9 188.0 123.2 192.0 123.4 196.0 123.6 200.0 123.8 204.0 124.0 red
line 136.0 117.0 121.7 34.0 blue
dot 136.0 117.0
dot 76.0 92.0
text 81.0 83.4 "yield 1" left size=7
line 136.0 117.0 158.0 100.0 thin
dot 136.0 117.0
text 161.0 97.4 "yield 2" left size=6.8
text 121.7 22.4 "unload, load again" center size=6.6
arrow 290.0 34.0 430.0 34.0 navy
arrow 290.0 34.0 290.0 140.0 navy
text 430.0 22.4 "% cold work" right size=7
text 294.0 135.4 "" left size=7
pline 290.0 74.0 294.0 77.6 298.0 80.9 302.0 84.0 306.0 86.9 310.0 89.6 314.0 92.1 318.0 94.5 322.0 96.6 326.0 98.7 330.0 100.5 334.0 102.3 338.0 103.9 342.0 105.5 346.0 106.9 350.0 108.2 354.0 109.4 358.0 110.6 362.0 111.6 366.0 112.6 370.0 113.5 374.0 114.4 378.0 115.2 382.0 115.9 386.0 116.6 390.0 117.3 394.0 117.9 398.0 118.4 402.0 119.0 406.0 119.4 410.0 119.9 414.0 120.3 418.0 120.7 red
pline 290.0 122.0 294.0 114.0 298.0 106.9 302.0 100.5 306.0 94.7 310.0 89.6 314.0 85.0 318.0 80.9 322.0 77.2 326.0 74.0 330.0 71.0 334.0 68.4 338.0 66.0 342.0 63.9 346.0 62.0 350.0 60.4 354.0 58.8 358.0 57.5 362.0 56.3 366.0 55.2 370.0 54.2 374.0 53.4 378.0 52.6 382.0 51.9 386.0 51.3 390.0 50.7 394.0 50.2 398.0 49.8 402.0 49.4 406.0 49.0 410.0 48.7 414.0 48.4 418.0 48.2 blue
text 418.0 123.4 "strength, hardness" right size=7
text 418.0 53.4 "ductility" right size=7
:::

The number of dislocations rises from 10^{10} to 10^{16} per m^{2}. They block each other, so a higher stress is needed to go on. If the metal is unloaded and loaded again, it yields at the higher stress reached before.

- **Amount of cold work:** % CW = (A_{0} − A_{d})/A_{0} × 100, with A_{0} the area before and A_{d} the area after the deformation.
- **True stress and true strain:** σ = Kε^{n}, with n the strain hardening exponent (0.05 to 0.5) and K the strength coefficient. A metal with a high n can be stretched evenly, so it is good for sheet forming.
- **Uses:** wires, cold rolled sheets, springs, shot peened surfaces.
- **Limits:** lower ductility, internal stresses. The effect is lost on heating (annealing).

:::note Example 5 (percentage of cold work)
A copper rod is drawn from 15 mm to 12 mm diameter. Find the cold work.
% CW = (1 − 12^{2}/15^{2}) × 100 = (1 − 0.64) × 100 = **36 %**.
:::

## 3.7.2 Precipitation (age) hardening

Very small particles of a second phase stop the dislocations. The alloy must have a **solubility that falls strongly with temperature**. The best known example is **aluminium with 4 % copper** (duralumin).

:::fig Precipitation hardening of aluminium with 4 % copper
type: draw
size: 460 152
arrow 42.0 34.0 162.0 34.0 navy
arrow 42.0 34.0 42.0 144.0 navy
text 162.0 22.4 "% copper" right size=7
text 46.0 139.4 "T" left size=7
pline 46.0 34.0 50.0 64.0 60.0 90.0 78.0 110.0 blue
pline 78.0 110.0 60.0 126.0 42.0 138.0 blue
line 78.0 110.0 158.0 110.0 navy
pline 42.0 138.0 102.0 126.0 156.0 114.0 red
line 68.0 34.0 68.0 130.0 dash
text 54.0 103.4 "α" center bold size=7.6
text 120.0 69.4 "α + θ" center bold size=7.6
text 104.0 112.4 "α + L" center size=6.6
text 134.0 129.4 "liquid" center size=7
text 69.0 22.4 "4 %" center bold size=6.8
arrow 196.0 34.0 316.0 34.0 navy
arrow 196.0 34.0 196.0 144.0 navy
text 316.0 22.4 "time" right size=7
text 200.0 139.4 "T" left size=7
pline 200.0 40.0 216.0 112.0 242.0 112.0 246.0 40.0 260.0 40.0 270.0 70.0 296.0 70.0 308.0 42.0 red
text 229.0 115.4 "1" center bold size=7.4
text 251.0 75.4 "2" center bold size=7.4
text 283.0 73.4 "3" center bold size=7.4
arrow 346.0 34.0 446.0 34.0 navy
arrow 346.0 34.0 346.0 144.0 navy
text 446.0 22.4 "log time" right size=7
text 350.0 139.4 "hardness" left size=7
pline 346.0 69.7 349.0 70.6 352.0 72.0 355.0 73.9 358.0 76.5 361.0 79.7 364.0 83.8 367.0 88.6 370.0 94.0 373.0 99.9 376.0 105.9 379.0 111.6 382.0 116.7 385.0 120.6 388.0 123.1 391.0 124.0 394.0 123.1 397.0 120.6 400.0 116.7 403.0 111.6 406.0 105.9 409.0 99.9 412.0 94.0 415.0 88.6 418.0 83.8 421.0 79.7 424.0 76.5 427.0 73.9 430.0 72.0 433.0 70.6 436.0 69.7 red
line 391.0 34.0 391.0 124.0 hidden
text 391.0 126.4 "peak" center bold size=7
text 366.0 43.4 "under" center size=6.8
text 418.0 43.4 "over" center size=6.8
:::

1. **Solution treatment:** heat to about 550 °C and hold, until all copper is dissolved in one phase α.
2. **Quenching** in water: the copper has no time to leave, and a **supersaturated solid solution** is formed. It is soft.
3. **Ageing:** hold at 150 to 200 °C (**artificial ageing**) or at room temperature for days (**natural ageing**). Fine particles form in the order: GP zones → θ″ → θ′ → θ (CuAl_{2}).

- The hardness reaches a **peak** when the particles are fine and close together. The dislocations must cut the particles or bend around them.
- **Over-ageing:** with too long a time the particles grow large and far apart, and the hardness falls.
- **Uses:** aircraft skins and frames (Al-Cu, Al-Zn-Mg), beryllium copper springs, nickel superalloy blades.

## 3.7.3 Grain refinement

A grain boundary stops a dislocation, because the slip planes of the next grain have another direction. Dislocations pile up at the boundary. In a fine-grained metal there are more boundaries, so the metal is stronger.

:::fig Grain refinement and the Hall-Petch relation
type: draw
size: 460 132
poly 40.0 34.0 124.0 34.0 106.0 78.0 122.0 118.0 40.0 118.0 thin fill=blue
poly 124.0 34.0 200.0 34.0 200.0 118.0 122.0 118.0 106.0 78.0 thin fill=pink
line 46.0 42.0 112.0 42.0 thin
line 46.0 55.0 98.0 55.0 thin
line 46.0 68.0 98.0 68.0 thin
line 46.0 81.0 98.0 81.0 thin
line 46.0 94.0 98.0 94.0 thin
line 46.0 107.0 108.0 107.0 thin
line 124.0 40.0 140.0 112.0 thin
line 135.0 40.0 149.6 112.0 thin
line 146.0 40.0 159.2 112.0 thin
line 157.0 40.0 168.8 112.0 thin
line 168.0 40.0 178.4 112.0 thin
line 179.0 40.0 188.0 112.0 thin
line 190.0 40.0 197.6 112.0 thin
text 98.0 66.0 "⊥" center bold size=9
text 89.0 66.0 "⊥" center bold size=9
text 80.0 66.0 "⊥" center bold size=9
text 71.0 66.0 "⊥" center bold size=9
line 107.0 82.0 150.0 132.0 thin
dot 107.0 82.0
text 153.0 129.4 "grain boundary" left size=6.8
text 118.0 17.4 "dislocations pile up" center bold size=7
arrow 280.0 34.0 420.0 34.0 navy
arrow 280.0 34.0 280.0 118.0 navy
text 420.0 22.4 "1/√d" right size=7
text 284.0 113.4 "yield strength" left size=7
line 280.0 52.0 404.0 104.0 red
text 276.0 49.4 "σ_{0}" right bold size=7.4
text 354.0 65.4 "slope k_{y}" left size=7
text 294.0 22.4 "coarse" center size=6.6
text 346.0 22.4 "fine" center size=6.6
:::

**Hall-Petch equation: σ_{y} = σ_{0} + k_{y}/√d**

σ_{y} is the yield strength, d the mean grain diameter, σ_{0} the friction stress and k_{y} a constant of the metal.

Grain refinement is the only method that raises **both strength and toughness**. Fine grains are obtained by fast cooling, inoculation, recrystallization after cold work and small additions of Nb, V or Ti. For grains below about 10 to 20 nm the equation is no longer valid.

:::note Example 6 (Hall-Petch equation)
For a steel σ_{0} = 70 MPa and k_{y} = 0.74 MPa·m^{1/2}. Find the yield strength for the grain sizes 20 µm and 5 µm.
d = 20 × 10^{−6} m: σ_{y} = 70 + 0.74/√(20 × 10^{−6}) = 70 + 165 = **235 MPa**.
d = 5 × 10^{−6} m: σ_{y} = 70 + 0.74/√(5 × 10^{−6}) = 70 + 331 = **401 MPa**.
:::

# 3.8 Practice (with answers)

:::panel
1. What is the critical radius? (**The smallest radius of a stable nucleus**)
2. What happens to r* when the undercooling grows? (**It becomes smaller**)
3. Where does heterogeneous nucleation start? (**On mould walls, impurities or added particles**)
4. What is inoculation? (**Adding particles that help nucleation and give fine grains**)
5. What is the nose of the TTT curve? (**The temperature at which the change is fastest, about 540 °C**)
6. Which structure forms below M_{s}? (**Martensite**)
7. What is the cooling medium in normalizing? (**Still air**)
8. Which structure gives hardened steel its hardness? (**Martensite**)
9. Why is hardened steel tempered? (**To reduce brittleness and internal stress**)
10. Which gas is used in gas nitriding? (**Ammonia**)
11. Which elements enter the surface in cyaniding? (**Carbon and nitrogen**)
12. How does the frequency change the depth in induction hardening? (**A higher frequency gives a thinner layer**)
13. In which stage do the hardness and strength fall sharply? (**Recrystallization**)
14. What is the approximate recrystallization temperature? (**0.4 T_{m} in kelvin**)
:::

# 3.9 Quick Revision

:::panel
**Critical radius:** r* = −2γ/ΔG_{v} = 2γT_{m}/(ΔH_{f}ΔT); ΔG* = 16πγ^{3}/(3ΔG_{v}^{2}).
**Heterogeneous nucleation:** same r*, smaller barrier: ΔG*_{het} = ΔG*_{hom} S(θ).
**TTT:** pearlite 727 to 540 °C, bainite 540 to 215 °C, martensite below M_{s}. Critical cooling rate just misses the nose.
**Heat treatment:** annealing (furnace, soft), normalizing (air, fine pearlite), hardening (quench, martensite), tempering (below A_{1}, toughness).
**Surface hardening:** nitriding (NH_{3}, no quench), cyaniding (NaCN bath), induction (eddy currents), flame (oxy-acetylene).
**Heating of cold worked metal:** recovery (stress falls), recrystallization (new grains, soft), grain growth (weaker).
**Strengthening:** strain hardening (more dislocations), precipitation hardening (fine particles), grain refinement (σ_{y} = σ_{0} + k_{y}/√d).
:::

# 3.10 Important Exam Questions

:::panel
1. What is homogeneous nucleation? Derive the expression for the critical radius of a nucleus.
2. Compare homogeneous and heterogeneous nucleation. Why does heterogeneous nucleation need less undercooling?
3. Draw the TTT diagram of eutectoid steel and explain it. What is the critical cooling rate?
4. Explain annealing, normalizing, hardening and tempering with their aims, temperatures and structures.
5. Explain nitriding and cyaniding with neat sketches, advantages and uses.
6. Explain induction hardening and flame hardening with neat sketches.
7. Explain recovery, recrystallization and grain growth with a neat sketch of the change of properties.
8. Explain strain hardening and grain refinement. State the Hall-Petch equation.
9. Explain the steps of precipitation hardening of an aluminium-copper alloy with neat sketches.
:::
