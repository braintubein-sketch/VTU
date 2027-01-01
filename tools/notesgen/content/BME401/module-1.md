---
code: BME401
subject: Applied Thermodynamics
scheme: VTU 2022 Scheme
module: 1
title: Air Standard Cycles and I.C. Engines
syllabus: Air standard cycles: Carnot, Otto, Diesel and dual cycles, p-v and T-s diagrams, description, efficiencies and mean effective pressures. Comparison of Otto and Diesel cycles. I.C. engines: classification, combustion of SI and CI engines, detonation and factors affecting detonation, performance analysis, heat balance, Morse test. (Texts: P. K. Nag, Engineering Thermodynamics; Yunus A. Cengel and Michael A. Boles, Thermodynamics)
---

# 1.1 Air Standard Cycles: Basic Ideas

Real engines burn a mixture of fuel and air, so the working fluid changes during the cycle. This is difficult to calculate. In an **air standard cycle** the working fluid is only air, and burning is replaced by heat supplied from outside. The result is a little higher than the real value, but it shows clearly how each quantity changes the efficiency.

## 1.1.1 Assumptions of air standard analysis

- The working fluid is a fixed mass of air, and it behaves as an ideal gas (pv = RT).
- The specific heats c_{p} and c_{v} are constant.
- All processes are reversible. Compression and expansion are isentropic.
- Heat is supplied from an outside source. There is no chemical reaction.
- Heat is rejected to an outside sink, and the air comes back to its first state. There is no suction or exhaust work.

For air: **c_{p} = 1.005 kJ/kg K, c_{v} = 0.718 kJ/kg K, R = 0.287 kJ/kg K, γ = 1.4**.

## 1.1.2 Terms used in every cycle

| Term | Meaning | Formula |
|---|---|---|
| Swept volume V_{s} | Volume through which the piston moves | V_{s} = (π/4)D²L = V_{1} − V_{2} |
| Clearance volume V_{c} | Volume left when the piston is at TDC | V_{c} = V_{2} |
| Compression ratio r | Total volume divided by clearance volume | r = (V_{s} + V_{c})/V_{c} = V_{1}/V_{2} |
| Air standard efficiency η | Part of the heat changed into work | η = W/q_{s} = 1 − q_{r}/q_{s} |
| Mean effective pressure p_{m} | Constant pressure that gives the same work in one stroke | p_{m} = W/V_{s} |

**Relations for an isentropic process**

T_{2}/T_{1} = (V_{1}/V_{2})^{γ−1} = (p_{2}/p_{1})^{(γ−1)/γ}, and pV^{γ} = constant

**Use of the two values.** The efficiency shows how well the heat is used. The mean effective pressure shows how much work an engine of a given size can give. A good cycle needs both values to be high.

# 1.2 Carnot Cycle

The Carnot cycle has the highest efficiency possible between two temperatures. It is used as the standard for all other cycles.

:::fig Carnot cycle on p-V and T-s diagrams
type: draw
size: 460 136
arrow 52 17 220 17 navy
arrow 52 17 52 129 navy
pline 91.0 113.3 92.3 110.2 93.6 107.3 94.9 104.5 96.2 102 97.5 99.5 98.8 97.2 100.1 95.1 101.4 93 102.7 91.1 104.0 89.2 105.3 87.5 106.6 85.8 107.9 84.2 109.2 82.7 110.5 81.2 111.8 79.8 113.1 78.5 114.4 77.2 115.7 76 117.0 74.8 118.3 73.6 119.6 72.6 120.9 71.5 122.2 70.5 123.5 69.5 124.8 68.6 126.1 67.7 127.4 66.8 128.7 66 130.0 65.1 red
pline 130.0 65.1 132.4 63.2 134.7 61.4 137.1 59.7 139.4 58.1 141.8 56.6 144.1 55.2 146.4 53.9 148.8 52.6 151.1 51.5 153.5 50.3 155.8 49.3 158.1 48.3 160.5 47.4 162.8 46.5 165.2 45.6 167.5 44.8 169.9 44 172.2 43.3 174.5 42.6 176.9 41.9 179.2 41.3 181.6 40.7 183.9 40.1 186.2 39.5 188.6 39 190.9 38.5 193.3 38 195.6 37.5 198.0 37 200.3 36.6 blue
pline 126.1 56.2 128.6 54.9 131.1 53.8 133.6 52.6 136.0 51.6 138.5 50.6 141.0 49.7 143.4 48.8 145.9 48 148.4 47.2 150.9 46.4 153.3 45.7 155.8 45 158.3 44.4 160.7 43.7 163.2 43.1 165.7 42.6 168.2 42 170.6 41.5 173.1 41 175.6 40.5 178.0 40.1 180.5 39.6 183.0 39.2 185.5 38.8 187.9 38.4 190.4 38 192.9 37.6 195.3 37.3 197.8 36.9 200.3 36.6 red
pline 91.0 113.3 92.2 109.4 93.4 105.8 94.5 102.4 95.7 99.2 96.9 96.2 98.0 93.4 99.2 90.7 100.4 88.3 101.6 85.9 102.7 83.7 103.9 81.6 105.1 79.6 106.2 77.7 107.4 75.9 108.6 74.2 109.8 72.6 110.9 71.1 112.1 69.6 113.3 68.2 114.4 66.9 115.6 65.6 116.8 64.4 118.0 63.2 119.1 62.1 120.3 61 121.5 60 122.6 59 123.8 58 125.0 57.1 126.1 56.2 blue
dot 91.0 113.3
text 96 113.7 "1" left bold size=7.5
dot 130.0 65.1
text 135 65.5 "2" left bold size=7.5
dot 200.3 36.6
text 203.3 40 "3" left bold size=7.5
dot 126.1 56.2
text 121.1 50.6 "4" right bold size=7.5
text 114.6 83.8 "T₁ constant" left size=7
text 165.2 32.1 "T₂ constant" center size=7
text 218 7 "Volume V" right size=7.4
text 57 124 "Pressure p" left size=7.4
poly 315.0 53.4 389.2 53.4 389.2 100.2 315.0 100.2 thin fill=pink
arrow 280 17 428 17 navy
arrow 280 17 280 129 navy
pline 315.0 100.2 389.2 100.2 red
pline 389.2 100.2 389.2 53.4 blue
pline 389.2 53.4 315.0 53.4 red
pline 315.0 53.4 315.0 100.2 blue
dot 315.0 100.2
text 311 101.6 "1" right bold size=7.5
dot 389.2 100.2
text 393.2 101.6 "2" left bold size=7.5
dot 389.2 53.4
text 394.2 48.8 "3" left bold size=7.5
dot 315.0 53.4
text 310 48.8 "4" right bold size=7.5
text 352.1 74.2 "work" center size=7
text 352.1 105.6 "heat supplied at T₁" center size=7
text 352.1 42.8 "heat rejected at T₂" center size=7
text 426 7 "Entropy s" right size=7.4
text 285 124 "Temperature T" left size=7.4
:::

## 1.2.1 Processes

- 1–2: isothermal expansion at T_{1}; heat q_{s} is supplied
- 2–3: isentropic expansion; the temperature falls from T_{1} to T_{2}
- 3–4: isothermal compression at T_{2}; heat q_{r} is rejected
- 4–1: isentropic compression; the temperature rises back to T_{1}

## 1.2.2 Efficiency

Heat supplied in the isothermal process 1–2: q_{s} = RT_{1} ln(V_{2}/V_{1})

Heat rejected in the isothermal process 3–4: q_{r} = RT_{2} ln(V_{3}/V_{4})

For the two isentropic processes:

T_{1}/T_{2} = (V_{3}/V_{2})^{γ−1} and T_{1}/T_{2} = (V_{4}/V_{1})^{γ−1}

So V_{3}/V_{2} = V_{4}/V_{1}, which gives V_{2}/V_{1} = V_{3}/V_{4}. The two logarithms are equal, and

η = 1 − q_{r}/q_{s}

**η = 1 − T_{2}/T_{1} = (T_{1} − T_{2})/T_{1}**

The T-s diagram gives the same result at once: the heat supplied is the area T_{1}(s_{2} − s_{1}) and the heat rejected is T_{2}(s_{2} − s_{1}).

**Conclusions**

- The efficiency depends only on the two temperatures. It does not depend on the working fluid.
- It rises when T_{1} rises or T_{2} falls. Lowering T_{2} by some degrees helps more than raising T_{1} by the same amount.

## 1.2.3 Why the Carnot cycle is not used in engines

- The isothermal processes must be very slow so that heat can pass, but the isentropic processes must be very fast. One piston cannot do both.
- The p-V diagram is very thin. The work per cycle and the mean effective pressure are very small, so the engine would be very large and friction would use most of the work.
- The stroke needed is very long.

:::note Example 1 (Carnot cycle with air)
**Question.** A Carnot engine uses air between 800 K and 300 K. The highest pressure is 40 bar. The volume doubles during the isothermal expansion. Find the heat supplied, the work, the efficiency and the mean effective pressure for 1 kg of air.

**Solution.**

Heat supplied = RT_{1} ln(V_{2}/V_{1}) = 0.287 × 800 × ln 2 = **159.1 kJ/kg**

Efficiency = 1 − 300/800 = **62.5%**

Work = 0.625 × 159.1 = **99.5 kJ/kg**

