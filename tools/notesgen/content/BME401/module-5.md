---
code: BME401
subject: Applied Thermodynamics
scheme: VTU 2022 Scheme
module: 5
title: Reciprocating Compressors and Steam Nozzles
syllabus: Operation of a single-stage reciprocating compressor. Work input through p-v diagram and steady flow analysis. Effect of clearance and volumetric efficiency. Adiabatic, isothermal and mechanical efficiencies. Multi-stage compressor, saving in work, optimum intermediate pressure, inter-cooling, minimum work. Steam nozzles: flow of steam through nozzles, shape of nozzles, effect of friction, critical pressure ratio, supersaturated flow. (Texts: P. K. Nag, Engineering Thermodynamics; Yunus A. Cengel and Michael A. Boles, Thermodynamics)
---

# 5.1 Reciprocating Air Compressors

A **compressor** raises the pressure of a gas by using work from a motor or an engine. In a **reciprocating compressor** a piston moves to and fro in a cylinder. It is used for high pressure and small flow.

**Uses of compressed air:** pneumatic tools, spray painting, filling tyres, starting large diesel engines, air brakes, blast furnaces, cleaning and refrigeration.

| Basis | Types |
|---|---|
| Action | Single-acting (one side of the piston), double-acting (both sides) |
| Stages | Single-stage (up to about 7 bar), multi-stage |
| Cooling | Air-cooled, water-cooled |
| Drive | Electric motor, engine |
| Delivery pressure | Low, medium and high pressure |

## 5.1.1 Working of a single-stage compressor

:::fig Single-acting reciprocating air compressor
type: draw
size: 460 92
poly 90 12 230 12 230 18 90 18 thin fill=grey
poly 90 66 230 66 230 72 90 72 thin fill=grey
poly 84 12 90 12 90 72 84 72 thin fill=grey
poly 150 19 172 19 172 65 150 65 thin fill=cream
line 172 42 262 42 thick
line 262 42 300 66 thick
circle 300 42 24 thin
line 300 42 300 66 thick
circle 300 42 2.4 fill=white thin
circle 262 42 2.4 fill=white thin
poly 84 24 74 24 74 34 84 34 thin fill=white
poly 84 50 74 50 74 60 84 60 thin fill=white
arrow 40 29 74 29 navy
arrow 74 55 40 55 navy
text 36 27 "air in at p₁" right size=6.8
text 36 53 "air out at p₂" right size=6.8
text 81 15 "inlet valve" right size=6.4
text 81 64 "delivery valve" right size=6.4
text 161 40 "piston" center size=6.4
text 200 80 "cooling fins or water jacket" center size=6.6
line 96 72 96 77 thin
line 104 72 104 77 thin
line 112 72 112 77 thin
line 120 72 120 77 thin
line 128 72 128 77 thin
line 136 72 136 77 thin
line 144 72 144 77 thin
line 152 72 152 77 thin
line 160 72 160 77 thin
line 168 72 168 77 thin
line 176 72 176 77 thin
line 184 72 184 77 thin
line 192 72 192 77 thin
line 200 72 200 77 thin
line 208 72 208 77 thin
line 216 72 216 77 thin
line 224 72 224 77 thin
line 96 12 96 7 thin
line 104 12 104 7 thin
line 112 12 112 7 thin
line 120 12 120 7 thin
line 128 12 128 7 thin
line 136 12 136 7 thin
line 144 12 144 7 thin
line 152 12 152 7 thin
line 160 12 160 7 thin
line 168 12 168 7 thin
line 176 12 176 7 thin
line 184 12 184 7 thin
line 192 12 192 7 thin
line 200 12 200 7 thin
line 208 12 208 7 thin
line 216 12 216 7 thin
line 224 12 224 7 thin
text 218 48 "piston rod" center size=6.2
text 300 8 "crank" center size=6.6
text 252 28 "crosshead" center size=6.2
:::

1. **Suction stroke.** The piston moves away from the head and the pressure in the cylinder falls a little below the outside pressure. The inlet valve opens and air enters.
2. **Compression.** The piston returns and the inlet valve closes. The air is compressed until its pressure is a little above the pressure in the receiver.
3. **Delivery.** The delivery valve opens, and the air is pushed out at constant pressure till the end of the stroke.

The valves work by themselves through the difference of pressure on the two sides. One cycle is completed in one turn of the crank.

| Term | Meaning |
|---|---|
| Free air delivered (FAD) | Volume of air delivered, measured at the pressure and temperature of the surroundings |
| Pressure ratio | Delivery pressure/suction pressure |
| Swept volume | (π/4)D²L for each stroke |
| Capacity | Volume of free air delivered per minute |

# 5.2 Work Input from the p-V Diagram

:::fig Single-stage compressor without clearance: p-V diagram
type: draw
size: 460 118
arrow 130 17 338 17 navy
arrow 130 17 130 111 navy
pline 183.7 93.8 188.1 86.3 192.5 80.1 196.8 74.8 201.2 70.2 205.6 66.2 210.0 62.7 214.4 59.7 218.8 57 223.1 54.5 227.5 52.3 231.9 50.4 236.3 48.6 240.7 47 245.1 45.5 249.4 44.2 253.8 42.9 258.2 41.8 262.6 40.7 267.0 39.7 271.4 38.8 275.7 38 280.1 37.2 284.5 36.4 288.9 35.7 293.3 35.1 297.7 34.5 302.0 33.9 306.4 33.4 310.8 32.8 315.2 32.4 red
pline 183.7 93.8 130.0 93.8 blue
pline 130.0 32.4 315.2 32.4 blue
pline 130.0 32.4 130.0 93.8 blue
pline 167.0 93.8 172.0 84.8 176.9 77.6 181.9 71.8 186.8 67.1 191.7 63.1 196.7 59.7 201.6 56.7 206.5 54.2 211.5 51.9 216.4 49.9 221.4 48.1 226.3 46.5 231.2 45.1 236.2 43.8 241.1 42.6 246.0 41.5 251.0 40.5 255.9 39.6 260.9 38.7 265.8 37.9 270.7 37.2 275.7 36.5 280.6 35.9 285.6 35.3 290.5 34.7 295.4 34.2 300.4 33.7 305.3 33.2 310.2 32.8 315.2 32.4 hidden
dot 315.2 32.4
text 320.2 30.8 "1" left bold size=7.5
dot 183.7 93.8
text 187.7 96.2 "2" left bold size=7.5
dot 130.0 93.8
text 125 92.2 "3" right bold size=7.5
dot 130.0 32.4
text 125 30.8 "4" right bold size=7.5
text 211.8 67.8 "polytropic" left size=7
text 178.7 65.4 "isothermal" right size=7
text 222.6 22.8 "suction" center size=7
text 336 7 "Volume V" right size=7.4
text 135 106 "Pressure p" left size=7.4
:::

**Processes:** 4–1 suction at pressure p_{1}; 1–2 compression following pV^{n} = constant; 2–3 delivery at pressure p_{2}.

**Work done per cycle** = area 1-2-3-4 = work of compression and delivery − work of suction

W = (p_{2}V_{2} − p_{1}V_{1})/(n − 1) + p_{2}V_{2} − p_{1}V_{1}

= [n/(n − 1)](p_{2}V_{2} − p_{1}V_{1})

= [n/(n − 1)] p_{1}V_{1}[p_{2}V_{2}/(p_{1}V_{1}) − 1]

From p_{1}V_{1}^{n} = p_{2}V_{2}^{n}: V_{2}/V_{1} = (p_{1}/p_{2})^{1/n}, so p_{2}V_{2}/(p_{1}V_{1}) = (p_{2}/p_{1})^{(n−1)/n}

**W = [n/(n − 1)] p_{1}V_{1}[(p_{2}/p_{1})^{(n−1)/n} − 1]**

or, with p_{1}V_{1} = mRT_{1}, W = [n/(n − 1)] mRT_{1}[(p_{2}/p_{1})^{(n−1)/n} − 1]

- For **adiabatic** compression put n = γ.
- For **isothermal** compression W = p_{1}V_{1} ln(p_{2}/p_{1}). This is the **least work**, so the cylinder is cooled by fins or a water jacket.

**Indicated power** = W × number of cycles per second. The delivery temperature is T_{2} = T_{1}(p_{2}/p_{1})^{(n−1)/n}.

## 5.2.1 Comparison of the three kinds of compression

:::fig Isothermal, polytropic and adiabatic compression from the same state
type: draw
size: 460 132
arrow 130 17 338 17 navy
arrow 130 17 130 125 navy
pline 160.9 105.2 166.0 92.6 171.2 83.2 176.3 75.8 181.4 69.9 186.6 65.1 191.7 61.1 196.9 57.7 202.0 54.8 207.2 52.3 212.3 50.1 217.4 48.1 222.6 46.4 227.7 44.9 232.9 43.5 238.0 42.2 243.2 41.1 248.3 40 253.5 39.1 258.6 38.2 263.7 37.4 268.9 36.6 274.0 35.9 279.2 35.3 284.3 34.6 289.5 34.1 294.6 33.5 299.8 33 304.9 32.6 310.0 32.1 315.2 31.7 blue
pline 176.7 105.2 181.3 95.1 185.9 86.8 190.5 79.9 195.1 74.2 199.8 69.3 204.4 65.1 209.0 61.5 213.6 58.3 218.2 55.6 222.8 53.1 227.5 50.9 232.1 48.9 236.7 47.1 241.3 45.5 245.9 44 250.5 42.7 255.2 41.5 259.8 40.3 264.4 39.3 269.0 38.4 273.6 37.5 278.2 36.6 282.9 35.9 287.5 35.2 292.1 34.5 296.7 33.9 301.3 33.3 306.0 32.7 310.6 32.2 315.2 31.7 red
pline 181.5 105.2 186.0 95.6 190.4 87.6 194.9 80.9 199.3 75.2 203.8 70.3 208.2 66.1 212.7 62.5 217.1 59.2 221.6 56.4 226.1 53.9 230.5 51.6 235.0 49.6 239.4 47.7 243.9 46 248.3 44.5 252.8 43.1 257.3 41.9 261.7 40.7 266.2 39.6 270.6 38.6 275.1 37.7 279.5 36.8 284.0 36 288.4 35.3 292.9 34.6 297.4 33.9 301.8 33.3 306.3 32.8 310.7 32.2 315.2 31.7 gold
pline 130.0 105.2 181.5 105.2 navy
pline 130.0 31.7 315.2 31.7 navy
pline 188.2 83.2 211.5 89.8 thin
dot 315.2 31.7
text 320.2 31.1 "1" left bold size=7.5
dot 160.9 105.2
text 159.9 108.6 "2i" center bold size=7.5
dot 176.7 105.2
text 176.7 108.6 "2" center bold size=7.5
dot 181.5 105.2
text 186.5 107.6 "2s" left bold size=7.5
dot 130.0 105.2
text 125 102.6 "3" right bold size=7.5
dot 130.0 31.7
text 125 29.1 "4" right bold size=7.5
text 162 61.3 "isothermal" center size=7
text 230.3 56.9 "adiabatic (n = 1.4)" left size=7
text 214.5 87.2 "polytropic (n = 1.3)" left size=7
text 336 7 "Volume V" right size=7.4
text 135 120 "Pressure p" left size=7.4
:::

The work is the area to the left of the curve. It is the smallest for isothermal and the largest for adiabatic compression. Real compression is polytropic with n between 1.2 and 1.35.

:::note Example 1 (Isothermal, polytropic and adiabatic work)
**Question.** 1 kg of air at 300 K is compressed from 1 bar to 6 bar. Find the work for isothermal compression, for polytropic compression with n = 1.3 and for adiabatic compression. Find the final temperatures.

**Solution.** RT_{1} = 0.287 × 300 = 86.1 kJ/kg

Isothermal: W = 86.1 × ln 6 = **154.3 kJ/kg**; T_{2} = **300 K**

Polytropic: W = (1.3/0.3) × 86.1 × (6^{0.2308} − 1) = **191.1 kJ/kg**; T_{2} = 300 × 6^{0.2308} = **454 K**

Adiabatic: W = (1.4/0.4) × 86.1 × (6^{0.2857} − 1) = **201.5 kJ/kg**; T_{2} = 300 × 6^{0.2857} = **501 K**

Isothermal efficiency of the polytropic compression = 154.3/191.1 = **80.7%**
:::

**How compression is made close to isothermal:** fins on the cylinder for small compressors, a water jacket for large ones, spraying cold water into the cylinder, low speed, and cooling between stages.

# 5.3 Work Input from Steady Flow Analysis

A compressor takes in and delivers air continuously, so it can also be studied as a steady flow machine. Neglect the changes of kinetic and potential energy. For 1 kg of air the energy equation is

w = (h_{2} − h_{1}) + q

Here w is the work supplied and q is the heat carried away by the cooling water.

**From the property relation.** For a reversible process dq = dh − v dp, with dq the heat added. The work supplied is dw = dh − dq = v dp. So

**w = ∫v dp, from p_{1} to p_{2}**

**Polytropic compression:** v = v_{1}(p_{1}/p)^{1/n}

w = v_{1}p_{1}^{1/n} ∫p^{−1/n} dp = [n/(n − 1)] p_{1}v_{1}[(p_{2}/p_{1})^{(n−1)/n} − 1]

This is the same as the result from the p-V diagram.

**Adiabatic compression:** q = 0, so w = h_{2} − h_{1} = **c_{p}(T_{2} − T_{1})**

**Isothermal compression:** v = p_{1}v_{1}/p, so w = **p_{1}v_{1} ln(p_{2}/p_{1})**. For an ideal gas h_{2} = h_{1}, so all the work goes away as heat to the cooling water.

**Heat to the jacket water.** In the last example with n = 1.3: q = w − c_{p}(T_{2} − T_{1}) = 191.1 − 1.005(453.6 − 300) = **36.7 kJ/kg**.