v_{1} = RT_{1}/p_{1} = 0.287 × 800/4000 = 0.0574 m³/kg, and v_{2} = 2 × 0.0574 = 0.1148 m³/kg

v_{3}/v_{2} = (T_{1}/T_{2})^{1/(γ−1)} = (800/300)^{2.5} = 11.61, so v_{3} = 1.333 m³/kg

p_{m} = work/(v_{3} − v_{1}) = 99.5/(1.333 − 0.0574) = 78 kN/m² = **0.78 bar**

The efficiency is high, but the mean effective pressure is less than 1 bar. An Otto engine gives 10 bar or more. This is why the Carnot cycle is not used in practice.
:::

# 1.3 Otto Cycle (Constant Volume Cycle)

In a petrol or gas engine the mixture burns very quickly when the piston is near TDC, so the heat is taken as supplied at constant volume.

The Otto cycle is the air standard cycle of petrol (SI) engines. Heat is added and rejected at **constant volume**.

:::fig Otto cycle on p-V and T-s diagrams
type: draw
size: 460 136
arrow 52 17 220 17 navy
arrow 52 17 52 129 navy
pline 77.4 66.4 81.6 58 85.9 52.1 90.1 47.7 94.3 44.4 98.6 41.8 102.8 39.6 107.0 37.9 111.3 36.5 115.5 35.3 119.7 34.2 124.0 33.4 128.2 32.6 132.4 31.9 136.7 31.3 140.9 30.8 145.1 30.3 149.4 29.9 153.6 29.5 157.8 29.2 162.1 28.9 166.3 28.6 170.5 28.3 174.8 28.1 179.0 27.9 183.2 27.7 187.4 27.5 191.7 27.3 195.9 27.1 200.1 27 204.4 26.8 red
pline 77.4 113.8 81.6 96.2 85.9 83.8 90.1 74.6 94.3 67.6 98.6 62 102.8 57.6 107.0 54 111.3 50.9 115.5 48.4 119.7 46.2 124.0 44.4 128.2 42.8 132.4 41.3 136.7 40.1 140.9 39 145.1 38 149.4 37.1 153.6 36.3 157.8 35.6 162.1 34.9 166.3 34.3 170.5 33.8 174.8 33.3 179.0 32.8 183.2 32.4 187.4 32 191.7 31.6 195.9 31.3 200.1 31 204.4 30.7 red
pline 204.4 26.8 204.4 30.7 blue
pline 77.4 66.4 77.4 113.8 blue
dot 204.4 26.8
text 208.4 19.2 "1" left bold size=7.5
dot 77.4 66.4
text 73.4 63.8 "2" right bold size=7.5
dot 77.4 113.8
text 73.4 115.2 "3" right bold size=7.5
dot 204.4 30.7
text 209.4 31.1 "4" left bold size=7.5
text 218 7 "Volume V" right size=7.4
text 57 124 "Pressure p" left size=7.4
arrow 280 17 428 17 navy
arrow 280 17 280 129 navy
pline 312.4 39.4 312.4 62.9 red
pline 408.5 113.3 408.5 64 red
pline 312.4 39.4 315.6 40 318.8 40.5 322.0 41.1 325.2 41.7 328.4 42.3 331.6 43 334.8 43.6 338.0 44.3 341.2 45 344.4 45.7 347.6 46.4 350.8 47.1 354.0 47.9 357.2 48.7 360.4 49.5 363.6 50.3 366.8 51.1 370.0 52 373.2 52.8 376.4 53.7 379.6 54.6 382.8 55.6 386.0 56.6 389.3 57.5 392.5 58.6 395.7 59.6 398.9 60.7 402.1 61.8 405.3 62.9 408.5 64 blue
pline 312.4 62.9 315.6 64 318.8 65.2 322.0 66.4 325.2 67.6 328.4 68.9 331.6 70.2 334.8 71.5 338.0 72.9 341.2 74.3 344.4 75.7 347.6 77.2 350.8 78.7 354.0 80.2 357.2 81.8 360.4 83.5 363.6 85.1 366.8 86.8 370.0 88.6 373.2 90.4 376.4 92.2 379.6 94.1 382.8 96 386.0 98 389.3 100 392.5 102.1 395.7 104.2 398.9 106.4 402.1 108.6 405.3 110.9 408.5 113.3 blue
dot 312.4 39.4
text 307.4 36.8 "1" right bold size=7.5
dot 312.4 62.9
text 307.4 62.3 "2" right bold size=7.5
dot 408.5 113.3
text 405.5 116.7 "3" right bold size=7.5
dot 408.5 64
text 413.5 60.4 "4" left bold size=7.5
text 426 7 "Entropy s" right size=7.4
text 285 124 "Temperature T" left size=7.4
:::

**Processes**

- 1–2: isentropic compression
- 2–3: heat addition at constant volume
- 3–4: isentropic expansion
- 4–1: heat rejection at constant volume

**Air standard efficiency**

Heat supplied q_{s} = c_{v}(T_{3} − T_{2}); heat rejected q_{r} = c_{v}(T_{4} − T_{1})

η = 1 − q_{r}/q_{s} = 1 − (T_{4} − T_{1})/(T_{3} − T_{2})

Compression ratio r = V_{1}/V_{2} = V_{4}/V_{3}. For the isentropic processes

T_{2} = T_{1} r^{γ−1} and T_{3} = T_{4} r^{γ−1}

so T_{3} − T_{2} = (T_{4} − T_{1}) r^{γ−1}, and

**η = 1 − 1/r^{γ−1}**

The efficiency depends only on the compression ratio and γ. For r = 8 and γ = 1.4, η = 1 − 1/8^{0.4} = 56.5%.

**Mean effective pressure**

p_{m} = work done per cycle/swept volume = W/(V_{1} − V_{2})

Let r_{p} = p_{3}/p_{2} = p_{4}/p_{1} be the pressure ratio. Then

W = (p_{3}V_{3} − p_{4}V_{4})/(γ − 1) − (p_{2}V_{2} − p_{1}V_{1})/(γ − 1)

With p_{2}V_{2} = p_{1}V_{1} r^{γ−1}, p_{4} = r_{p} p_{1} and p_{3}V_{3} = r_{p} p_{1}V_{1} r^{γ−1}:

W = p_{1}V_{1}(r_{p} − 1)(r^{γ−1} − 1)/(γ − 1)

Swept volume = V_{1}(1 − 1/r) = V_{1}(r − 1)/r, so

**p_{m} = p_{1} r (r^{γ−1} − 1)(r_{p} − 1)/[(γ − 1)(r − 1)]**

**Conclusions**

- The efficiency depends only on the compression ratio r (for a given γ). It does not depend on the heat supplied.
- The mean effective pressure increases when the heat supplied increases.
- In practice r is limited to about 7 to 11 in petrol engines because of detonation.

:::note Example 2 (Otto cycle)
**Question.** An Otto cycle has a compression ratio of 8. At the start of compression the air is at 1 bar and 300 K. The heat supplied is 1500 kJ/kg. Find the temperature and pressure at each point, the work, the efficiency and the mean effective pressure.

**Solution.**

T_{2} = T_{1}r^{γ−1} = 300 × 8^{0.4} = **689.2 K**; p_{2} = 1 × 8^{1.4} = **18.38 bar**

q_{s} = c_{v}(T_{3} − T_{2}), so T_{3} = 689.2 + 1500/0.718 = **2778 K**

p_{3} = p_{2}T_{3}/T_{2} = 18.38 × 2778/689.2 = **74.1 bar**

T_{4} = T_{3}/r^{γ−1} = 2778/8^{0.4} = **1209 K**; p_{4} = p_{1}T_{4}/T_{1} = **4.03 bar**

q_{r} = c_{v}(T_{4} − T_{1}) = 0.718(1209.3 − 300) = 652.9 kJ/kg

Work = 1500 − 652.9 = **847.1 kJ/kg**

η = 847.1/1500 = **56.5%**. Check: 1 − 1/8^{0.4} = 56.5%

v_{1} = RT_{1}/p_{1} = 0.287 × 300/100 = 0.861 m³/kg; swept volume = 0.861 × 7/8 = 0.7534 m³/kg

p_{m} = 847.1/0.7534 = 1124 kN/m² = **11.24 bar**
:::

# 1.4 Diesel Cycle (Constant Pressure Cycle)

In a slow-speed diesel engine only air is compressed. Fuel is injected slowly at the end of the compression and burns while the piston moves out, so the heat is taken as supplied at constant pressure.

The Diesel cycle is the air standard cycle of slow-speed compression ignition engines. Heat is added at **constant pressure** and rejected at **constant volume**.