# 5.4 Efficiencies of a Compressor

- **Isothermal efficiency** = isothermal work/actual (indicated) work
- **Adiabatic (isentropic) efficiency** = isentropic work/actual work
- **Mechanical efficiency** = indicated power/shaft power

- **Overall isothermal efficiency** = isothermal power/shaft power
- **Volumetric efficiency** = volume of free air drawn in per stroke/swept volume

The isothermal efficiency is used for reciprocating compressors, because they are cooled. The isentropic efficiency is used for rotary compressors, which run too fast to be cooled well.

# 5.5 Clearance and Volumetric Efficiency

**Clearance volume** is the space left between the piston and the cylinder head at the end of the delivery stroke. It is needed to give room for the valves, to prevent the piston from striking the head when the parts expand by heat, and to allow for machining tolerance.

**Effect of clearance**

Compressed air left in the clearance volume at p_{2} expands during the return stroke along 3–4. Fresh air can enter only after the pressure falls to p_{1} at point 4. So the volume of air drawn in is reduced from V_{1} − V_{3} to V_{1} − V_{4}.

:::fig Single-stage compressor with clearance: p-V diagram
type: draw
size: 460 143
arrow 110 42 358 42 navy
arrow 110 42 110 136 navy
pline 174.9 118.8 180.3 111.3 185.6 105.1 190.9 99.8 196.2 95.2 201.5 91.2 206.8 87.7 212.1 84.7 217.4 82 222.7 79.5 228.0 77.3 233.3 75.4 238.6 73.6 243.9 72 249.2 70.5 254.5 69.2 259.8 67.9 265.1 66.8 270.4 65.7 275.7 64.7 281.0 63.8 286.3 63 291.6 62.2 296.9 61.4 302.2 60.7 307.5 60.1 312.8 59.5 318.1 58.9 323.4 58.4 328.7 57.8 334.0 57.4 red
pline 174.9 118.8 134.0 118.8 blue
pline 192.8 57.4 334.0 57.4 blue
pline 134.0 118.8 136.0 111.3 137.9 105.1 139.9 99.8 141.8 95.2 143.8 91.2 145.8 87.7 147.7 84.7 149.7 82 151.6 79.5 153.6 77.3 155.5 75.4 157.5 73.6 159.5 72 161.4 70.5 163.4 69.2 165.3 67.9 167.3 66.8 169.3 65.7 171.2 64.7 173.2 63.8 175.1 63 177.1 62.2 179.1 61.4 181.0 60.7 183.0 60.1 184.9 59.5 186.9 58.9 188.9 58.4 190.8 57.8 192.8 57.4 red
pline 134.0 42 134.0 118.8 hidden
pline 334.0 42 334.0 57.4 hidden
pline 192.8 42 192.8 57.4 hidden
dot 334.0 57.4
text 339 57.8 "1" left bold size=7.5
dot 174.9 118.8
text 178.9 121.2 "2" left bold size=7.5
dot 134.0 118.8
text 129 119.2 "3" right bold size=7.5
dot 192.8 57.4
text 195.8 61.8 "4" left bold size=7.5
text 115 131 "Pressure p" left size=7.4
dim 134 24 334 24 "swept volume (V1 − V3)"
dim 192.8 36 334 36 ""
text 260 45 "actual suction (V1 − V4)" center size=6.8
text 356 32 "Volume V" left size=7.4
dim 110 16 134 16 ""
text 116 7 "clearance V3" left size=6.8
:::

**Derivation**

Swept volume V_{s} = V_{1} − V_{3}; clearance volume V_{c} = V_{3}; clearance ratio k = V_{c}/V_{s}

Volumetric efficiency = actual volume drawn in/swept volume

η_{v} = (V_{1} − V_{4})/(V_{1} − V_{3})

V_{1} = V_{s} + V_{c}, so η_{v} = (V_{s} + V_{c} − V_{4})/V_{s} = 1 + V_{c}/V_{s} − (V_{4}/V_{c})(V_{c}/V_{s})

η_{v} = 1 + k − k(V_{4}/V_{3})

For the expansion 3–4: p_{3}V_{3}^{n} = p_{4}V_{4}^{n}, so V_{4}/V_{3} = (p_{2}/p_{1})^{1/n}

**η_{v} = 1 + k − k(p_{2}/p_{1})^{1/n}**

**Work done:** the air expanded in 3–4 returns its work. So clearance does not change the work per kg of air delivered:

W = [n/(n − 1)] p_{1}(V_{1} − V_{4})[(p_{2}/p_{1})^{(n−1)/n} − 1]

**Factors that reduce the volumetric efficiency:** larger clearance, higher pressure ratio, heating of the air by hot cylinder walls, resistance of the inlet valve and filter, leakage past the piston rings, and high speed.

If the volume is measured at free air conditions (p_{a}, T_{a}), multiply by (p_{1}T_{a})/(p_{a}T_{1}).

### Example 2: Problem on a Single-Stage Compressor

**Question.** A single-acting single-stage compressor delivers 2 m³/min of free air from 1 bar, 27°C to 7 bar at 300 rpm. The compression and expansion follow pV^{1.3} = constant, the clearance is 5% of the swept volume and the stroke is 1.2 times the bore. The mechanical efficiency is 85% and the drive efficiency is 90%. Find the indicated power, the isothermal efficiency, the motor power and the cylinder dimensions.

**Solution.**

**Data:** p_{1} = 100 kN/m², p_{2} = 700 kN/m², V = 2/60 = 0.03333 m³/s, n = 1.3, k = 0.05, L = 1.2D

**Indicated power**

IP = [n/(n − 1)] p_{1}V[(p_{2}/p_{1})^{(n−1)/n} − 1]

= (1.3/0.3) × 100 × 0.03333 × (7^{0.2308} − 1) = 14.444 × 0.5668 = **8.19 kW**

**Isothermal efficiency**

Isothermal power = p_{1}V ln(p_{2}/p_{1}) = 100 × 0.03333 × ln 7 = 6.49 kW

Isothermal efficiency = 6.49/8.19 = **79.2%**

**Motor power**

Shaft power = 8.19/0.85 = 9.63 kW

Motor power = 9.63/0.90 = **10.70 kW**

**Volumetric efficiency**

η_{v} = 1 + k − k(p_{2}/p_{1})^{1/n} = 1 + 0.05 − 0.05 × 7^{0.7692} = 1.05 − 0.2234 = **82.7%**

**Cylinder dimensions**

Free air per stroke = 2/300 = 0.006667 m³

Swept volume = 0.006667/0.8266 = 0.008065 m³

(π/4)D²(1.2D) = 0.008065, so D³ = 0.008557 m³

**D = 0.2045 m = 205 mm** and **L = 1.2 × 204.5 = 245 mm**

**Delivery temperature**

T_{2} = 300 × 7^{0.2308} = 470 K = **197°C**

# 5.6 Multi-Stage Compression