:::fig Diesel cycle on p-V and T-s diagrams
type: draw
size: 460 136
arrow 52 17 220 17 navy
arrow 52 17 52 129 navy
pline 71.0 113.8 75.5 90.8 79.9 76.2 84.4 66.4 88.8 59.3 93.3 54 97.7 49.9 102.2 46.6 106.6 44 111.0 41.9 115.5 40.1 119.9 38.6 124.4 37.3 128.8 36.2 133.3 35.2 137.7 34.3 142.2 33.6 146.6 32.9 151.0 32.3 155.5 31.8 159.9 31.3 164.4 30.9 168.8 30.5 173.3 30.1 177.7 29.8 182.2 29.5 186.6 29.2 191.0 28.9 195.5 28.7 199.9 28.5 204.4 28.3 red
pline 93.9 113.8 97.6 103.7 101.3 95.4 105.0 88.5 108.6 82.6 112.3 77.6 116.0 73.3 119.7 69.6 123.4 66.2 127.0 63.3 130.7 60.7 134.4 58.4 138.1 56.3 141.8 54.5 145.5 52.7 149.1 51.2 152.8 49.8 156.5 48.5 160.2 47.3 163.9 46.2 167.6 45.2 171.2 44.2 174.9 43.4 178.6 42.6 182.3 41.8 186.0 41.1 189.7 40.4 193.3 39.8 197.0 39.2 200.7 38.7 204.4 38.2 red
pline 204.4 28.3 204.4 38.2 blue
pline 71.0 113.8 93.9 113.8 blue
dot 204.4 28.3
text 208.4 20.7 "1" left bold size=7.5
dot 71.0 113.8
text 67 111.2 "2" right bold size=7.5
dot 93.9 113.8
text 97.9 116.2 "3" left bold size=7.5
dot 204.4 38.2
text 209.4 38.6 "4" left bold size=7.5
text 218 7 "Volume V" right size=7.4
text 57 124 "Pressure p" left size=7.4
arrow 280 17 428 17 navy
arrow 280 17 280 129 navy
pline 303.5 36.1 303.5 60.8 red
pline 407.5 113.3 407.5 74.5 red
pline 303.5 36.1 307.0 36.8 310.5 37.5 313.9 38.3 317.4 39.1 320.9 39.9 324.3 40.8 327.8 41.6 331.3 42.6 334.7 43.5 338.2 44.5 341.7 45.6 345.1 46.6 348.6 47.7 352.1 48.9 355.5 50.1 359.0 51.3 362.5 52.6 365.9 53.9 369.4 55.3 372.9 56.8 376.3 58.3 379.8 59.8 383.3 61.4 386.7 63.1 390.2 64.8 393.7 66.6 397.1 68.5 400.6 70.4 404.1 72.4 407.5 74.5 blue
pline 303.5 60.8 307.0 61.9 310.5 63.1 313.9 64.4 317.4 65.6 320.9 66.9 324.3 68.2 327.8 69.6 331.3 71 334.7 72.5 338.2 73.9 341.7 75.4 345.1 77 348.6 78.6 352.1 80.2 355.5 81.9 359.0 83.7 362.5 85.4 365.9 87.2 369.4 89.1 372.9 91 376.3 93 379.8 95 383.3 97.1 386.7 99.2 390.2 101.4 393.7 103.7 397.1 106 400.6 108.4 404.1 110.8 407.5 113.3 blue
dot 303.5 36.1
text 298.5 33.5 "1" right bold size=7.5
dot 303.5 60.8
text 298.5 60.2 "2" right bold size=7.5
dot 407.5 113.3
text 412.5 113.7 "3" left bold size=7.5
dot 407.5 74.5
text 412.5 70.9 "4" left bold size=7.5
text 426 7 "Entropy s" right size=7.4
text 285 124 "Temperature T" left size=7.4
:::

**Processes**

- 1–2: isentropic compression
- 2–3: heat addition at constant pressure
- 3–4: isentropic expansion
- 4–1: heat rejection at constant volume

**Definitions:** compression ratio r = V_{1}/V_{2}; cut-off ratio ρ = V_{3}/V_{2}; expansion ratio V_{4}/V_{3} = r/ρ.

**Efficiency**

q_{s} = c_{p}(T_{3} − T_{2}); q_{r} = c_{v}(T_{4} − T_{1})

η = 1 − (T_{4} − T_{1})/[γ(T_{3} − T_{2})]

Write every temperature in terms of T_{1}:

- Process 1–2: T_{2} = T_{1} r^{γ−1}
- Process 2–3 (constant pressure): T_{3} = ρT_{2} = T_{1} ρ r^{γ−1}
- Process 3–4: T_{4} = T_{3}(ρ/r)^{γ−1} = T_{1} ρ r^{γ−1} · ρ^{γ−1}/r^{γ−1} = T_{1} ρ^{γ}

Substituting,

η = 1 − T_{1}(ρ^{γ} − 1)/[γ T_{1} r^{γ−1}(ρ − 1)]

**η = 1 − (1/r^{γ−1}) · (ρ^{γ} − 1)/[γ(ρ − 1)]**

**Conclusions**

- The factor (ρ^{γ} − 1)/[γ(ρ − 1)] is always greater than 1, so for the **same compression ratio** the Diesel cycle is less efficient than the Otto cycle.
- The efficiency falls as the cut-off ratio (the load) increases.
- Diesel engines use much higher compression ratios (14 to 22), so in practice their efficiency is higher than that of petrol engines.

### Example 3: Problem on the Diesel Cycle

**Question.** An engine works on the ideal Diesel cycle with compression ratio 16 and cut-off ratio 2. At the beginning of compression the air is at 1 bar and 27°C. Find the pressure and temperature at the salient points, the heat supplied, the net work, the efficiency and the mean effective pressure.

**Solution.**

**Data:** r = 16, ρ = 2, p_{1} = 1 bar, T_{1} = 300 K. For air c_{p} = 1.005 kJ/kg K, c_{v} = 0.718 kJ/kg K, R = 0.287 kJ/kg K, γ = 1.4.

**Point 2 (isentropic compression)**

T_{2} = T_{1} r^{γ−1} = 300 × 16^{0.4} = **909.4 K**

p_{2} = p_{1} r^{γ} = 1 × 16^{1.4} = **48.50 bar**

**Point 3 (constant pressure heating)**

p_{3} = p_{2} = 48.50 bar; T_{3} = ρT_{2} = 2 × 909.4 = **1818.9 K**

**Point 4 (isentropic expansion)**

T_{4} = T_{1}ρ^{γ} = 300 × 2^{1.4} = **791.7 K**

p_{4} = p_{1}T_{4}/T_{1} = 791.7/300 = **2.64 bar**

**Heat and work per kg of air**

Heat supplied q_{s} = c_{p}(T_{3} − T_{2}) = 1.005(1818.9 − 909.4) = **914.0 kJ/kg**

Heat rejected q_{r} = c_{v}(T_{4} − T_{1}) = 0.718(791.7 − 300) = 353.0 kJ/kg

Net work w = 914.0 − 353.0 = **560.9 kJ/kg**

**Efficiency**

η = w/q_{s} = 560.9/914.0 = **61.4%**

Check: η = 1 − (1/16^{0.4})(2^{1.4} − 1)/[1.4(2 − 1)] = 1 − 0.3299 × 1.1707 = 61.4%.

**Mean effective pressure**

v_{1} = RT_{1}/p_{1} = 0.287 × 300/100 = 0.861 m³/kg

Swept volume = v_{1}(1 − 1/r) = 0.861 × 15/16 = 0.8072 m³/kg

p_{m} = 560.9/0.8072 = 694.9 kN/m² = **6.95 bar**

# 1.5 Dual Cycle (Limited Pressure Cycle)

The dual cycle joins the Otto and the Diesel cycles. It is also called the **mixed** or **Sabathe** cycle.

In high-speed diesel engines part of the fuel burns at nearly constant volume and the rest at nearly constant pressure. The dual cycle represents this.

:::fig Dual cycle on p-V and T-s diagrams
type: draw
size: 460 136
arrow 52 17 220 17 navy
arrow 52 17 52 129 navy
pline 73.8 83.6 78.1 70 82.5 61 86.8 54.6 91.2 49.8 95.5 46.2 99.9 43.3 104.2 41 108.6 39.2 113.0 37.6 117.3 36.3 121.7 35.2 126.0 34.2 130.4 33.4 134.7 32.6 139.1 32 143.4 31.4 147.8 30.9 152.1 30.4 156.5 30 160.8 29.7 165.2 29.3 169.6 29 173.9 28.7 178.3 28.5 182.6 28.2 187.0 28 191.3 27.8 195.7 27.6 200.0 27.4 204.4 27.3 red
pline 89.0 113.8 92.9 102.1 96.7 92.8 100.5 85.2 104.4 78.9 108.2 73.7 112.1 69.2 115.9 65.4 119.8 62.1 123.6 59.2 127.5 56.7 131.3 54.4 135.2 52.4 139.0 50.7 142.8 49.1 146.7 47.6 150.5 46.3 154.4 45.1 158.2 44 162.1 43 165.9 42.1 169.8 41.2 173.6 40.4 177.5 39.7 181.3 39 185.2 38.4 189.0 37.8 192.8 37.3 196.7 36.7 200.5 36.3 204.4 35.8 red
pline 204.4 27.3 204.4 35.8 blue
pline 73.8 83.6 73.8 113.8 blue
pline 73.8 113.8 89.0 113.8 blue
dot 204.4 27.3
text 208.4 19.7 "1" left bold size=7.5
dot 73.8 83.6
text 69.8 81 "2" right bold size=7.5
dot 73.8 113.8
text 69.8 115.2 "3" right bold size=7.5
dot 89.0 113.8
text 93 116.2 "4" left bold size=7.5
dot 204.4 35.8
text 209.4 36.2 "5" left bold size=7.5
text 218 7 "Volume V" right size=7.4
text 57 124 "Pressure p" left size=7.4
arrow 280 17 428 17 navy
arrow 280 17 280 129 navy
pline 302.8 34.3 302.8 54.8 red
pline 407.4 113.3 407.4 71.7 red
pline 302.8 34.3 306.3 35 309.8 35.7 313.2 36.4 316.7 37.2 320.2 38 323.7 38.8 327.2 39.7 330.7 40.6 334.2 41.5 337.7 42.4 341.2 43.4 344.6 44.4 348.1 45.5 351.6 46.6 355.1 47.8 358.6 49 362.1 50.2 365.6 51.5 369.1 52.9 372.6 54.3 376.0 55.7 379.5 57.2 383.0 58.8 386.5 60.5 390.0 62.1 393.5 63.9 397.0 65.7 400.5 67.6 404.0 69.6 407.4 71.7 blue
pline 302.8 54.8 304.0 55.3 305.2 55.8 306.5 56.3 307.7 56.9 308.9 57.4 310.2 58 311.4 58.5 312.6 59.1 313.9 59.6 315.1 60.2 316.3 60.8 317.6 61.4 318.8 62 320.0 62.6 321.3 63.3 322.5 63.9 323.7 64.5 325.0 65.2 326.2 65.8 327.4 66.5 328.7 67.2 329.9 67.8 331.1 68.5 332.3 69.2 333.6 69.9 334.8 70.7 336.0 71.4 337.3 72.1 338.5 72.9 339.7 73.6 blue
pline 339.7 73.6 342.0 74.7 344.3 75.7 346.5 76.7 348.8 77.8 351.0 78.9 353.3 80 355.5 81.1 357.8 82.3 360.0 83.4 362.3 84.6 364.6 85.8 366.8 87 369.1 88.3 371.3 89.6 373.6 90.9 375.8 92.2 378.1 93.5 380.4 94.9 382.6 96.3 384.9 97.7 387.1 99.1 389.4 100.6 391.6 102.1 393.9 103.6 396.2 105.1 398.4 106.7 400.7 108.3 402.9 109.9 405.2 111.6 407.4 113.3 blue
dot 302.8 34.3
text 297.8 31.7 "1" right bold size=7.5
dot 302.8 54.8
text 297.8 54.2 "2" right bold size=7.5
dot 339.7 73.6
text 336.7 77 "3" right bold size=7.5
dot 407.4 113.3
text 412.4 113.7 "4" left bold size=7.5
dot 407.4 71.7
text 412.4 68.1 "5" left bold size=7.5
text 426 7 "Entropy s" right size=7.4
text 285 124 "Temperature T" left size=7.4
:::

**Processes:** 1–2 isentropic compression; 2–3 heat addition at constant volume; 3–4 heat addition at constant pressure; 4–5 isentropic expansion; 5–1 heat rejection at constant volume.

**Ratios:** compression ratio r = V_{1}/V_{2}; pressure ratio α = p_{3}/p_{2}; cut-off ratio ρ = V_{4}/V_{3}.

**Efficiency**

q_{s} = c_{v}(T_{3} − T_{2}) + c_{p}(T_{4} − T_{3}); q_{r} = c_{v}(T_{5} − T_{1})

η = 1 − (T_{5} − T_{1})/[(T_{3} − T_{2}) + γ(T_{4} − T_{3})]

Temperatures in terms of T_{1}:

- T_{2} = T_{1} r^{γ−1}
- T_{3} = αT_{2} = T_{1} α r^{γ−1}
- T_{4} = ρT_{3} = T_{1} αρ r^{γ−1}
- T_{5} = T_{4}(ρ/r)^{γ−1} = T_{1} αρ^{γ}

Substituting and cancelling T_{1},

η = 1 − (αρ^{γ} − 1)/{r^{γ−1}[(α − 1) + γα(ρ − 1)]}

**η = 1 − (1/r^{γ−1}) · (αρ^{γ} − 1)/[(α − 1) + γα(ρ − 1)]**

**Special cases**

- **Otto cycle:** no constant pressure heating, ρ = 1. The fraction becomes (α − 1)/(α − 1) = 1 and η = 1 − 1/r^{γ−1}.
- **Diesel cycle:** no constant volume heating, α = 1. Then η = 1 − (1/r^{γ−1})(ρ^{γ} − 1)/[γ(ρ − 1)].

So for the same compression ratio the efficiency of the dual cycle lies between those of the Otto and Diesel cycles.

:::note Example 4 (Dual cycle)
**Question.** A dual cycle has a compression ratio of 14. The air is at 1 bar and 300 K before compression. The maximum pressure is 60 bar and the cut-off ratio is 1.5. Find the temperatures, the heat supplied, the work, the efficiency and the mean effective pressure.

**Solution.**

T_{2} = 300 × 14^{0.4} = **862.1 K**; p_{2} = 14^{1.4} = 40.23 bar

Pressure ratio α = p_{3}/p_{2} = 60/40.23 = 1.491

T_{3} = αT_{2} = 1.491 × 862.1 = **1285.7 K**

T_{4} = ρT_{3} = 1.5 × 1285.7 = **1928.6 K**

T_{5} = T_{4}(ρ/r)^{γ−1} = 1928.6(1.5/14)^{0.4} = **789.3 K**

Heat at constant volume = 0.718(1285.7 − 862.1) = 304.1 kJ/kg

Heat at constant pressure = 1.005(1928.6 − 1285.7) = 646.1 kJ/kg

Total heat supplied = **950.2 kJ/kg**

Heat rejected = 0.718(789.3 − 300) = 351.3 kJ/kg

Work = 950.2 − 351.3 = **598.9 kJ/kg**

η = 598.9/950.2 = **63.0%**

Swept volume = 0.861 × 13/14 = 0.7995 m³/kg; p_{m} = 598.9/0.7995 = 749 kN/m² = **7.49 bar**
:::

# 1.6 Comparison of the Cycles

:::fig Air standard efficiency against the compression ratio
type: draw
size: 460 146
arrow 120 27 358 27 navy
arrow 120 27 120 139 navy
pline 129.6 27 133.3 42.8 136.9 53.5 140.6 61.3 144.3 67.4 148.0 72.3 151.6 76.4 155.3 79.8 159.0 82.8 162.6 85.5 166.3 87.8 170.0 89.9 173.7 91.7 177.3 93.4 181.0 95 184.7 96.4 188.4 97.8 192.0 99 195.7 100.1 199.4 101.2 203.1 102.2 206.7 103.1 210.4 104 214.1 104.9 217.8 105.7 221.4 106.4 225.1 107.1 228.8 107.8 232.4 108.5 236.1 109.1 239.8 109.7 243.5 110.2 247.1 110.8 250.8 111.3 254.5 111.8 258.2 112.3 261.8 112.8 265.5 113.2 269.2 113.6 272.9 114.1 276.5 114.5 280.2 114.9 283.9 115.2 287.5 115.6 291.2 116 294.9 116.3 298.6 116.7 302.2 117 305.9 117.3 309.6 117.6 313.3 117.9 316.9 118.2 320.6 118.5 324.3 118.8 328.0 119 331.6 119.3 335.3 119.6 339.0 119.8 342.7 120.1 346.3 120.3 350.0 120.5 red
pline 139.2 41.7 142.7 49.2 146.2 55.2 149.7 60.2 153.2 64.4 156.7 68.1 160.2 71.3 163.8 74.1 167.3 76.6 170.8 78.9 174.3 81 177.8 82.8 181.3 84.6 184.8 86.2 188.4 87.6 191.9 89 195.4 90.3 198.9 91.5 202.4 92.6 205.9 93.7 209.4 94.7 213.0 95.7 216.5 96.6 220.0 97.4 223.5 98.2 227.0 99 230.5 99.8 234.0 100.5 237.6 101.2 241.1 101.8 244.6 102.4 248.1 103.1 251.6 103.6 255.1 104.2 258.6 104.7 262.2 105.3 265.7 105.8 269.2 106.2 272.7 106.7 276.2 107.2 279.7 107.6 283.2 108 286.8 108.5 290.3 108.9 293.8 109.2 297.3 109.6 300.8 110 304.3 110.4 307.8 110.7 311.3 111.1 314.9 111.4 318.4 111.7 321.9 112 325.4 112.3 328.9 112.6 332.4 112.9 335.9 113.2 339.5 113.5 343.0 113.8 346.5 114 350.0 114.3 blue
pline 154.5 46.4 157.8 50.3 161.0 53.8 164.3 56.9 167.5 59.7 170.8 62.3 174.1 64.6 177.3 66.7 180.6 68.7 183.8 70.5 187.1 72.2 190.3 73.8 193.6 75.3 196.9 76.7 200.1 78 203.4 79.3 206.6 80.5 209.9 81.6 213.2 82.7 216.4 83.7 219.7 84.6 222.9 85.6 226.2 86.5 229.4 87.3 232.7 88.1 236.0 88.9 239.2 89.7 242.5 90.4 245.7 91.1 249.0 91.7 252.2 92.4 255.5 93 258.8 93.6 262.0 94.2 265.3 94.8 268.5 95.3 271.8 95.9 275.1 96.4 278.3 96.9 281.6 97.4 284.8 97.8 288.1 98.3 291.4 98.7 294.6 99.2 297.9 99.6 301.1 100 304.4 100.4 307.6 100.8 310.9 101.2 314.2 101.6 317.4 102 320.7 102.3 323.9 102.7 327.2 103 330.5 103.3 333.7 103.7 337.0 104 340.2 104.3 343.5 104.6 346.7 104.9 350.0 105.2 gold
pline 177.5 27 177.5 93.5 hidden
pline 225.4 27 225.4 107.2 hidden
text 355 118.9 "Otto" left size=7
text 355 111.7 "Diesel, ρ = 2" left size=7
text 355 100.6 "Diesel, ρ = 4" left size=7
text 158.3 18.4 "4" center size=7
text 196.7 18.4 "8" center size=7
text 235 18.4 "12" center size=7
text 273.3 18.4 "16" center size=7
text 311.7 18.4 "20" center size=7
text 116 50.4 "20" right size=7
text 116 76.4 "40" right size=7
text 116 102.4 "60" right size=7
text 201.5 36.1 "petrol engines" center size=7
text 125 134 "Efficiency (%)" left size=7.4
text 356 7 "Compression ratio r" right size=7.4
:::