:::fig Two-stage compressor with an intercooler
type: draw
size: 460 132
poly 40 27 130 27 130 83 40 83 thin fill=grey
poly 72 29 88 29 88 81 72 81 thin fill=cream
poly 250 37 320 37 320 73 250 73 thin fill=grey
poly 276 39 290 39 290 71 276 71 thin fill=cream
poly 157 87 227 87 227 111 157 111 thin fill=green
text 192 96.4 "Intercooler" center size=7.2
poly 372 40 428 40 428 70 372 70 thin fill=cream
text 400 52.4 "Receiver" center size=7.2
arrow 10 41 40 41 navy
text 24 47 "air" center size=6.6
text 24 31 "p₁, T₁" center size=6.6
pline 56 83 56 99 navy
arrow 56 99 156 99 navy
text 104 103 "p₂, T₂" center size=6.8
pline 228 99 262 99 navy
arrow 262 99 262 74 navy
text 266 91 "p₂, T₃ = T₁" left size=6.8
pline 262 37 262 19 346 19 346 55 navy
arrow 346 55 371 55 navy
text 310 23 "p₃, T₄" center size=6.8
arrow 192 125 192 112 navy
text 197 120 "cold water in" left size=6.4
arrow 180 87 180 73 navy
text 176 67 "warm water out" center size=6.4
text 85 17 "low-pressure cylinder" center size=6.8
text 285 7 "high-pressure cylinder" center size=6.8
:::

**Why multi-stage compression**

A single stage with a high pressure ratio has a very low volumetric efficiency, a high delivery temperature that burns the lubricating oil, and high leakage and stress. In multi-stage compression the air is cooled in an **intercooler** between the stages.

**Advantages:** less work; better volumetric efficiency; lower delivery temperature; lighter cylinders for the low-pressure stage; better mechanical balance; less leakage.

:::fig Two-stage compression with intercooling: work saved is shaded
type: draw
size: 460 124
poly 144.6 96.1 146.2 90.1 147.7 84.7 149.3 80.1 150.8 76 152.4 72.3 154.0 69 155.5 66.1 157.1 63.4 158.7 61 160.2 58.8 161.8 56.7 163.3 54.9 164.9 53.2 166.5 51.6 168.0 50.2 169.6 48.8 171.1 47.6 172.7 46.4 174.3 45.3 175.8 44.3 177.4 43.3 179.0 42.4 180.5 41.6 182.1 40.8 183.6 40 185.2 39.3 186.8 38.6 188.3 38 189.9 37.4 191.4 36.8 191.4 36.8 171.9 36.8 171.9 36.8 170.8 37.4 169.6 38 168.5 38.6 167.4 39.3 166.2 40 165.1 40.8 163.9 41.6 162.8 42.4 161.7 43.3 160.5 44.3 159.4 45.3 158.3 46.4 157.1 47.6 156.0 48.8 154.9 50.2 153.7 51.6 152.6 53.2 151.5 54.9 150.3 56.7 149.2 58.8 148.1 61 146.9 63.4 145.8 66.1 144.7 69 143.5 72.3 142.4 76 141.3 80.1 140.1 84.7 139.0 90.1 137.9 96.1 thin fill=pink
arrow 120 17 348 17 navy
arrow 120 17 120 117 navy
pline 191.4 36.8 196.0 35.3 200.5 33.9 205.1 32.8 209.6 31.7 214.1 30.8 218.7 30 223.2 29.3 227.7 28.6 232.3 28 236.8 27.4 241.4 26.9 245.9 26.5 250.4 26 255.0 25.7 259.5 25.3 264.0 25 268.6 24.6 273.1 24.3 277.6 24.1 282.2 23.8 286.7 23.6 291.3 23.4 295.8 23.1 300.3 22.9 304.9 22.7 309.4 22.6 313.9 22.4 318.5 22.2 323.0 22.1 327.5 21.9 red
pline 191.4 36.8 171.9 36.8 blue
pline 137.9 96.1 139.0 90.1 140.1 84.7 141.3 80.1 142.4 76 143.5 72.3 144.7 69 145.8 66.1 146.9 63.4 148.1 61 149.2 58.8 150.3 56.7 151.5 54.9 152.6 53.2 153.7 51.6 154.9 50.2 156.0 48.8 157.1 47.6 158.3 46.4 159.4 45.3 160.5 44.3 161.7 43.3 162.8 42.4 163.9 41.6 165.1 40.8 166.2 40 167.4 39.3 168.5 38.6 169.6 38 170.8 37.4 171.9 36.8 red
pline 144.6 96.1 146.2 90.1 147.7 84.7 149.3 80.1 150.8 76 152.4 72.3 154.0 69 155.5 66.1 157.1 63.4 158.7 61 160.2 58.8 161.8 56.7 163.3 54.9 164.9 53.2 166.5 51.6 168.0 50.2 169.6 48.8 171.1 47.6 172.7 46.4 174.3 45.3 175.8 44.3 177.4 43.3 179.0 42.4 180.5 41.6 182.1 40.8 183.6 40 185.2 39.3 186.8 38.6 188.3 38 189.9 37.4 191.4 36.8 hidden
pline 120.0 21.9 327.5 21.9 blue
pline 120.0 96.1 144.6 96.1 blue
pline 120.0 21.9 120.0 96.1 blue
pline 120.0 36.8 171.9 36.8 blue
dot 327.5 21.9
text 332.5 22.3 "1" left bold size=7.5
dot 191.4 36.8
text 196.4 38.2 "2" left bold size=7.5
dot 171.9 36.8
text 167.9 28.2 "3" right bold size=7.5
dot 137.9 96.1
text 133.9 99.5 "4" right bold size=7.5
text 115 34.2 "p₂" right size=7
text 115 19.3 "p₁" right size=7
text 115 93.5 "p₃" right size=7
text 192.6 59.4 "work saved" left size=7
text 346 7 "Volume V" right size=7.4
text 125 112 "Pressure p" left size=7.4
:::

**Condition for minimum work**

Let p_{1}, p_{2}, p_{3} be the suction, intermediate and delivery pressures. With perfect intercooling T_{3} = T_{1}, so p_{2}V_{3} = p_{1}V_{1}. Let a = (n − 1)/n. Total work

W = [n/(n − 1)] p_{1}V_{1}[(p_{2}/p_{1})^{a} + (p_{3}/p_{2})^{a} − 2]

p_{1} and p_{3} are fixed. For minimum work dW/dp_{2} = 0:

a p_{2}^{a−1}/p_{1}^{a} − a p_{3}^{a}/p_{2}^{a+1} = 0

p_{2}^{2a} = (p_{1}p_{3})^{a}, so **p_{2} = √(p_{1}p_{3})**, that is **p_{2}/p_{1} = p_{3}/p_{2}**

The pressure ratio, the work and the delivery temperature are the same in each stage.

**Minimum work = 2[n/(n − 1)] p_{1}V_{1}[(p_{3}/p_{1})^{(n−1)/(2n)} − 1]**

For z stages the ratio of each stage is (p_{z+1}/p_{1})^{1/z}.