The graph shows three things. The efficiency rises quickly at first and then slowly as r increases. For the same r the Otto cycle is the best. For the Diesel cycle the efficiency falls when the cut-off ratio (the load) increases.

| Compression ratio | Otto | Diesel, ρ = 2 |
|---|---|---|
| 6 | 51.2% | 42.8% |
| 8 | 56.5% | 49.0% |
| 10 | 60.2% | 53.4% |
| 12 | 63.0% | 56.7% |
| 16 | 67.0% | 61.4% |
| 20 | 69.8% | 64.7% |

:::fig Comparison of the Otto, dual and Diesel cycles on T-s diagrams
type: draw
size: 460 148
arrow 48 29 206 29 navy
arrow 48 29 48 141 navy
pline 70.2 45.8 70.2 64.2 thick
pline 181.3 124.8 181.3 74.6 thick
pline 70.2 45.8 73.9 46.3 77.6 46.9 81.3 47.5 85.0 48.2 88.7 48.8 92.4 49.5 96.1 50.2 99.9 50.9 103.6 51.6 107.3 52.4 111.0 53.2 114.7 54 118.4 54.9 122.1 55.7 125.8 56.7 129.5 57.6 133.2 58.6 136.9 59.6 140.6 60.6 144.3 61.7 148.0 62.8 151.7 63.9 155.4 65.1 159.1 66.3 162.8 67.6 166.5 68.9 170.2 70.3 173.9 71.7 177.6 73.1 181.3 74.6 thick
pline 70.2 64.2 73.9 65.4 77.6 66.7 81.3 67.9 85.0 69.3 88.7 70.6 92.4 72 96.1 73.5 99.9 75 103.6 76.5 107.3 78.2 111.0 79.8 114.7 81.6 118.4 83.3 122.1 85.2 125.8 87.1 129.5 89 133.2 91.1 136.9 93.2 140.6 95.4 144.3 97.6 148.0 99.9 151.7 102.3 155.4 104.8 159.1 107.4 162.8 110.1 166.5 112.8 170.2 115.6 173.9 118.6 177.6 121.6 181.3 124.8 red
pline 109.1 79 111.5 79.8 113.9 80.6 116.3 81.4 118.7 82.2 121.1 83 123.6 83.9 126.0 84.7 128.4 85.6 130.8 86.5 133.2 87.4 135.6 88.3 138.0 89.2 140.4 90.1 142.8 91.1 145.2 92 147.6 93 150.0 94 152.4 95 154.9 96.1 157.3 97.1 159.7 98.2 162.1 99.3 164.5 100.4 166.9 101.5 169.3 102.6 171.7 103.8 174.1 104.9 176.5 106.1 178.9 107.3 181.3 108.5 blue
pline 70.2 64.2 73.9 65.1 77.6 65.9 81.3 66.8 85.0 67.7 88.7 68.7 92.4 69.6 96.1 70.6 99.9 71.6 103.6 72.6 107.3 73.7 111.0 74.8 114.7 75.9 118.4 77 122.1 78.2 125.8 79.3 129.5 80.6 133.2 81.8 136.9 83.1 140.6 84.4 144.3 85.7 148.0 87.1 151.7 88.5 155.4 89.9 159.1 91.4 162.8 92.9 166.5 94.4 170.2 96 173.9 97.6 177.6 99.3 181.3 101 gold
dot 70.2 45.8
text 65.2 43.2 "1" right bold size=7.5
dot 70.2 64.2
text 65.2 63.6 "2" right bold size=7.5
dot 181.3 124.8
text 185.3 125.2 "3 Otto" left bold size=7.5
dot 181.3 108.5
text 185.3 105.9 "3 Dual" left bold size=7.5
dot 181.3 101
text 185.3 95.4 "3 Diesel" left bold size=7.5
dot 181.3 74.6
text 186.3 71 "4" left bold size=7.5
text 204 19 "Entropy s" right size=7.4
text 53 136 "T" left size=7.4
text 120 7 "Same compression ratio, same heat rejected" center bold size=7.5
arrow 288 29 426 29 navy
arrow 288 29 288 141 navy
pline 307.3 45.8 307.3 75 thick
pline 403.6 122.9 403.6 74.6 thick
pline 307.3 45.8 310.5 46.3 313.7 46.9 316.9 47.5 320.1 48.2 323.3 48.8 326.5 49.5 329.7 50.2 332.9 50.9 336.1 51.6 339.4 52.4 342.6 53.2 345.8 54 349.0 54.9 352.2 55.7 355.4 56.7 358.6 57.6 361.8 58.6 365.0 59.6 368.2 60.6 371.5 61.7 374.7 62.8 377.9 63.9 381.1 65.1 384.3 66.3 387.5 67.6 390.7 68.9 393.9 70.3 397.1 71.7 400.3 73.1 403.6 74.6 thick
pline 307.3 63.6 310.5 64.7 313.7 65.9 316.9 67.2 320.1 68.5 323.3 69.8 326.5 71.2 329.7 72.6 332.9 74.1 336.1 75.6 339.4 77.2 342.6 78.9 345.8 80.6 349.0 82.3 352.2 84.1 355.4 86 358.6 87.9 361.8 89.9 365.0 92 368.2 94.1 371.5 96.3 374.7 98.6 377.9 100.9 381.1 103.4 384.3 105.9 387.5 108.5 390.7 111.2 393.9 114 397.1 116.9 400.3 119.9 403.6 122.9 red
pline 307.3 75 310.5 76.1 313.7 77.2 316.9 78.4 320.1 79.6 323.3 80.8 326.5 82 329.7 83.3 332.9 84.6 336.1 86 339.4 87.3 342.6 88.8 345.8 90.2 349.0 91.7 352.2 93.2 355.4 94.7 358.6 96.3 361.8 97.9 365.0 99.6 368.2 101.3 371.5 103 374.7 104.8 377.9 106.6 381.1 108.5 384.3 110.4 387.5 112.4 390.7 114.4 393.9 116.5 397.1 118.6 400.3 120.7 403.6 122.9 gold
dot 307.3 45.8
text 302.3 43.2 "1" right bold size=7.5
dot 307.3 63.6
text 302.3 61 "2 Otto" right bold size=7.5
dot 307.3 75
text 302.3 74.4 "2 Diesel" right bold size=7.5
dot 403.6 122.9
text 407.6 123.3 "3" left bold size=7.5
dot 403.6 74.6
text 408.6 71 "4" left bold size=7.5
text 424 19 "Entropy s" right size=7.4
text 293 136 "T" left size=7.4
text 350 7 "Same maximum pressure and temperature" center bold size=7.5
:::

On a T-s diagram the area under the heat supply line is the heat supplied, and the area under 4–1 is the heat rejected. Constant volume lines are **steeper** than constant pressure lines.

**(a) Same compression ratio and same heat rejection**

All cycles have the same points 1, 2 and 4. From 2, the Otto cycle is heated along the steep constant volume line, the Diesel cycle along the flatter constant pressure line, and the dual cycle first along one and then the other. All reach the entropy of point 4. The area under 2–3 is largest for Otto and smallest for Diesel.

Since η = 1 − q_{r}/q_{s} and q_{r} is the same,

**η_{Otto} > η_{Dual} > η_{Diesel}**

This comparison is mainly theoretical: a petrol engine cannot use the compression ratio of a diesel engine because of knocking.

**(b) Same maximum pressure and temperature**

Now points 1, 3 and 4 are common, so the heat rejected is again the same. Going back from 3 to the entropy of point 1, the constant pressure line falls less than the constant volume line. So the Diesel cycle has the larger area under 2–3 and more heat supplied:

**η_{Diesel} > η_{Dual} > η_{Otto}**

This is the practical comparison, because the maximum pressure and temperature decide the strength of the engine parts.

| Point | Otto | Diesel | Dual |
|---|---|---|---|
| Heat added at | Constant volume | Constant pressure | Both |
| Used for | Petrol engines | Slow-speed diesel engines | High-speed diesel engines |
| Usual compression ratio | 7 to 11 | 14 to 22 | 12 to 18 |

# 1.7 Internal Combustion Engines: Classification

In an **internal combustion (I.C.) engine** the fuel burns inside the cylinder, and the gas pushes the piston directly. In an external combustion engine, such as a steam engine, the fuel burns outside.