**Intercooling.** In **perfect intercooling** the air is cooled back to the first temperature, T_{3} = T_{1}. In imperfect intercooling T_{3} is higher than T_{1} and the work saved is less. Heat rejected in the intercooler = mc_{p}(T_{2} − T_{3}). An **after-cooler** cools the air after the last stage, so that moisture separates and the receiver can be smaller.

### Example 3: Saving in work by two-stage compression

**Question.** Air at 1 bar and 27°C is compressed to 16 bar with n = 1.3. Find the percentage saving in work when two stages with perfect intercooling are used in place of one stage. Work for 1 kg of air.

**Solution.**

Intermediate pressure p_{2} = √(1 × 16) = **4 bar**

Two-stage work = 2 × (1.3/0.3) × 0.287 × 300 × (4^{0.2308} − 1) = 746.2 × 0.3770 = **281.3 kJ/kg**

Single-stage work = (1.3/0.3) × 0.287 × 300 × (16^{0.2308} − 1) = 373.1 × 0.8962 = **334.4 kJ/kg**

**Saving** = (334.4 − 281.3)/334.4 = **15.9%**

Delivery temperature: single stage 300 × 16^{0.2308} = 568.8 K (296°C); two-stage 300 × 4^{0.2308} = 413.1 K (140°C).

:::note Example 4 (Power of a two-stage compressor)
**Question.** A two-stage compressor takes in 3 m³/min of free air at 1 bar and 300 K and delivers it at 25 bar. The law of compression is pV^{1.25} = constant and the intercooling is perfect. Find the best intermediate pressure, the indicated power, the heat rejected in the intercooler and the isothermal efficiency. Compare with single-stage compression.

**Solution.**

p_{2} = √(1 × 25) = **5 bar**; (n − 1)/n = 0.2; 5^{0.2} = 1.3797

V = 3/60 = 0.05 m³/s, so p_{1}V = 100 × 0.05 = 5 kW

IP = 2 × (1.25/0.25) × 5 × (1.3797 − 1) = **18.99 kW**

T_{2} = 300 × 1.3797 = 413.9 K (141°C)

Mass flow = 5/(0.287 × 300) = 0.0581 kg/s

Heat rejected in the intercooler = 0.0581 × 1.005(413.9 − 300) = **6.65 kW**

Isothermal power = 5 × ln 25 = 16.09 kW; isothermal efficiency = 16.09/18.99 = **84.8%**

Single stage: power = 5 × 5 × (25^{0.2} − 1) = 22.59 kW, and T_{2} = 300 × 25^{0.2} = 571 K (298°C)

Saving = (22.59 − 18.99)/22.59 = **16%**
:::

**Three or more stages.** For minimum work the pressure ratio of every stage is the same. For z stages

**W = z[n/(n − 1)] p_{1}V_{1}[(p_{z+1}/p_{1})^{(n−1)/(zn)} − 1]**

For example, from 1 bar to 27 bar in three stages the ratio of each stage is 27^{1/3} = 3, so the intermediate pressures are 3 bar and 9 bar.

# 5.7 Steam Nozzles

A **steam nozzle** is a passage of varying area that changes the pressure energy of steam into kinetic energy. It directs a high-velocity jet on the blades of a steam turbine.

:::fig Convergent-divergent nozzle and convergent nozzle
type: draw
size: 460 107
poly 60 91 100 85 134 67 160 64 250 83 250 27 160 46 134 43 100 25 60 19 thin fill=grey
line 60 55 250 55 center
line 146 91 146 17 hidden
poly 320 89 420 65 420 45 320 21 thin fill=grey
line 320 55 420 55 center
arrow 30 55 58 55 navy
arrow 252 55 282 55 navy
arrow 292 55 318 55 navy
arrow 422 55 448 55 navy
text 42 61 "p₁" center size=7.2
text 268 61 "p₂" center size=7.2
text 146 95 "throat" center size=7
text 155 7 "Convergent-divergent (p₂/p₁ below critical)" center size=7.2
text 370 7 "Convergent" center size=7.2
:::

- **Convergent:** the area falls from inlet to exit. Used when the back pressure is equal to or more than the critical pressure.
- **Divergent:** the area increases. Used when the flow is already sonic.
- **Convergent-divergent:** the area falls to a minimum at the **throat** and then increases. Used when the back pressure is less than the critical pressure; the velocity becomes sonic at the throat and supersonic after it.

## 5.7.1 Why the area first falls and then rises

:::fig Pressure, velocity and specific volume along a convergent-divergent nozzle
type: draw
size: 460 155.4
poly 120.0 147 126.0 143.4 132.0 140.1 138.0 136.9 144.0 133.9 150.0 131.2 156.0 128.7 162.0 126.4 168.0 124.3 174.0 122.4 180.0 120.8 186.0 119.4 192.0 118.2 198.0 117.3 204.0 116.6 210.0 116.2 216.0 116 222.0 116.7 228.0 117.4 234.0 118.1 240.0 118.8 246.0 119.5 252.0 120.2 258.0 121 264.0 121.7 270.0 122.4 276.0 123.1 282.0 123.8 288.0 124.5 294.0 125.2 300.0 125.9 306.0 126.6 312.0 127.3 318.0 128 324.0 128.8 330.0 129.5 336.0 130.2 342.0 130.9 348.0 131.6 354.0 132.3 360.0 133 360.0 89 354.0 89.7 348.0 90.4 342.0 91.1 336.0 91.8 330.0 92.5 324.0 93.2 318.0 94 312.0 94.7 306.0 95.4 300.0 96.1 294.0 96.8 288.0 97.5 282.0 98.2 276.0 98.9 270.0 99.6 264.0 100.3 258.0 101 252.0 101.8 246.0 102.5 240.0 103.2 234.0 103.9 228.0 104.6 222.0 105.3 216.0 106 210.0 105.8 204.0 105.4 198.0 104.7 192.0 103.8 186.0 102.6 180.0 101.2 174.0 99.6 168.0 97.7 162.0 95.6 156.0 93.3 150.0 90.8 144.0 88.1 138.0 85.1 132.0 81.9 126.0 78.6 120.0 75 thin fill=grey
line 216 141 216 7 hidden
text 216 143.4 "throat" center size=7
line 112 111 368 111 center
arrow 88 111 116 111 navy
arrow 364 111 392 111 navy
arrow 120 7 368 7 navy
arrow 120 7 120 65 navy
pline 120.0 50.9 128.0 50.5 136.0 49.9 144.0 49.3 152.0 48.5 160.0 47.5 168.0 46.3 176.0 44.8 184.0 43.2 192.0 41.3 200.0 39.1 208.0 36.8 216.0 34.3 224.0 31.7 232.0 29.2 240.0 26.8 248.0 24.4 256.0 22.3 264.0 20.5 272.0 18.9 280.0 17.5 288.0 16.3 296.0 15.4 304.0 14.6 312.0 13.9 320.0 13.4 328.0 13 336.0 12.7 344.0 12.5 352.0 12.3 360.0 12.1 red
pline 120.0 10.6 128.0 10.9 136.0 11.5 144.0 12.4 152.0 13.6 160.0 15.1 168.0 16.8 176.0 18.7 184.0 20.7 192.0 22.8 200.0 24.9 208.0 27.1 216.0 29.3 224.0 31.4 232.0 33.4 240.0 35.4 248.0 37.2 256.0 38.9 264.0 40.5 272.0 42 280.0 43.3 288.0 44.5 296.0 45.6 304.0 46.5 312.0 47.3 320.0 48 328.0 48.6 336.0 49.1 344.0 49.6 352.0 50 360.0 50.3 blue
pline 120.0 13.4 128.0 13.4 136.0 13.4 144.0 13.5 152.0 13.5 160.0 13.5 168.0 13.6 176.0 13.6 184.0 13.7 192.0 13.8 200.0 14 208.0 14.2 216.0 14.4 224.0 14.7 232.0 15.1 240.0 15.6 248.0 16.2 256.0 16.9 264.0 17.7 272.0 18.7 280.0 19.9 288.0 21.3 296.0 22.9 304.0 24.8 312.0 26.9 320.0 29.3 328.0 32.1 336.0 35.2 344.0 38.7 352.0 42.6 360.0 47 gold
text 366 9.4 "pressure falls" left size=7
text 366 51.5 "velocity rises" left size=7
text 366 38.5 "specific volume rises" left size=7
:::

From the continuity equation A = mv/V, where v is the specific volume and V the velocity. So

dA/A = dv/v − dV/V

- At high pressure the velocity rises faster than the specific volume, so the area must become smaller. This is the **convergent part**.
- After the throat the specific volume rises faster than the velocity, so the area must become larger. This is the **divergent part**.

In terms of the Mach number M: dA/A = (M² − 1)dV/V. For a rising velocity the area must fall when M is below 1 and must rise when M is above 1. At the throat M = 1.

# 5.8 Velocity and Maximum Discharge

**Velocity at exit**

Steady flow energy equation for 1 kg of steam, with no heat and no shaft work:

h_{1} + V_{1}²/2 = h_{2} + V_{2}²/2

V_{2} = √[2(h_{1} − h_{2}) + V_{1}²]

If the inlet velocity is small and h is in kJ/kg,

**V_{2} = √[2000(h_{1} − h_{2})] = 44.72√(h_{1} − h_{2}) m/s**

**Mass flow and critical pressure ratio**

For expansion following pv^{n} = constant, the heat drop is

V_{2}²/2 = [n/(n − 1)] p_{1}v_{1}[1 − (p_{2}/p_{1})^{(n−1)/n}]

Mass flow m = AV_{2}/v_{2} with v_{2} = v_{1}(p_{2}/p_{1})^{−1/n}. Writing r = p_{2}/p_{1},

m = A √{[2n/(n − 1)](p_{1}/v_{1})[r^{2/n} − r^{(n+1)/n}]}

For maximum flow per unit area, differentiate the bracket with respect to r and equate to zero:

(2/n) r^{(2/n)−1} − [(n + 1)/n] r^{1/n} = 0

r^{(1/n)−1} = (n + 1)/2

**p_{2}/p_{1} = [2/(n + 1)]^{n/(n−1)}**

This is the **critical pressure ratio**. The pressure at the throat has this value at maximum discharge, and the velocity there is the velocity of sound.

| Steam at inlet | n | Critical pressure ratio |
|---|---|---|
| Dry saturated | 1.135 | 0.577 |
| Superheated | 1.3 | 0.546 |

## 5.8.1 Meaning of the critical pressure ratio

:::fig Mass flow through a nozzle against the pressure ratio
type: draw
size: 460 144
arrow 130 29 348 29 navy
arrow 130 29 130 137 navy
pline 244.3 115.2 244.8 115.2 245.4 115.2 245.9 115.2 246.4 115.2 246.9 115.2 247.5 115.2 248.0 115.1 248.5 115.1 249.0 115.1 249.5 115.1 250.1 115 250.6 115 251.1 115 251.6 114.9 252.2 114.9 252.7 114.8 253.2 114.8 253.7 114.7 254.3 114.7 254.8 114.6 255.3 114.5 255.8 114.5 256.4 114.4 256.9 114.3 257.4 114.3 257.9 114.2 258.5 114.1 259.0 114 259.5 113.9 260.0 113.8 260.5 113.7 261.1 113.6 261.6 113.5 262.1 113.4 262.6 113.3 263.2 113.2 263.7 113.1 264.2 113 264.7 112.8 265.3 112.7 265.8 112.6 266.3 112.4 266.8 112.3 267.4 112.2 267.9 112 268.4 111.9 268.9 111.7 269.5 111.6 270.0 111.4 270.5 111.2 271.0 111.1 271.5 110.9 272.1 110.7 272.6 110.5 273.1 110.3 273.6 110.2 274.2 110 274.7 109.8 275.2 109.6 275.7 109.4 276.3 109.1 276.8 108.9 277.3 108.7 277.8 108.5 278.4 108.3 278.9 108 279.4 107.8 279.9 107.6 280.5 107.3 281.0 107.1 281.5 106.8 282.0 106.6 282.5 106.3 283.1 106 283.6 105.7 284.1 105.5 284.6 105.2 285.2 104.9 285.7 104.6 286.2 104.3 286.7 104 287.3 103.7 287.8 103.4 288.3 103.1 288.8 102.7 289.4 102.4 289.9 102.1 290.4 101.7 290.9 101.4 291.4 101 292.0 100.7 292.5 100.3 293.0 99.9 293.5 99.5 294.1 99.1 294.6 98.8 295.1 98.4 295.6 97.9 296.2 97.5 296.7 97.1 297.2 96.7 297.7 96.2 298.3 95.8 298.8 95.4 299.3 94.9 299.8 94.4 300.4 94 300.9 93.5 301.4 93 301.9 92.5 302.4 92 303.0 91.4 303.5 90.9 304.0 90.4 304.5 89.8 305.1 89.3 305.6 88.7 306.1 88.1 306.6 87.5 307.2 86.9 307.7 86.3 308.2 85.7 308.7 85 309.3 84.4 309.8 83.7 310.3 83 310.8 82.3 311.4 81.6 311.9 80.9 312.4 80.1 312.9 79.4 313.4 78.6 314.0 77.8 314.5 77 315.0 76.1 315.5 75.3 316.1 74.4 316.6 73.5 317.1 72.5 317.6 71.5 318.2 70.5 318.7 69.5 319.2 68.4 319.7 67.3 320.3 66.2 320.8 65 321.3 63.7 321.8 62.4 322.4 61.1 322.9 59.6 323.4 58.1 323.9 56.5 324.4 54.8 325.0 52.9 325.5 50.9 326.0 48.6 326.5 46 327.1 42.9 327.6 38.8 328.1 29 red
pline 130.0 115.2 244.3 115.2 red
pline 130.0 29.1 132.9 37.4 135.7 43.4 138.6 48.6 141.4 53.2 144.3 57.4 147.2 61.4 150.0 65.1 152.9 68.5 155.7 71.8 158.6 74.8 161.4 77.7 164.3 80.5 167.2 83.1 170.0 85.6 172.9 87.9 175.7 90.1 178.6 92.3 181.5 94.3 184.3 96.2 187.2 98 190.0 99.7 192.9 101.3 195.7 102.8 198.6 104.2 201.5 105.5 204.3 106.8 207.2 107.9 210.0 109 212.9 110 215.7 110.9 218.6 111.7 221.5 112.4 224.3 113.1 227.2 113.6 230.0 114.1 232.9 114.5 235.7 114.8 238.6 115 241.5 115.2 244.3 115.2 hidden
pline 244.3 29 244.3 115.2 cons
dot 244.3 115.2
text 244.3 119.6 "maximum" center bold size=7.5
text 244.3 20.4 "0.577" center size=7
text 328.1 20.4 "1" center size=7
text 183.5 119.6 "choked flow" center size=7
text 195.4 71.8 "formula only" left size=7
text 313.3 89 "flow falls to zero" left size=7
text 135 132 "Mass flow" left size=7.4
text 346 7 "Pressure ratio p₂/p₁" right size=7.4
:::