:::fig Main dimensions of a reciprocating engine and its strokes
type: draw
size: 460 143
poly 70 21 76 21 76 129 70 129 thin fill=grey
poly 124 21 130 21 130 129 124 129 thin fill=grey
poly 70 129 130 129 130 137 70 137 thin fill=grey
poly 76 69 124 69 124 91 76 91 thin fill=cream
line 100 80 112 7 navy
circle 100 80 3 fill=white thin
line 60 113 140 113 hidden
line 60 91 76 91 hidden
text 56 110.4 "TDC" right size=7.2
text 56 88.4 "BDC" right size=7.2
dim 142 91 142 113 ""
dim 76 55 124 55 ""
text 89 55.4 "bore D" center size=7.2
text 147 99.4 "stroke L" left size=7.2
text 100 118.4 "clearance volume" center size=5.4
text 100 77.4 "" center size=6
text 147 118.4 "Vc" left size=7.2
text 140 60.4 "piston" left size=7.2
line 138 65 124 75 thin
poly 225 60 275 60 275 114 225 114 thin fill=blue
text 250 101 "Suction" center bold size=6.6
text 250 87 "piston down" center size=6.2
text 250 75 "inlet open" center size=6.2
arrow 275 87 281 87 navy
poly 281 60 331 60 331 114 281 114 thin fill=blue
text 306 101 "Compression" center bold size=6.6
text 306 87 "piston up" center size=6.2
text 306 75 "both closed" center size=6.2
arrow 331 87 337 87 navy
poly 337 60 387 60 387 114 337 114 thin fill=pink
text 362 101 "Power" center bold size=6.6
text 362 87 "piston down" center size=6.2
text 362 75 "both closed" center size=6.2
arrow 387 87 393 87 navy
poly 393 60 443 60 443 114 393 114 thin fill=blue
text 418 101 "Exhaust" center bold size=6.6
text 418 87 "piston up" center size=6.2
text 418 75 "exhaust open" center size=6.2
text 334 44.4 "four strokes = two turns of the crank = one power stroke" center size=7.2
text 334 32.4 "two-stroke engine: one power stroke in every turn" center size=7.2
:::

| Basis | Types |
|---|---|
| Cycle of combustion | Otto cycle, Diesel cycle, dual cycle engines |
| Strokes in one cycle | Two-stroke, four-stroke |
| Ignition | Spark ignition (SI), compression ignition (CI) |
| Fuel | Petrol, diesel, gas, bio-fuel, dual-fuel engines |
| Fuel supply | Carburettor, port injection, direct injection |
| Cooling | Air-cooled, water-cooled |
| Cylinders | Single-cylinder, multi-cylinder |
| Arrangement of cylinders | In-line, V, opposed, radial |
| Valves | Overhead valve, side valve |
| Speed | Slow, medium and high speed |
| Governing | Quantity governed (SI), quality governed (CI) |
| Use | Automobile, marine, aircraft, stationary, locomotive |

**SI and CI engines compared**

| Point | SI engine | CI engine |
|---|---|---|
| Cycle | Otto | Diesel or dual |
| Fuel | Petrol (high self-ignition temperature) | Diesel (low self-ignition temperature) |
| Charge in suction | Mixture of air and fuel | Air only |
| Ignition | Electric spark | Heat of the compressed air |
| Compression ratio | 7 to 11 | 14 to 22 |
| Load control | Throttle changes the quantity of mixture | Quantity of fuel injected is changed |
| Weight and speed | Light, high speed | Heavy, lower speed |
| Thermal efficiency | 25 to 30% | 35 to 42% |

# 1.8 Combustion in SI Engines

Combustion in an SI engine needs a mixture of the right strength, a spark, and a flame that spreads through the whole mixture. Normal combustion is smooth. The flame starts at the spark plug and moves across the chamber.

:::fig Pressure and crank angle: the three stages of combustion in an SI engine
type: draw
size: 460 140
arrow 90 17 388 17 navy
arrow 90 17 90 133 navy
pline 90.0 23.9 94.1 23.9 98.2 24 102.2 24 106.3 24.1 110.4 24.3 114.5 24.4 118.5 24.6 122.6 24.9 126.7 25.2 130.8 25.6 134.8 26 138.9 26.6 143.0 27.2 147.1 28 151.1 28.9 155.2 29.9 159.3 31 163.4 32.3 167.4 33.7 171.5 35.2 175.6 36.8 179.7 38.5 183.7 40.3 187.8 42.1 191.9 43.9 196.0 45.7 200.0 47.4 204.1 49 208.2 50.5 212.3 51.9 212.3 51.8 213.6 52 215.0 52.4 216.3 53.2 217.7 54.2 219.1 55.5 220.4 57 221.8 58.8 223.1 60.8 224.5 63 225.9 65.4 227.2 67.9 228.6 70.6 229.9 73.3 231.3 76.1 232.6 79 234.0 81.8 235.4 84.6 236.7 87.4 238.1 90 239.4 92.5 240.8 94.9 242.2 97.1 243.5 99.1 244.9 100.9 246.2 102.5 247.6 103.8 249.0 104.8 250.3 105.5 251.7 106 253.0 106.1 253.0 106.1 257.0 105.7 261.0 104.4 264.9 102.3 268.9 99.4 272.9 96 276.9 91.9 280.8 87.5 284.8 82.7 288.8 77.7 292.7 72.7 296.7 67.8 300.7 63 304.7 58.4 308.6 54.2 312.6 50.3 316.6 46.7 320.5 43.5 324.5 40.8 328.5 38.4 332.5 36.3 336.4 34.6 340.4 33.1 344.4 32 348.3 31 352.3 30.2 356.3 29.6 360.2 29.2 364.2 28.8 368.2 28.5 372.2 28.3 red
pline 212.3 51.9 217.6 53.2 222.9 54.2 228.3 54.7 233.6 54.7 238.9 54.3 244.2 53.3 249.6 51.9 254.9 50.2 260.2 48.2 265.6 46 270.9 43.6 276.2 41.2 281.6 38.9 286.9 36.7 292.2 34.6 297.5 32.7 302.9 31 308.2 29.6 313.5 28.3 318.9 27.3 324.2 26.4 329.5 25.8 334.9 25.2 340.2 24.8 345.5 24.5 350.8 24.3 356.2 24.1 361.5 24 366.8 23.9 372.2 23.9 hidden
pline 240.5 92.6 243.6 122.3 245.2 96.7 247.5 118.2 249.9 95.3 252.2 114.2 254.6 95.3 257.7 108.8 260.9 94 264.0 102 268.7 90.6 blue
dot 184.1 40.4
text 181.1 44.8 "A" right bold size=7.5
dot 212.3 51.8
text 207.3 53.2 "B" right bold size=7.5
dot 253.0 106.1
text 254 119 "C" center bold size=7.5
text 231.1 8.4 "TDC" center size=7
text 180.1 20.6 "spark" center size=7
text 277.4 108.2 "knocking (pressure waves)" left size=7
text 315.5 54.2 "normal expansion" left size=7
text 262.4 29.2 "motoring curve" center size=7
text 386 7 "Crank angle" right size=7.4
text 95 128 "Cylinder pressure" left size=7.4
line 231.1 17 231.1 125 cons
:::

**Stages of combustion in an SI engine**

1. **Ignition lag (A to B):** the spark passes at A, a few degrees before TDC. A small flame nucleus forms and grows. The pressure is still the same as without firing.
2. **Flame propagation (B to C):** the flame spreads across the chamber with a nearly constant speed. The pressure rises quickly and reaches its peak at C, soon after TDC.
3. **After-burning (beyond C):** the remaining rich or trapped mixture burns during the expansion stroke. It adds little work and raises the exhaust temperature.

**Ignition advance.** The flame needs time to spread. So the spark is given 10° to 30° before TDC. Then the highest pressure comes just after TDC, where it gives the most work.

# 1.9 Combustion in CI Engines

In a CI engine only air is compressed, to about 30 to 50 bar and 450 to 650°C. Fuel is injected as a fine spray. There is no single flame front. Burning starts at many places where fuel vapour and air have mixed well.

:::fig Pressure and crank angle: the four stages of combustion in a CI engine
type: draw
size: 460 140
arrow 90 17 388 17 navy
arrow 90 17 90 133 navy
pline 90.0 23.9 94.1 23.9 98.2 24 102.2 24 106.3 24.1 110.4 24.3 114.5 24.4 118.5 24.6 122.6 24.9 126.7 25.2 130.8 25.6 134.8 26 138.9 26.6 143.0 27.2 147.1 28 151.1 28.9 155.2 29.9 159.3 31 163.4 32.3 167.4 33.7 171.5 35.2 175.6 36.8 179.7 38.5 183.7 40.3 187.8 42.1 191.9 43.9 196.0 45.7 200.0 47.4 204.1 49 208.2 50.5 212.3 51.9 212.3 51.9 212.7 52 213.1 52.1 213.5 52.2 213.9 52.3 214.4 52.4 214.8 52.6 215.2 52.7 215.6 52.8 216.0 52.9 216.5 53 216.9 53.1 217.3 53.2 217.7 53.3 218.1 53.4 218.5 53.5 219.0 53.5 219.4 53.6 219.8 53.7 220.2 53.8 220.6 53.9 221.0 53.9 221.5 54 221.9 54.1 222.3 54.1 222.7 54.2 223.1 54.3 223.6 54.3 224.0 54.4 224.4 54.4 224.8 54.5 224.8 54.5 225.4 54.6 226.1 54.9 226.7 55.5 227.3 56.3 227.9 57.3 228.6 58.5 229.2 59.9 229.8 61.4 230.5 63.2 231.1 65 231.7 67 232.3 69 233.0 71.2 233.6 73.3 234.2 75.6 234.8 77.8 235.5 79.9 236.1 82.1 236.7 84.1 237.4 86.1 238.0 88 238.6 89.7 239.2 91.2 239.9 92.6 240.5 93.8 241.1 94.8 241.7 95.6 242.4 96.2 243.0 96.5 243.6 96.7 248.3 102 254.6 104.8 262.4 104.1 262.4 104.1 266.1 103.6 269.7 102.3 273.4 100 277.1 97 280.7 93.4 284.4 89.1 288.0 84.5 291.7 79.6 295.4 74.5 299.0 69.5 302.7 64.5 306.3 59.7 310.0 55.2 313.6 51.1 317.3 47.4 321.0 44 324.6 41.1 328.3 38.5 331.9 36.4 335.6 34.6 339.2 33.1 342.9 31.9 346.6 30.9 350.2 30.1 353.9 29.5 357.5 29.1 361.2 28.7 364.8 28.5 368.5 28.3 372.2 28.1 red
pline 224.8 54.5 229.7 54.8 234.6 54.7 239.5 54.2 244.5 53.3 249.4 52 254.3 50.4 259.2 48.6 264.1 46.6 269.0 44.4 273.9 42.3 278.8 40.1 283.8 38 288.7 35.9 293.6 34.1 298.5 32.4 303.4 30.9 308.3 29.5 313.2 28.4 318.1 27.4 323.0 26.6 328.0 26 332.9 25.4 337.8 25 342.7 24.7 347.6 24.4 352.5 24.2 357.4 24.1 362.3 24 367.3 23.9 372.2 23.9 hidden
pline 206.0 17 206.0 118.2 cons
pline 224.8 17 224.8 118.2 cons
pline 245.2 17 245.2 118.2 cons
pline 278.1 17 278.1 118.2 cons
pline 318.9 17 318.9 118.2 cons
dot 206.0 49.8
text 202 52.2 "A" right bold size=7.5
dot 224.8 54.5
text 221.8 58.9 "B" right bold size=7.5
dot 245.2 98.7
text 241.2 101.1 "C" right bold size=7.5
dot 278.1 96.1
text 283.1 97.5 "D" left bold size=7.5
dot 318.9 45.9
text 322.9 48.3 "E" left bold size=7.5
text 204 7.4 "injection starts" right size=7
text 231.1 7.4 "TDC" center size=7
text 215.4 113 "1" center size=7
text 235 113 "2" center size=7
text 261.6 113 "3" center size=7
text 298.5 113 "4" center size=7
text 253 29.9 "motoring curve" center size=7
text 386 7 "Crank angle" right size=7.4
text 95 128 "Cylinder pressure" left size=7.4
:::

**Four stages of combustion**

1. **Ignition delay period (A to B).** Injection starts at A, but the pressure still follows the motoring curve. The drops must first break up, evaporate and mix with air (physical delay). Then the slow first reactions take place (chemical delay).
2. **Rapid or uncontrolled combustion (B to C).** The fuel collected during the delay burns almost at once and the pressure rises sharply. A long delay gives a large, sudden rise, which is heard as **diesel knock**.
3. **Controlled combustion (C to D).** The gas is now so hot that the fuel burns as soon as it leaves the injector. The rate of burning is controlled by the rate of injection.
4. **After-burning (D to E).** Injection has stopped. Fuel left in the chamber burns during the expansion stroke. This stage must be short, because it gives little work and a hot, smoky exhaust.

**Factors that shorten the delay period**

- Higher compression ratio (hotter and denser air)
- Higher inlet temperature and pressure (supercharging)
- Fuel of high cetane number
- Finer spray and higher injection pressure
- More swirl in the chamber, and warmer cooling water

# 1.10 Detonation in SI Engines

**Detonation (knocking)**

As the flame moves across the chamber, it compresses and heats the unburnt mixture ahead of it (the **end gas**). If the end gas reaches its self-ignition temperature and stays there longer than its delay period, it ignites by itself before the flame arrives. The sudden release of energy sets up strong pressure waves that strike the cylinder walls and make a ringing sound. This is detonation.

**Effects:** noise and vibration, overheating of the piston and valves, mechanical damage, pre-ignition, and loss of power and efficiency.

**Factors affecting detonation**

| Factor | Change that increases detonation |
|---|---|
| Compression ratio | Higher ratio (higher end gas pressure and temperature) |
| Inlet temperature and pressure | Higher inlet temperature, supercharging |
| Spark timing | More spark advance |
| Engine speed | Lower speed (more time for the end gas to react) |
| Load | Higher load |
| Mixture strength | Slightly rich mixture, about 10% |
| Combustion chamber | Long flame travel, spark plug far from the exhaust valve |
| Fuel | Low octane number |
| Cooling water temperature | Higher temperature |

**Control:** use a fuel of high octane number, retard the spark, keep the end gas near a cool surface, increase turbulence and use a compact combustion chamber.

In a **CI engine** knocking happens at the beginning of combustion, when a long delay period lets much fuel collect and burn at once. A high cetane number, a high compression ratio and a high inlet temperature reduce it.

**Knocking in SI and CI engines compared**

| Point | SI engine | CI engine |
|---|---|---|
| When it happens | Near the end of combustion | At the start of combustion |
| Cause | End gas ignites by itself before the flame comes | Much fuel collects in the delay and burns at once |
| Pressure rise | Very sharp, because the mixture is uniform | Less sharp |
| Self-ignition temperature of the fuel | Should be high | Should be low |
| Delay period | Should be long | Should be short |
| Compression ratio | Low ratio reduces knock | High ratio reduces knock |
| Inlet temperature | Low temperature reduces knock | High temperature reduces knock |
| Cylinder size | Small cylinder reduces knock | Large cylinder reduces knock |
| Fuel rating | Octane number | Cetane number |

The things that reduce knock in one engine increase it in the other.

**Octane number** is the percentage by volume of iso-octane in a mixture with n-heptane that knocks as much as the fuel in a standard test engine. **Cetane number** is the percentage of cetane in a mixture with alpha-methyl naphthalene that has the same delay as the fuel.

# 1.11 Performance Analysis of I.C. Engines

:::fig Where the energy of the fuel goes
type: draw
size: 460 82.7
poly 12 42.7 88 42.7 88 76.7 12 76.7 thin fill=cream
text 50 61.6 "Heat in the fuel" center size=6.8
text 50 53 "m × CV" center size=6.8
poly 152 42.7 228 42.7 228 76.7 152 76.7 thin fill=blue
text 190 61.6 "Indicated power" center size=6.8
text 190 53 "IP" center size=6.8
poly 292 42.7 368 42.7 368 76.7 292 76.7 thin fill=pink
text 330 61.6 "Brake power" center size=6.8
text 330 53 "BP" center size=6.8
arrow 88 59.7 152 59.7 navy
arrow 228 59.7 292 59.7 navy
arrow 368 59.7 410 59.7 navy
text 414 57.7 "to the load" left size=6.8
arrow 120 59.7 120 25.7 red
arrow 260 59.7 260 25.7 red
text 120 15.6 "cooling water, exhaust gas," center size=6.8
text 120 7 "radiation" center size=6.8
text 260 15.6 "friction power" center size=6.8
text 260 7 "FP = IP − BP" center size=6.8
text 120 65.7 "combustion" center size=6.2
text 260 65.7 "mechanical" center size=6.2
:::

| Quantity | Formula |
|---|---|
| Indicated power (kW) | IP = p_{mi}LAnK/60, with p_{mi} in kN/m² |
| Working strokes per minute n | N/2 for a four-stroke engine, N for a two-stroke engine |
| Brake power (kW) | BP = 2πNT/60 000, with T in N·m |
| Friction power | FP = IP − BP |
| Mechanical efficiency | η_{m} = BP/IP |
| Indicated thermal efficiency | IP/(m_{f} × CV) |
| Brake thermal efficiency | BP/(m_{f} × CV) |
| Relative efficiency | Thermal efficiency/air standard efficiency |
| Brake specific fuel consumption | bsfc = fuel in kg per hour/BP, in kg/kWh |
| Brake mean effective pressure | p_{mb} = BP × 60/(LAnK) |
| Volumetric efficiency | Mass of air drawn in/mass that fills the swept volume at room condition |
| Air–fuel ratio | Mass of air/mass of fuel |

Here K is the number of cylinders, L the stroke, A the piston area and m_{f} the fuel in kg/s.

:::note Example 5 (Performance of a four-cylinder engine)
**Question.** A four-cylinder four-stroke petrol engine of 80 mm bore and 100 mm stroke gives a torque of 120 N·m at 3000 rpm. It uses 11 kg of petrol per hour of calorific value 44 000 kJ/kg. The air–fuel ratio is 15 and the mechanical efficiency is 80%. The room is at 101.3 kN/m² and 300 K. Find BP, bsfc, the thermal efficiencies, the brake mean effective pressure and the volumetric efficiency.

**Solution.**