If the back pressure is lowered slowly from p_{1}, the flow increases at first. When the throat pressure reaches the critical value, the steam at the throat moves with the velocity of sound. A lower back pressure cannot send a signal back through the throat, so the flow does not increase any more. The nozzle is then **choked**.

**Velocity at the throat.** Put the critical pressure ratio in the heat drop equation:

**V_{t} = √{[2n/(n + 1)] p_{1}v_{1}}** = √(n p_{t}v_{t}), which is the velocity of sound at the throat.

**Maximum mass flow**

m_{max} = A_{t} √{[2n/(n − 1)](p_{1}/v_{1})[r^{2/n} − r^{(n+1)/n}]} with r equal to the critical pressure ratio

For dry saturated steam this becomes m_{max} = 0.636A_{t}√(p_{1}/v_{1}), with p_{1} in N/m².

:::note Example 5 (Throat area for maximum discharge)
**Question.** Dry saturated steam at 10 bar (v_{1} = 0.1944 m³/kg) flows through a nozzle at the rate of 0.8 kg/s. Find the throat pressure, the throat velocity and the throat diameter for maximum discharge.

**Solution.** n = 1.135

p_{t} = 0.577 × 10 = **5.77 bar**

V_{t} = √[(2 × 1.135/2.135) × 10^{6} × 0.1944] = **455 m/s**

m/A_{t} = 0.636√(10^{6}/0.1944) = 1442 kg/s per m²

A_{t} = 0.8/1442 = 5.55 × 10^{−4} m²; diameter = √(4 × 5.55 × 10^{−4}/π) = **26.6 mm**
:::

### Example 6: Problem on a Steam Nozzle

**Question.** Dry saturated steam at 10 bar enters a convergent-divergent nozzle and leaves at 1.5 bar. The mass flow is 0.5 kg/s. Friction reduces the total isentropic heat drop by 10%, and all the loss is in the divergent part. Find the throat and exit velocities and diameters.

**Solution.**

**Throat pressure**

For dry saturated steam p_{t} = 0.577 × 10 = **5.77 bar**

**Data from the steam tables (interpolated at 5.77 bar)**

| Pressure | h_{f} | h_{fg} | s_{f} | s_{fg} | v_{g} |
|---|---|---|---|---|---|
| 5.77 bar | 663.7 | 2090.8 | 1.9153 | 4.8562 | 0.3280 |
| 1.5 bar | 467.1 | 2226.0 | 1.4337 | 5.7894 | 1.1594 |

At 10 bar: h_{1} = h_{g} = 2777.1 kJ/kg, s_{1} = 6.5850 kJ/kg K

**At the throat (isentropic from 1)**

x_{t} = (6.5850 − 1.9153)/4.8562 = 0.9616

h_{t} = 663.7 + 0.9616 × 2090.8 = 2674.2 kJ/kg

V_{t} = 44.72√(2777.1 − 2674.2) = **453.7 m/s**

v_{t} = x_{t}v_{g} = 0.9616 × 0.3280 = 0.3154 m³/kg

A_{t} = m v_{t}/V_{t} = 0.5 × 0.3154/453.7 = 3.476 × 10^{−4} m² = 347.6 mm²

**Throat diameter** = √(4 × 347.6/π) = **21.0 mm**

**At the exit**

Isentropic state: x = (6.5850 − 1.4337)/5.7894 = 0.8898; h = 467.1 + 0.8898 × 2226.0 = 2447.8 kJ/kg

Isentropic heat drop = 2777.1 − 2447.8 = 329.3 kJ/kg

Actual heat drop = 0.90 × 329.3 = 296.4 kJ/kg

V_{2} = 44.72√296.4 = **769.9 m/s**

Actual h_{2} = 2777.1 − 296.4 = 2480.7 kJ/kg

x_{2} = (2480.7 − 467.1)/2226.0 = 0.9046; v_{2} = 0.9046 × 1.1594 = 1.0488 m³/kg

A_{2} = 0.5 × 1.0488/769.9 = 6.811 × 10^{−4} m² = 681.1 mm²

**Exit diameter** = √(4 × 681.1/π) = **29.4 mm**

# 5.9 Effect of Friction

**Effect of friction**

Friction acts between the steam and the nozzle walls, and inside the steam because of turbulence and shocks. Most of it occurs in the **divergent part**, where the velocity is high and the length is large.

- The heat drop and the exit velocity are reduced.
- The kinetic energy lost reheats the steam, so the final **dryness fraction** and specific volume increase and the mass flow falls a little.

**Nozzle efficiency** = actual heat drop/isentropic heat drop = (h_{1} − h_{2})/(h_{1} − h_{2s})

**Velocity coefficient** = actual velocity/isentropic velocity = √(nozzle efficiency)

**Exit velocity with friction:** V_{2} = 44.72√[η_{n}(h_{1} − h_{2s})] m/s, where η_{n} is the nozzle efficiency.

**Factors that change the nozzle efficiency:** material and smoothness of the nozzle, size and shape, angle of divergence (kept between 10° and 20°), nature and state of the steam, and its velocity.

# 5.10 Supersaturated Flow

**Supersaturated (metastable) flow**

When superheated steam expands in a nozzle, it should begin to condense as soon as it reaches the saturation line. But the steam moves so fast that there is no time for drops to form (about 0.001 s). So it stays dry below its saturation temperature. This steam is **supersaturated** or undercooled.