BP = 2π × 3000 × 120/60 000 = **37.7 kW**; IP = 37.7/0.8 = **47.1 kW**

bsfc = 11/37.7 = **0.292 kg/kWh**

Heat supplied = 11 × 44 000/3600 = 134.4 kW

Brake thermal efficiency = 37.7/134.4 = **28.0%**

Indicated thermal efficiency = 47.1/134.4 = **35.1%**

Swept volume of four cylinders = 4 × (π/4) × 0.08² × 0.1 = 0.002011 m³

Swept volume per second = 0.002011 × 1500/60 = 0.05027 m³/s

p_{mb} = 37.7/0.05027 = 750 kN/m² = **7.5 bar**

Density of room air = 101.3/(0.287 × 300) = 1.177 kg/m³

Mass that fills the swept volume = 1.177 × 0.05027 × 3600 = 213 kg/h

Air used = 15 × 11 = 165 kg/h; volumetric efficiency = 165/213 = **77.5%**
:::

# 1.12 Morse Test and Heat Balance

## 1.12.1 Morse test

It finds the indicated power (IP) of a multi-cylinder engine without an indicator.

1. Run the engine at the rated speed and measure the brake power B with all cylinders firing.
2. Cut out cylinder 1 by shorting its spark plug or stopping its injector. Reduce the load to bring back the same speed and measure B_{1}.
3. Restore cylinder 1 and repeat for each of the other cylinders to get B_{2}, B_{3}, B_{4}.

Friction power stays the same because the speed is the same. For four cylinders B = (I_{1} + I_{2} + I_{3} + I_{4}) − F and B_{1} = (I_{2} + I_{3} + I_{4}) − F, so

I_{1} = B − B_{1}, I_{2} = B − B_{2}, and so on. **IP = 4B − (B_{1} + B_{2} + B_{3} + B_{4})**

Friction power = IP − BP, and mechanical efficiency = BP/IP.

:::note Example 6 (Morse test)
**Question.** In a Morse test on a four-cylinder petrol engine at constant speed the brake power with all cylinders working is 30 kW. With each cylinder cut out in turn the brake powers are 20.8, 21.4, 21.1 and 20.7 kW. Find the indicated power, the friction power and the mechanical efficiency.

**Solution.**

I_{1} = 30 − 20.8 = 9.2 kW; I_{2} = 30 − 21.4 = 8.6 kW

I_{3} = 30 − 21.1 = 8.9 kW; I_{4} = 30 − 20.7 = 9.3 kW

IP = 9.2 + 8.6 + 8.9 + 9.3 = **36 kW**

Friction power = 36 − 30 = **6 kW**

Mechanical efficiency = 30/36 = **83.3%**
:::

## 1.12.2 Heat balance sheet

A **heat balance sheet** shows where the heat of the fuel goes. It is made on a minute, an hour or a second basis.

| Item | How to calculate it |
|---|---|
| Heat supplied | m_{f} × CV |
| Heat in brake power | BP × 60 kJ/min |
| Heat to cooling water | m_{w} × 4.187 × (T_{out} − T_{in}) |
| Heat to exhaust gas | m_{g} × c_{pg} × (T_{g} − T_{room}), with m_{g} = air + fuel |
| Unaccounted heat | By difference (radiation, friction, incomplete combustion) |

### Example 7: Engine trial and heat balance

**Question.** In a one-hour trial on a single-cylinder four-stroke engine of 250 mm bore and 400 mm stroke the readings were: speed 250 rpm, mean effective pressure 6.5 bar, net brake load 1000 N, effective brake diameter 1.62 m, fuel used 6.4 kg of calorific value 42 000 kJ/kg, cooling water 460 kg with inlet 22°C and outlet 62°C, air used 150 kg, exhaust 330°C, room 25°C, specific heat of exhaust gas 1.05 kJ/kg K. Find the efficiencies and draw up a heat balance on a minute basis.

**Solution.**

**Powers**

IP = p_{m}LA(N/2)/60 = 650 × 0.4 × (π/4)(0.25²) × 125/60 = **26.59 kW**

Brake torque T = 1000 × 1.62/2 = 810 N·m

BP = 2πNT/60 000 = 2π × 250 × 810/60 000 = **21.21 kW**

**Efficiencies**

Heat supplied = 6.4 × 42 000/60 = 4480 kJ/min

- Mechanical efficiency = 21.21/26.59 = **79.8%**
- Indicated thermal efficiency = 26.59 × 60/4480 = **35.6%**
- Brake thermal efficiency = 21.21 × 60/4480 = **28.4%**

**Heat balance**

Heat in BP = 21.21 × 60 = 1272.3 kJ/min

Heat to cooling water = (460/60) × 4.187 × (62 − 22) = 1284.0 kJ/min

Mass of exhaust = 150 + 6.4 = 156.4 kg/h; heat = (156.4/60) × 1.05 × (330 − 25) = 834.8 kJ/min

| Item | kJ/min | Per cent |
|---|---|---|
| Heat supplied by the fuel | 4480.0 | 100 |
| Heat equivalent of brake power | 1272.3 | 28.4 |
| Heat carried by cooling water | 1284.0 | 28.7 |
| Heat carried by exhaust gas | 834.8 | 18.6 |
| Unaccounted (friction, radiation), by difference | 1088.9 | 24.3 |

:::note Common mistakes in this module
- Using temperatures in °C in the cycle relations. Always change them to kelvin.
- Using c_{p} for the constant volume heating of the Otto cycle. Use c_{v} for constant volume and c_{p} for constant pressure.
- Mixing up the cut-off ratio ρ = V_{3}/V_{2} with the expansion ratio V_{4}/V_{3} in the Diesel cycle.
- Using N instead of N/2 working strokes per minute for a four-stroke engine.
- Saying that the Otto cycle is always better. It is better only for the same compression ratio. For the same maximum pressure the Diesel cycle is better.
- Forgetting to add the fuel to the air when finding the mass of exhaust gas.
- Writing that a high compression ratio reduces knocking in an SI engine. It increases it. It reduces knocking only in a CI engine.
:::

# 1.13 Practice (with answers)

:::panel
1. Find the air standard efficiency of an Otto cycle of compression ratio 9. If the air is at 290 K before compression, find the temperature after compression. (**58.5%; 698 K**)
2. Find the efficiency of a Diesel cycle with compression ratio 18 and cut-off ratio 1.8. (**64.1%**)
3. A Carnot engine works between 1000 K and 320 K. Find its efficiency. (**68%**)
4. An engine of 100 mm bore and 120 mm stroke has a compression ratio of 9.5. Find the swept volume and the clearance volume. (**942.5 cm³; 110.9 cm³**)
5. An engine gives 150 N·m at 2400 rpm and uses 10 kg/h of fuel of calorific value 43 000 kJ/kg. Find BP and the brake thermal efficiency. (**37.7 kW; 31.6%**)
6. In a Morse test BP is 40 kW with all four cylinders. With one cylinder cut out in turn it is 28.2, 27.6, 28.0 and 28.2 kW. Find IP and the mechanical efficiency. (**48 kW; 83.3%**)
:::

# Quick Revision

:::panel
- **Carnot:** η = 1 − T_{2}/T_{1}; highest efficiency but very small mean effective pressure.
- **Otto:** η = 1 − 1/r^{γ−1}; depends only on r.
- **Diesel:** η = 1 − (1/r^{γ−1})(ρ^{γ} − 1)/[γ(ρ − 1)]; falls when the cut-off ratio rises.
- **Dual:** η = 1 − (1/r^{γ−1})(αρ^{γ} − 1)/[(α − 1) + γα(ρ − 1)]
- **Same r and heat rejected:** Otto > dual > Diesel. **Same maximum pressure and temperature:** Diesel > dual > Otto.
- **Mean effective pressure** = work per cycle/swept volume.
- **SI combustion:** ignition lag, flame propagation, after-burning.
- **CI combustion:** delay period, uncontrolled combustion, controlled combustion, after-burning.
- **Detonation:** the end gas ignites by itself. Octane number for petrol, cetane number for diesel.
- **IP** = p_{m}LAnK/60, **BP** = 2πNT/60 000, **FP** = IP − BP, η_{m} = BP/IP.
- **Morse test:** IP = 4B − (B_{1} + B_{2} + B_{3} + B_{4}) for four cylinders at constant speed.
:::

# 1.14 Important Exam Questions

:::panel
1. Draw the Carnot cycle on p-V and T-s diagrams, derive its efficiency and explain why it is not used in practice.
2. Derive the expressions for the air standard efficiency and the mean effective pressure of the Otto cycle.
3. Derive the expression for the efficiency of the Diesel cycle in terms of the compression ratio and the cut-off ratio.
4. Derive the expression for the efficiency of the dual cycle, and show how it becomes the Otto and the Diesel cycle.
5. Compare the Otto, dual and Diesel cycles for the same compression ratio, and for the same maximum pressure and temperature.
6. Solve a numerical problem on the Otto, Diesel or dual cycle: temperatures, work, efficiency and mean effective pressure.
7. How are I.C. engines classified? Compare SI and CI engines.
8. Explain the stages of combustion in an SI engine and in a CI engine with pressure and crank angle diagrams.
9. What is detonation? Explain the factors that affect it. Compare knocking in SI and CI engines.
10. Explain the Morse test.
11. Work out the efficiencies and the heat balance of an engine from trial readings.
:::