:::fig Supersaturated expansion on the h-s diagram
type: draw
size: 460 138
arrow 130 17 338 17 navy
arrow 130 17 130 131 navy
pline 140.0 93.3 180.0 95.2 210.0 93.3 250.0 87 290.0 79.2 325.0 72.8 navy
pline 140.0 65.1 180.0 69.3 210.0 69.3 250.0 65.1 290.0 59.4 325.0 54.5 dash
pline 245.0 110.3 245.0 24.1 hidden
pline 245.0 110.3 245.0 65.3 red
pline 245.0 65.3 265.0 58.7 265.0 41 red
dot 245.0 110.3
text 250 110.7 "1" left bold size=7.5
dot 245.0 87.9
text 240 90.3 "2" right bold size=7.5
dot 245.0 65.8
text 240 59.2 "3" right bold size=7.5
dot 265.0 58.7
text 270 58.1 "4" left bold size=7.5
dot 265.0 41
text 270 38.4 "5" left bold size=7.5
text 308 83.6 "saturation line" center size=7
text 315 45.6 "Wilson line" center size=7
text 336 7 "Entropy s" right size=7.4
text 135 126 "Enthalpy h" left size=7.4
:::

- 1–2: normal expansion to the saturation line
- 2–3: supersaturated expansion; the steam stays dry although it is in the wet region
- 3–4: at the **Wilson line** (dryness about 0.96) condensation starts suddenly. The pressure stays nearly the same, latent heat is released and the entropy rises.
- 4–5: normal expansion of wet steam

**Degree of undercooling** = saturation temperature at the actual pressure − actual temperature of the steam

**Degree of supersaturation** = actual pressure/saturation pressure at the actual temperature

**Effects of supersaturation**

1. The temperature of the steam is lower, so its **density is higher** and the **mass flow increases** (by 2 to 5%). The measured discharge is more than the calculated one.
2. The heat drop is slightly reduced, so the exit velocity falls a little.
3. Condensation is delayed, and the entropy rises when the steam returns to equilibrium.

:::note Example 7 (Supersaturated flow)
**Question.** Steam at 10 bar and 200°C (v_{1} = 0.2060 m³/kg, h_{1} = 2828.3 kJ/kg, s_{1} = 6.6956 kJ/kg K) expands in a nozzle to 4 bar. The flow is supersaturated and follows pv^{1.3} = constant. Find the exit temperature, the degree of undercooling, the degree of supersaturation, the exit velocity and the flow per unit area. Compare with flow in equilibrium. The saturation temperature at 4 bar is 143.6°C and the saturation pressure at 109.8°C is 1.425 bar.

**Solution.**

T_{2} = 473.15 × 0.4^{0.2308} = 383.0 K = **109.8°C**

Degree of undercooling = 143.6 − 109.8 = **33.8°C**

Degree of supersaturation = 4/1.425 = **2.81**

v_{2} = 0.2060 × 2.5^{0.7692} = 0.4169 m³/kg

Heat drop = (1.3/0.3)(1000 × 0.20602 − 400 × 0.41689) = 170.2 kJ/kg

V_{2} = √(2000 × 170.2) = **583 m/s**

Flow per unit area = 583/0.4169 = **1399 kg/s per m²**

**Equilibrium flow:** x_{2} = (6.6956 − 1.7765)/5.1191 = 0.961; h_{2} = 604.66 + 0.9609 × 2133.4 = 2654.7 kJ/kg

Heat drop = 173.6 kJ/kg; V_{2} = 589 m/s; v_{2} = 0.961 × 0.4624 = 0.4444 m³/kg

Flow per unit area = 589.2/0.4444 = **1326 kg/s per m²**

So supersaturation increases the flow by about **5%**, and the velocity is a little smaller.
:::

:::note Common mistakes in this module
- Using T in °C in the formula T_{2} = T_{1}(p_{2}/p_{1})^{(n−1)/n}.
- Using the exponent 1/n in the work formula, or (n − 1)/n in the volumetric efficiency. The work uses (n − 1)/n and the volumetric efficiency uses 1/n.
- Saying that clearance increases the work per kg of air. It reduces the volume of air drawn in, but the work per kg stays the same.
- Dividing by the mechanical efficiency to get the indicated power. Shaft power = indicated power/mechanical efficiency.
- Taking the intermediate pressure as the average of p_{1} and p_{3}. It is √(p_{1}p_{3}).
- Using 44.72√(heat drop) with the heat drop in J/kg. It must be in kJ/kg.
- Using 0.577 for superheated steam. Use 0.546 for superheated and 0.577 for dry saturated steam.
:::

# 5.11 Practice (with answers)

:::panel
1. Find the volumetric efficiency for a pressure ratio of 6, clearance ratio 0.04 and n = 1.3. (**88.1%**)
2. A compressor takes in 4 m³/min of air at 1 bar and delivers it at 6 bar with n = 1.3. Find the indicated power and the isothermal efficiency. (**14.8 kW; 80.7%**)
3. Find the best intermediate pressure for two-stage compression from 1 bar to 9 bar. (**3 bar**)
4. Find the intermediate pressures for three-stage compression from 1 bar to 27 bar. (**3 bar and 9 bar**)
5. The heat drop in a nozzle is 250 kJ/kg. Find the exit velocity without friction, and with a nozzle efficiency of 88%. (**707 m/s; 663 m/s**)
6. Superheated steam enters a nozzle at 12 bar. Find the throat pressure for maximum discharge. (**6.55 bar**)
:::

# Quick Revision

:::panel
- **Work (polytropic)** W = [n/(n − 1)] p_{1}V_{1}[(p_{2}/p_{1})^{(n−1)/n} − 1]; **isothermal** W = p_{1}V_{1} ln(p_{2}/p_{1}).
- **Steady flow:** w = ∫v dp; adiabatic w = c_{p}(T_{2} − T_{1}).
- **Isothermal compression** needs the least work.
- **Volumetric efficiency** η_{v} = 1 + k − k(p_{2}/p_{1})^{1/n}
- **Two-stage, minimum work:** p_{2} = √(p_{1}p_{3}), equal work in each stage, T_{3} = T_{1}.
- **Advantages of multi-staging:** less work, lower temperature, better volumetric efficiency, less leakage.
- **Nozzle velocity** V = 44.72√(h_{1} − h_{2}) m/s, with h in kJ/kg.
- **Critical pressure ratio** = [2/(n + 1)]^{n/(n−1)}: 0.577 dry saturated, 0.546 superheated.
- **Friction:** less velocity, drier steam, smaller flow. **Supersaturation:** larger flow, slightly smaller velocity.
:::

# 5.12 Important Exam Questions

:::panel
1. Explain the working of a single-stage reciprocating compressor with a neat sketch.
2. Derive the expression for the work done by a single-stage compressor without clearance.
3. Derive the work input from the steady flow energy equation, and show that isothermal compression needs the least work.
4. What is clearance? Derive the expression for the volumetric efficiency.
5. Define isothermal, adiabatic, mechanical and volumetric efficiencies of a compressor.
6. Derive the condition for minimum work in a two-stage compressor with perfect intercooling. List the advantages of multi-stage compression.
7. Solve a numerical problem on a single-stage or a two-stage compressor.
8. Derive the expression for the exit velocity of steam from a nozzle.
9. Derive the critical pressure ratio for maximum discharge through a nozzle.
10. Explain the effect of friction on the flow through a nozzle.
11. Explain supersaturated flow with an h-s diagram, and list its effects.
12. Solve a numerical problem on a steam nozzle: throat and exit velocities and areas.
:::
