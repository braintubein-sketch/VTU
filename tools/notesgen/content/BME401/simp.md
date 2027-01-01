---
code: BME401
subject: Applied Thermodynamics
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first for Applied Thermodynamics, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, with the derivation, the diagram and a worked problem where one is usually asked. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so practise the problems with other numbers and keep your thermodynamics data hand book and steam tables with you.
---

# Module 1: Air Standard Cycles and I.C. Engines

## Otto Cycle :: Draw the Otto cycle on p-V and T-s diagrams. Derive expressions for its air standard efficiency and mean effective pressure. [12 marks]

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

**Assumptions:** the working fluid is a fixed mass of air that behaves as an ideal gas with constant specific heats; all processes are reversible; heat is supplied from and rejected to outside bodies, with no chemical reaction.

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

## Diesel Cycle :: Draw the Diesel cycle on p-V and T-s diagrams and derive an expression for its air standard efficiency in terms of the compression ratio and the cut-off ratio. [10 marks]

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

## Dual Cycle :: Draw the dual (limited pressure) cycle on p-V and T-s diagrams and derive an expression for its air standard efficiency. Show that the Otto and Diesel cycles are its special cases. [10 marks]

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

## Comparison of Otto, Dual and Diesel Cycles :: Compare the Otto, dual and Diesel cycles (a) for the same compression ratio and heat rejection, (b) for the same maximum pressure and temperature. [8 marks]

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

## Problem on the Diesel Cycle :: An engine works on the ideal Diesel cycle with compression ratio 16 and cut-off ratio 2. At the beginning of compression the air is at 1 bar and 27°C. Find the pressure and temperature at the salient points, the heat supplied, the net work, the efficiency and the mean effective pressure. [10 marks]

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

## Combustion and Detonation :: Explain the stages of combustion in an SI engine with a pressure and crank angle diagram. What is detonation? Explain the factors that affect it. [10 marks]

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

## Engine Test, Heat Balance and Morse Test :: (a) Explain the Morse test. (b) In a one-hour trial on a single-cylinder four-stroke engine of 250 mm bore and 400 mm stroke the readings were: speed 250 rpm, mean effective pressure 6.5 bar, net brake load 1000 N, effective brake diameter 1.62 m, fuel used 6.4 kg of calorific value 42 000 kJ/kg, cooling water 460 kg with inlet 22°C and outlet 62°C, air used 150 kg, exhaust 330°C, room 25°C, specific heat of exhaust gas 1.05 kJ/kg K. Find the efficiencies and draw up a heat balance on a minute basis. [14 marks]

**(a) Morse test**

It finds the indicated power (IP) of a multi-cylinder engine without an indicator.

1. Run the engine at the rated speed and measure the brake power B with all cylinders firing.
2. Cut out cylinder 1 by shorting its spark plug or stopping its injector. Reduce the load to bring back the same speed and measure B_{1}.
3. Restore cylinder 1 and repeat for each of the other cylinders to get B_{2}, B_{3}, B_{4}.

Friction power stays the same because the speed is the same. For four cylinders B = (I_{1} + I_{2} + I_{3} + I_{4}) − F and B_{1} = (I_{2} + I_{3} + I_{4}) − F, so

I_{1} = B − B_{1}, I_{2} = B − B_{2}, and so on. **IP = 4B − (B_{1} + B_{2} + B_{3} + B_{4})**

Friction power = IP − BP, and mechanical efficiency = BP/IP.

**(b) Powers**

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

# Module 2: Gas Power Cycles and Jet Propulsion

## Brayton Cycle :: With a neat sketch and T-s diagram explain the simple open cycle gas turbine plant. Derive an expression for the efficiency of the ideal Brayton cycle in terms of the pressure ratio. [10 marks]

:::fig Simple open cycle gas turbine plant and its T-s diagram
type: draw
size: 460 139
poly 26 7 70 17 70 43 26 53 thin fill=blue
text 48 27.4 "Comp." center size=7.2
poly 136 17 180 7 180 53 136 43 thin fill=pink
text 158 27.4 "Turbine" center size=7.2
poly 80 80 126 80 126 100 80 100 thin fill=cream
text 103 91.9 "Combustion" center size=6.6
text 103 83.3 "chamber" center size=6.6
pline 70 30 136 30 thick
pline 66 42 66 90 navy
arrow 66 90 80 90 navy
pline 126 90 140 90 navy
arrow 140 90 140 42 navy
arrow 12 20 26 20 navy
arrow 180 20 198 20 navy
text 14 10 "air 1" center size=7.2
text 184 10 "4 exhaust" left size=7.2
text 58 66 "2" center size=7.2
text 148 66 "3" center size=7.2
arrow 103 120 103 101 navy
text 103 124 "fuel" center size=7.2
text 103 34 "shaft" center size=6.6
arrow 180 36 198 36 thick
text 194 41 "work" center size=6.6
arrow 290 20 418 20 navy
arrow 290 20 290 132 navy
pline 305.3 46.7 305.3 62.4 red
pline 389.1 116.3 389.1 80.8 red
pline 305.3 62.4 308.1 63.5 310.9 64.7 313.7 66 316.5 67.3 319.3 68.6 322.1 69.9 324.8 71.3 327.6 72.7 330.4 74.2 333.2 75.7 336.0 77.2 338.8 78.8 341.6 80.5 344.4 82.1 347.2 83.9 350.0 85.6 352.8 87.5 355.6 89.3 358.3 91.3 361.1 93.2 363.9 95.3 366.7 97.4 369.5 99.5 372.3 101.7 375.1 104 377.9 106.3 380.7 108.7 383.5 111.2 386.3 113.7 389.1 116.3 blue
pline 305.3 46.7 308.1 47.5 310.9 48.3 313.7 49 316.5 49.8 319.3 50.7 322.1 51.5 324.8 52.4 327.6 53.3 330.4 54.2 333.2 55.2 336.0 56.1 338.8 57.1 341.6 58.2 344.4 59.2 347.2 60.3 350.0 61.4 352.8 62.6 355.6 63.8 358.3 65 361.1 66.2 363.9 67.5 366.7 68.8 369.5 70.2 372.3 71.6 375.1 73 377.9 74.5 380.7 76 383.5 77.6 386.3 79.2 389.1 80.8 blue
dot 305.3 46.7
text 300.3 44.1 "1" right bold size=7.5
dot 305.3 62.4
text 300.3 61.8 "2" right bold size=7.5
dot 389.1 116.3
text 393.1 116.7 "3" left bold size=7.5
dot 389.1 80.8
text 394.1 77.2 "4" left bold size=7.5
text 416 10 "Entropy s" right size=7.4
text 295 127 "Temperature T" left size=7.4
:::

**Working**

Air at atmospheric pressure is drawn into a rotary compressor and compressed (1–2). It passes to the combustion chamber, where fuel burns at nearly constant pressure (2–3). The hot gas expands in the turbine (3–4) and leaves to the atmosphere. Part of the turbine work drives the compressor and the rest is the net output. In the ideal cycle the heat rejection to the atmosphere is taken as the constant pressure process 4–1.

**Processes:** 1–2 isentropic compression; 2–3 heat addition at constant pressure; 3–4 isentropic expansion; 4–1 heat rejection at constant pressure.

**Efficiency**

q_{s} = c_{p}(T_{3} − T_{2}); q_{r} = c_{p}(T_{4} − T_{1})

η = 1 − (T_{4} − T_{1})/(T_{3} − T_{2})

Let the pressure ratio r_{p} = p_{2}/p_{1} = p_{3}/p_{4}. For the isentropic processes

T_{2}/T_{1} = T_{3}/T_{4} = r_{p}^{(γ−1)/γ}

so T_{3} − T_{2} = (T_{4} − T_{1}) r_{p}^{(γ−1)/γ}, and

**η = 1 − 1/r_{p}^{(γ−1)/γ}**

The ideal efficiency depends only on the pressure ratio. For r_{p} = 6, η = 1 − 1/6^{0.2857} = 40.1%.

**Work ratio** = net work/turbine work = 1 − (T_{1}/T_{3}) r_{p}^{(γ−1)/γ}. It is small for gas turbines, because the compressor uses a large part of the turbine work.

| Point | Open cycle | Closed cycle |
|---|---|---|
| Working fluid | Fresh air all the time | The same gas (air, helium) again and again |
| Heating | Fuel burns in the working fluid | Heat passes through a heat exchanger |
| Fuel | Clean fuel only | Any fuel |
| Size and cooling water | Small; no cooling water | Large; a cooler is needed |

## Optimum Pressure Ratio :: Derive an expression for the pressure ratio that gives maximum net work in an ideal Brayton cycle working between fixed temperatures T_{1} and T_{3}. Find it for 300 K and 1100 K. [10 marks]

**Net work per kg**

w = c_{p}(T_{3} − T_{4}) − c_{p}(T_{2} − T_{1})

Let x = r_{p}^{(γ−1)/γ}. Then T_{2} = T_{1}x and T_{4} = T_{3}/x, so

w = c_{p}[T_{3} − T_{3}/x − T_{1}x + T_{1}]

**Condition for maximum work**

T_{1} and T_{3} are fixed, so differentiate with respect to x and equate to zero:

dw/dx = c_{p}[T_{3}/x² − T_{1}] = 0, giving x² = T_{3}/T_{1}

x = √(T_{3}/T_{1}), that is r_{p}^{(γ−1)/γ} = (T_{3}/T_{1})^{1/2}

**(r_{p})_{opt} = (T_{3}/T_{1})^{γ/[2(γ−1)]}**

The second derivative −2c_{p}T_{3}/x³ is negative, so this is a maximum.

**Other results at this ratio**

T_{2} = T_{1}√(T_{3}/T_{1}) = √(T_{1}T_{3}) and T_{4} = T_{3}/√(T_{3}/T_{1}) = √(T_{1}T_{3}). So **T_{2} = T_{4}**.

w_{max} = c_{p}[T_{3} − 2√(T_{1}T_{3}) + T_{1}] = **c_{p}(√T_{3} − √T_{1})²**

η at maximum work = 1 − 1/x = **1 − √(T_{1}/T_{3})**

:::fig Net work and efficiency against the pressure ratio
type: draw
size: 460 122
arrow 120 17 358 17 navy
arrow 120 17 120 115 navy
pline 120.0 17 125.8 50.7 131.5 67.2 137.2 76.9 143.0 83.1 148.8 87.2 154.5 90.1 160.2 92.1 166.0 93.4 171.8 94.4 177.5 94.9 183.2 95.2 189.0 95.3 194.8 95.2 200.5 95 206.2 94.7 212.0 94.3 217.8 93.9 223.5 93.3 229.2 92.7 235.0 92.1 240.8 91.5 246.5 90.8 252.3 90.1 258.0 89.3 263.8 88.6 269.5 87.8 275.2 87 281.0 86.3 286.8 85.5 292.5 84.7 298.2 83.9 304.0 83.1 309.8 82.3 315.5 81.4 321.2 80.6 327.0 79.8 332.8 79 338.5 78.2 344.2 77.4 350.0 76.6 red
pline 120.0 17 125.8 36.3 131.5 47.1 137.2 54.5 143.0 60 148.8 64.3 154.5 67.8 160.2 70.8 166.0 73.3 171.8 75.5 177.5 77.4 183.2 79.2 189.0 80.7 194.8 82.1 200.5 83.4 206.2 84.6 212.0 85.7 217.8 86.8 223.5 87.7 229.2 88.6 235.0 89.5 240.8 90.3 246.5 91 252.3 91.7 258.0 92.4 263.8 93 269.5 93.6 275.2 94.2 281.0 94.8 286.8 95.3 292.5 95.8 298.2 96.3 304.0 96.8 309.8 97.2 315.5 97.6 321.2 98.1 327.0 98.5 332.8 98.9 338.5 99.2 344.2 99.6 350.0 99.9 blue
pline 189.0 17 189.0 95.3 hidden
dot 189.0 95.3
text 189 100.7 "maximum net work" center bold size=7.5
text 189 7.4 "optimum pressure ratio" center size=7
text 326.2 85.3 "net work" center size=7
text 302.4 101 "thermal efficiency" center size=7
text 356 7 "Pressure ratio" right size=7.4
text 125 110 "Net work, efficiency" left size=7.4
:::

**For T_{1} = 300 K and T_{3} = 1100 K** (c_{p} = 1.005 kJ/kg K, γ = 1.4)

r_{p} = (1100/300)^{1.4/0.8} = 3.6667^{1.75} = **9.72**

T_{2} = T_{4} = √(300 × 1100) = 574.5 K

w_{max} = 1.005(√1100 − √300)² = **252.3 kJ/kg**

η = 1 − √(300/1100) = **47.8%**

## Problem on a Gas Turbine Plant :: Air enters the compressor of an open cycle gas turbine at 1 bar and 27°C and is compressed to 6 bar. The maximum temperature is 1100 K. The isentropic efficiencies of the compressor and the turbine are 82% and 86%. The air flow is 10 kg/s. Find the net power, the work ratio and the thermal efficiency. Find the efficiency again when a regenerator of effectiveness 0.75 is added. [12 marks]

**Data:** T_{1} = 300 K, r_{p} = 6, T_{3} = 1100 K. Take c_{p} = 1.005 kJ/kg K and γ = 1.4, and neglect the mass of fuel.

:::fig T-s diagram of the plant with the actual states 2 and 4
type: draw
size: 460 130
arrow 120 17 358 17 navy
arrow 120 17 120 123 navy
pline 132.8 27.3 132.8 48 hidden
pline 132.8 27.3 154.5 52.5 red
pline 132.8 48 139.5 49.4 146.3 50.8 153.0 52.2 159.7 53.7 166.5 55.3 173.2 56.8 180.0 58.4 186.7 60.1 193.5 61.8 200.2 63.5 206.9 65.3 213.7 67.1 220.4 69 227.2 70.9 233.9 72.9 240.7 75 247.4 77.1 254.1 79.2 260.9 81.4 267.6 83.7 274.4 86 281.1 88.4 287.9 90.8 294.6 93.3 301.3 95.9 308.1 98.6 314.8 101.3 321.6 104.1 328.3 106.9 335.1 109.9 blue
pline 335.1 109.8 335.1 64.4 hidden
pline 335.1 109.8 358.0 70.7 red
pline 132.8 27.3 140.4 28.2 147.9 29.2 155.5 30.2 163.1 31.2 170.7 32.2 178.3 33.3 185.8 34.4 193.4 35.6 201.0 36.7 208.6 37.9 216.2 39.2 223.8 40.5 231.3 41.8 238.9 43.2 246.5 44.6 254.1 46 261.7 47.5 269.2 49 276.8 50.6 284.4 52.2 292.0 53.9 299.6 55.6 307.2 57.4 314.7 59.2 322.3 61.1 329.9 63 337.5 65 345.1 67.1 352.6 69.2 360.2 71.4 blue
dot 132.8 27.3
text 137.8 19.7 "1 300" left bold size=7.5
dot 132.8 48
text 128.8 48.4 "2s 500.6" right bold size=7.5
dot 154.5 52.5
text 160.5 45.9 "2 544.6" left bold size=7.5
dot 335.1 109.8
text 340.1 109.2 "3 1100" left bold size=7.5
dot 335.1 64.4
text 330.1 63.8 "4s 659.3" right bold size=7.5
dot 358.0 70.7
text 365 65.1 "4 721" left bold size=7.5
text 356 7 "Entropy s" right size=7.4
text 125 118 "Temperature (K)" left size=7.4
:::

**Compressor**

T_{2s} = T_{1} r_{p}^{(γ−1)/γ} = 300 × 6^{0.2857} = 500.6 K

η_{c} = (T_{2s} − T_{1})/(T_{2} − T_{1}): T_{2} = 300 + (500.6 − 300)/0.82 = **544.6 K**

w_{c} = 1.005(544.6 − 300) = 245.8 kJ/kg

**Turbine**

T_{4s} = T_{3}/r_{p}^{(γ−1)/γ} = 1100/1.6685 = 659.3 K

η_{t} = (T_{3} − T_{4})/(T_{3} − T_{4s}): T_{4} = 1100 − 0.86(1100 − 659.3) = **721.0 K**

w_{t} = 1.005(1100 − 721.0) = 380.9 kJ/kg

**Results**

Net work = 380.9 − 245.8 = 135.1 kJ/kg

**Net power** = 10 × 135.1 = **1351 kW**

**Work ratio** = 135.1/380.9 = **0.355**

Heat supplied = 1.005(1100 − 544.6) = 558.2 kJ/kg

**Thermal efficiency** = 135.1/558.2 = **24.2%** (the ideal cycle would give 40.1%)

**With a regenerator of effectiveness 0.75**

ε = (T_{5} − T_{2})/(T_{4} − T_{2}), so T_{5} = 544.6 + 0.75(721.0 − 544.6) = 676.9 K

Heat supplied = 1.005(1100 − 676.9) = 425.2 kJ/kg

Efficiency = 135.1/425.2 = **31.8%**

The net work does not change, but less fuel is needed.

## Regeneration in a Gas Turbine :: With a neat sketch and T-s diagram explain the regenerative gas turbine cycle. Derive an expression for its efficiency with an ideal regenerator. [10 marks]

:::fig Gas turbine plant with a regenerator, and its T-s diagram
type: draw
size: 460 154
poly 26 7 70 17 70 43 26 53 thin fill=blue
text 48 27.4 "Comp." center size=7.2
poly 166 17 210 7 210 53 166 43 thin fill=pink
text 188 27.4 "Turbine" center size=7.2
pline 70 30 166 30 thick
poly 68 94 124 94 124 118 68 118 thin fill=green
text 96 103.4 "Regenerator" center size=7.2
poly 151 95 193 95 193 117 151 117 thin fill=cream
text 172 103.4 "C.C." center size=7.2
pline 66 42 66 100 navy
arrow 66 100 68 100 navy
arrow 124 106 151 106 navy
pline 193 106 200 106 200 66 172 66 navy
arrow 172 66 172 42 navy
pline 210 24 224 24 224 134 96 134 navy
arrow 96 134 96 118 navy
arrow 96 94 96 72 navy
text 60 68 "2" center size=7.2
text 137 109 "5" center size=7.2
text 206 84 "3" center size=7.2
text 218 54 "4" right size=7.2
text 100 66 "6 to exhaust" left size=7.2
arrow 10 24 26 24 navy
text 14 14 "air 1" center size=7.2
arrow 172 138 172 117 navy
text 172 142 "fuel" center size=7.2
arrow 292 24 420 24 navy
arrow 292 24 292 144 navy
pline 307.7 52.7 307.7 63.3 red
pline 408.6 127.4 408.6 99.5 red
pline 307.7 63.3 311.0 64.6 314.4 65.9 317.7 67.3 321.1 68.7 324.5 70.2 327.8 71.7 331.2 73.3 334.6 74.9 337.9 76.5 341.3 78.3 344.7 80 348.0 81.9 351.4 83.8 354.7 85.7 358.1 87.8 361.5 89.8 364.8 92 368.2 94.2 371.6 96.5 374.9 98.9 378.3 101.4 381.6 103.9 385.0 106.5 388.4 109.2 391.7 112 395.1 114.9 398.5 117.9 401.8 120.9 405.2 124.1 408.6 127.4 blue
pline 307.7 52.7 311.0 53.7 314.4 54.6 317.7 55.6 321.1 56.7 324.5 57.7 327.8 58.8 331.2 60 334.6 61.2 337.9 62.4 341.3 63.6 344.7 64.9 348.0 66.3 351.4 67.7 354.7 69.1 358.1 70.6 361.5 72.1 364.8 73.7 368.2 75.3 371.6 77 374.9 78.7 378.3 80.5 381.6 82.4 385.0 84.3 388.4 86.2 391.7 88.3 395.1 90.4 398.5 92.6 401.8 94.8 405.2 97.1 408.6 99.5 blue
pline 408.6 99.5 375.8 99.5 hidden
pline 307.7 63.3 340.4 63.3 hidden
dot 307.7 52.7
text 302.7 50.1 "1" right bold size=7.5
dot 307.7 63.3
text 302.7 62.7 "2" right bold size=7.5
dot 375.8 99.5
text 371.8 100.9 "5" right bold size=7.5
dot 408.6 127.4
text 412.6 127.8 "3" left bold size=7.5
dot 408.6 99.5
text 413.6 95.9 "4" left bold size=7.5
dot 340.4 63.3
text 344.4 55.7 "6" left bold size=7.5
text 418 14 "Entropy s" right size=7.4
text 297 139 "Temperature T" left size=7.4
:::

**Working**

The turbine exhaust (T_{4}) is hotter than the air leaving the compressor (T_{2}). In a **regenerator** (a counter-flow heat exchanger) the exhaust heats the compressed air from T_{2} to T_{5} before it enters the combustion chamber. The exhaust cools from T_{4} to T_{6}. Fuel has to supply only the heat from 5 to 3, so the efficiency rises. The turbine and compressor work do not change.

**Effectiveness of the regenerator**

ε = actual temperature rise of the air/maximum possible rise = (T_{5} − T_{2})/(T_{4} − T_{2})

**Efficiency with an ideal regenerator (ε = 1)**

Now T_{5} = T_{4} and T_{6} = T_{2}.

q_{s} = c_{p}(T_{3} − T_{5}) = c_{p}(T_{3} − T_{4}); q_{r} = c_{p}(T_{6} − T_{1}) = c_{p}(T_{2} − T_{1})

η = 1 − (T_{2} − T_{1})/(T_{3} − T_{4})

Let x = r_{p}^{(γ−1)/γ}, so that T_{2} = T_{1}x and T_{4} = T_{3}/x:

η = 1 − T_{1}(x − 1)/[T_{3}(1 − 1/x)] = 1 − (T_{1}/T_{3})x

**η = 1 − (T_{1}/T_{3}) r_{p}^{(γ−1)/γ}**

**Conclusions**

- With an ideal regenerator the efficiency **falls** as the pressure ratio rises, which is the opposite of the simple cycle. Regeneration is most useful at low pressure ratios.
- The efficiency rises when the maximum temperature T_{3} rises or the inlet temperature T_{1} falls.
- Regeneration is possible only when T_{4} > T_{2}. At the pressure ratio of maximum work T_{4} = T_{2}, so a regenerator is then of no use.
- In practice the effectiveness is 0.6 to 0.8. The exchanger adds cost, size and pressure loss.

## Intercooling and Reheating :: With neat sketches explain how intercooling and reheating improve the performance of a gas turbine plant. [10 marks]

:::fig T-s diagrams of the gas turbine cycle with intercooling and with reheating
type: draw
size: 460 152
arrow 48 29 196 29 navy
arrow 48 29 48 145 navy
pline 89.3 56.7 89.3 64.8 red
pline 63.3 56.7 64.1 56.9 65.0 57.2 65.9 57.4 66.7 57.7 67.6 57.9 68.5 58.1 69.4 58.4 70.2 58.6 71.1 58.9 72.0 59.2 72.8 59.4 73.7 59.7 74.6 59.9 75.4 60.2 76.3 60.5 77.2 60.7 78.0 61 78.9 61.3 79.8 61.6 80.6 61.8 81.5 62.1 82.4 62.4 83.3 62.7 84.1 63 85.0 63.3 85.9 63.6 86.7 63.9 87.6 64.2 88.5 64.5 89.3 64.8 blue
pline 63.3 56.7 63.3 64.8 red
pline 63.3 64.8 66.8 66 70.2 67.3 73.7 68.6 77.2 70 80.7 71.4 84.1 72.9 87.6 74.4 91.1 76 94.6 77.6 98.1 79.3 101.5 81.1 105.0 82.9 108.5 84.8 112.0 86.7 115.5 88.7 118.9 90.8 122.4 92.9 125.9 95.2 129.4 97.5 132.8 99.8 136.3 102.3 139.8 104.9 143.3 107.5 146.8 110.2 150.2 113 153.7 116 157.2 119 160.7 122.1 164.2 125.3 167.6 128.7 blue
pline 167.6 128.7 167.6 88.7 red
pline 89.3 56.7 91.9 57.4 94.6 58.1 97.2 58.9 99.8 59.7 102.4 60.5 105.0 61.3 107.6 62.1 110.2 63 112.8 63.9 115.4 64.8 118.0 65.7 120.7 66.7 123.3 67.6 125.9 68.6 128.5 69.7 131.1 70.7 133.7 71.8 136.3 72.9 138.9 74.1 141.5 75.2 144.1 76.4 146.8 77.7 149.4 78.9 152.0 80.2 154.6 81.6 157.2 82.9 159.8 84.3 162.4 85.8 165.0 87.2 167.6 88.7 blue
pline 89.3 64.8 89.3 75.2 hidden
dot 89.3 56.7
text 93.3 48.1 "1" left bold size=7.5
dot 89.3 64.8
text 93.3 59.2 "2" left bold size=7.5
dot 63.3 56.7
text 59.3 51.1 "3" right bold size=7.5
dot 63.3 64.8
text 58.3 65.2 "4" right bold size=7.5
dot 167.6 128.7
text 171.6 129.1 "5" left bold size=7.5
dot 167.6 88.7
text 172.6 85.1 "6" left bold size=7.5
text 194 19 "Entropy s" right size=7.4
text 53 140 "T" left size=7.4
text 118 7 "Intercooling" center bold size=7.5
arrow 276 29 424 29 navy
arrow 276 29 276 145 navy
pline 291.3 56.7 291.3 75.2 red
pline 291.3 75.2 293.9 76.4 296.5 77.6 299.1 78.9 301.7 80.2 304.3 81.5 306.9 82.9 309.5 84.3 312.2 85.7 314.8 87.2 317.4 88.7 320.0 90.3 322.6 91.8 325.2 93.5 327.8 95.2 330.4 96.9 333.0 98.6 335.6 100.4 338.3 102.3 340.9 104.2 343.5 106.2 346.1 108.2 348.7 110.2 351.3 112.3 353.9 114.5 356.5 116.7 359.1 119 361.7 121.3 364.4 123.7 367.0 126.2 369.6 128.7 blue
pline 369.6 128.7 369.6 106.2 red
pline 369.6 106.2 370.4 106.8 371.3 107.5 372.2 108.2 373.0 108.9 373.9 109.5 374.8 110.2 375.7 110.9 376.5 111.6 377.4 112.3 378.3 113.1 379.1 113.8 380.0 114.5 380.9 115.2 381.7 116 382.6 116.7 383.5 117.5 384.3 118.2 385.2 119 386.1 119.8 386.9 120.5 387.8 121.3 388.7 122.1 389.6 122.9 390.4 123.7 391.3 124.5 392.2 125.3 393.0 126.2 393.9 127 394.8 127.8 395.6 128.7 blue
pline 395.6 128.7 395.6 106.2 red
pline 291.3 56.7 294.8 57.7 298.2 58.7 301.7 59.7 305.2 60.7 308.7 61.9 312.1 63 315.6 64.2 319.1 65.4 322.6 66.7 326.1 68 329.5 69.3 333.0 70.7 336.5 72.2 340.0 73.7 343.5 75.2 346.9 76.8 350.4 78.5 353.9 80.2 357.4 82 360.8 83.8 364.3 85.7 367.8 87.7 371.3 89.8 374.8 91.9 378.2 94.1 381.7 96.3 385.2 98.7 388.7 101.1 392.2 103.6 395.6 106.2 blue
pline 369.6 106.2 369.6 88.7 hidden
dot 291.3 56.7
text 286.3 54.1 "1" right bold size=7.5
dot 291.3 75.2
text 286.3 74.6 "2" right bold size=7.5
dot 369.6 128.7
text 366.6 131.1 "3" right bold size=7.5
dot 369.6 106.2
text 365.6 102.6 "4" right bold size=7.5
dot 395.6 128.7
text 399.6 129.1 "5" left bold size=7.5
dot 395.6 106.2
text 400.6 102.6 "6" left bold size=7.5
text 422 19 "Entropy s" right size=7.4
text 281 140 "T" left size=7.4
text 346 7 "Reheating" center bold size=7.5
:::

**Intercooling**

Compression is done in two stages with an **intercooler** between them. The low-pressure compressor takes the air from 1 to 2. The intercooler cools it at constant pressure from 2 to 3, ideally back to T_{1}. The high-pressure compressor then takes it from 3 to 4.

- Work of compression is proportional to the inlet temperature, so cooling the air reduces the compressor work. The turbine work does not change, so the **net work and the work ratio increase**.
- The compressor work is least when the pressure ratio is the same in both stages: p_{i} = √(p_{1}p_{2}).
- The air enters the combustion chamber colder, so more heat must be supplied. The thermal efficiency of the simple ideal cycle therefore falls a little, unless a regenerator is also used.

**Reheating**

Expansion is done in two turbines with a second combustion chamber (**reheater**) between them. Gas expands in the first turbine from 3 to 4, is heated again at constant pressure to the maximum temperature at 5, and expands in the second turbine to 6.

- The specific volume and temperature of the gas are higher in the second expansion, so the turbine work increases. The compressor work does not change, so the **net work and the work ratio increase**.
- The turbine work is greatest when the pressure ratio is the same in both stages.
- Extra fuel is burnt in the reheater, and the exhaust leaves hotter. So the thermal efficiency falls a little unless a regenerator is used.

**Together with regeneration**

Intercooling makes T_{4} at the compressor outlet lower, and reheating makes the exhaust hotter. Both give the regenerator a larger temperature difference. So a plant with **intercooling, reheating and regeneration** has both high work output and high efficiency. With a very large number of stages the cycle approaches the **Ericsson cycle**, whose efficiency is that of the Carnot cycle.

| Method | Net work | Efficiency (alone) | Main use |
|---|---|---|---|
| Regeneration | No change | Increases | Low pressure ratios |
| Intercooling | Increases | Falls slightly | High pressure ratios |
| Reheating | Increases | Falls slightly | High pressure ratios |

## Turbojet and Turboprop Engines :: With neat sketches explain the working of a turbojet engine and compare it with turboprop and turbofan engines. [10 marks]

**Jet propulsion** uses Newton's third law. The engine takes in a mass of air, accelerates it and throws it backwards; the reaction pushes the aircraft forward. If m kg/s of air enters with velocity V_{a} and leaves with velocity V_{j}, then

**Thrust F = m(V_{j} − V_{a})** (fuel mass neglected, exit pressure equal to atmospheric)

**Turbojet engine**

:::fig Turbojet engine
type: draw
size: 460 115
poly 60 83 110 93 340 93 400 77 400 37 340 21 110 21 60 31 thin fill=grey
poly 60 61 92 57 60 53 thin fill=white
poly 118 25 162 37 162 77 118 89 thin fill=blue
text 140 54.8 "Compressor" center size=6
poly 181 29 243 29 243 85 181 85 thin fill=cream
text 212 58.9 "Combustion" center size=6.8
text 212 50.3 "chamber" center size=6.8
poly 258 37 298 25 298 89 258 77 thin fill=pink
text 278 54.6 "Turbine" center size=6.8
pline 162 57 181 57 thick
pline 243 57 258 57 thick
arrow 14 57 52 57 navy
text 30 63 "air" center size=7.2
arrow 402 57 446 57 navy
text 426 63 "hot jet" center size=7.2
text 88 73 "diffuser" center size=6.6
text 352 57 "nozzle" center size=6.8
arrow 212 107 212 86 navy
text 217 103 "fuel" left size=7.2
text 230 7 "the turbine drives only the compressor; thrust comes from the jet" center size=6.8
:::

- **Diffuser:** slows the entering air and raises its pressure (ram effect).
- **Compressor:** raises the pressure further.
- **Combustion chamber:** fuel burns at nearly constant pressure.
- **Turbine:** the gas expands just enough to drive the compressor and the accessories.
- **Nozzle:** the rest of the expansion gives a jet of high velocity and so the thrust. Fuel may also be burnt after the turbine in an **after-burner** for extra thrust at take-off.

Advantages: simple, light, good at high speed and high altitude. Disadvantages: low propulsive efficiency at low speed, high fuel consumption, noisy, small take-off thrust.

**Turboprop engine**

The turbine drives the compressor and also a **propeller** through a reduction gear. About 80 to 90% of the thrust comes from the propeller, which moves a large mass of air at low velocity. The rest comes from the jet. It is economical up to about 800 km/h.

**Turbofan engine**

A large fan at the front pushes some air through the engine core and the rest (the **bypass air**) around it. It has a higher mass flow and a lower jet velocity than the turbojet.

| Point | Turbojet | Turboprop | Turbofan |
|---|---|---|---|
| Thrust from | Hot jet | Mostly the propeller | Fan air and jet |
| Best speed | Above 900 km/h | Below 800 km/h | 700 to 1000 km/h |
| Propulsive efficiency | Low at low speed | High at low speed | Medium to high |
| Fuel consumption | High | Low | Medium |
| Noise | High | Propeller noise | Low |
| Use | Fighter aircraft | Short-range aircraft | Passenger aircraft |

## Ram Jet, Pulse Jet and Rocket Engines :: With neat sketches explain the working of the ram jet, the pulse jet and the rocket engine. List their advantages and limitations. [10 marks]

:::fig Ram jet, pulse jet and rocket
type: draw
size: 460 138
poly 40 115 90 123 160 123 205 111 205 81 160 69 90 69 40 77 thin fill=grey
poly 40 97 80 103 80 89 thin fill=white
poly 100 79 144 79 144 113 100 113 thin fill=cream
text 122 93.6 "burner" center size=6.8
arrow 10 96 36 96 navy
arrow 207 96 232 96 navy
text 24 101 "air" center size=7.2
text 222 101 "jet" center size=7.2
text 66 110 "diffuser" center size=6.4
text 182 94 "nozzle" center size=6.4
arrow 122 131 122 114 navy
text 128 126 "fuel" left size=6.6
text 122 57 "Ram jet: no moving parts" center bold size=7.4
poly 262 109 290 119 340 119 360 107 432 107 432 87 360 87 340 75 290 75 262 85 thin fill=grey
line 292 119 292 75 thick
line 286 111 292 105 thin
line 286 97 292 91 thin
arrow 238 97 260 97 navy
text 248 102 "air" center size=7.2
text 326 94 "explosion chamber" center size=6.4
text 396 94 "tail pipe" center size=6.4
arrow 434 97 454 97 navy
text 292 63 "spring-loaded flap valves" center size=6.6
text 400 57 "Pulse jet" center bold size=7.4
arrow 320 131 320 114 navy
text 326 126 "fuel" left size=6.6
poly 140 12 220 12 220 38 140 38 thin fill=pink
text 180 22.4 "fuel tank" center size=7.2
poly 260 8 320 8 320 42 260 42 thin fill=cream
text 290 26.9 "combustion" center size=6.8
text 290 18.3 "chamber" center size=6.8
poly 320 33 346 43 346 7 320 17 thin fill=grey
arrow 220 25 260 25 navy
arrow 348 25 384 25 navy
text 366 30 "jet" center size=7.2
poly 70 12 130 12 130 38 70 38 thin fill=green
text 100 22.4 "oxidiser" center size=7.2
pline 130 35 136 43 250 43 250 33 navy
arrow 250 33 260 33 navy
text 24 22 "Rocket" left bold size=7.4
:::

**Ram jet**

It has no compressor and no turbine. The forward motion of the aircraft forces air into the diffuser, where its velocity falls and its pressure rises. Fuel is sprayed and burnt in the combustion chamber with flame holders. The hot gas leaves through the nozzle at high velocity and gives thrust.

- Advantages: no moving parts, very light, cheap, high thrust per unit weight at supersonic speed.
- Limitations: **it cannot start from rest**, because it needs forward speed to compress the air. It must be launched by another engine. It is best at Mach 2 to 5 and is used in missiles.

**Pulse jet**

It is like a ram jet, but it has **spring-loaded flap valves** at the inlet of the combustion chamber. Air enters through the valves and fuel is added. A spark starts the combustion. The pressure rise closes the valves and pushes the gas out through a long tail pipe. The momentum of the leaving gas lowers the pressure in the chamber, the valves open again, and the next charge enters. The cycle repeats 40 or more times a second.

- Advantages: simple and cheap; gives some thrust even at rest.
- Limitations: very noisy, strong vibration, short valve life, low efficiency.

**Rocket engine**

A rocket carries both the **fuel and the oxidiser**, so it does not need atmospheric air. The propellants burn in a combustion chamber at high pressure and the gas expands through a convergent-divergent nozzle. All the momentum comes from the propellant, so

Thrust F = m_{p}V_{j} + (p_{e} − p_{a})A_{e}

- **Solid propellant rocket:** simple, ready to fire, but it cannot be stopped easily.
- **Liquid propellant rocket:** the thrust can be controlled and the engine restarted, but tanks, pumps and valves are needed.
- Advantages: works in space, thrust does not depend on the flight speed. Limitation: very high propellant consumption and short running time.

**Ram rocket:** a rocket placed inside a ram jet duct. The rocket gives the take-off thrust and its fuel-rich exhaust burns again with the ram air, so it works from rest to high speed.

# Module 3: Vapour Power Cycles

## Carnot Vapour Cycle and its Drawbacks :: Explain the Carnot vapour power cycle with a T-s diagram. Why is it not used as a reference cycle for steam power plants? [8 marks]

:::fig Carnot vapour cycle on a T-s diagram
type: draw
size: 460 130
arrow 130 17 348 17 navy
arrow 130 17 130 123 navy
pline 136.9 21.9 145.1 28.2 160.5 41.5 171.5 52.2 184.4 66 191.7 74.3 195.3 78.3 204.8 89.3 215.4 100.3 221.4 105.2 232.8 108.6 232.8 108.6 247.9 105.2 254.5 100.3 264.0 89.3 271.6 78.3 274.3 74.3 280.0 66 290.9 52.2 301.6 41.5 320.1 28.2 332.2 21.9 thin
pline 191.7 74.3 274.3 74.3 274.3 28.2 191.7 28.2 191.7 74.3 red
dot 191.7 74.3
text 188.7 77.7 "4" right bold size=7.5
dot 274.3 74.3
text 278.3 76.7 "1" left bold size=7.5
dot 274.3 28.2
text 279.3 20.6 "2" left bold size=7.5
dot 191.7 28.2
text 186.7 20.6 "3" right bold size=7.5
text 346 7 "Entropy s" right size=7.4
text 135 118 "Temperature T" left size=7.4
:::

**Processes**

- 1–2: dry saturated steam expands isentropically in the turbine from T_{1} to T_{2}.
- 2–3: wet steam is partly condensed at constant temperature and pressure.
- 3–4: the wet mixture is compressed isentropically until it becomes saturated liquid at the boiler pressure.
- 4–1: heat is added at constant temperature and pressure in the boiler.

**Efficiency**

q_{s} = T_{1}(s_{1} − s_{4}); q_{r} = T_{2}(s_{2} − s_{3}) and s_{1} − s_{4} = s_{2} − s_{3}

**η_{Carnot} = 1 − T_{2}/T_{1}**

It is the highest efficiency possible between the two temperatures.

**Drawbacks**

1. **Partial condensation (2–3)** must stop exactly at state 3. It is very difficult to control the quality of the mixture at the condenser outlet.
2. **Compression of wet steam (3–4)** is difficult. The compressor must handle a mixture of liquid and vapour of very large volume. The liquid drops damage the blades, and the work of compression is large, so the work ratio is low.
3. **Superheated steam cannot be used** in the cycle easily. Heat added at constant temperature in the superheat region would need a falling pressure. So the top temperature is limited to below the critical temperature, 374°C.
4. The steam at the end of expansion is very wet, and the water drops **erode the turbine blades**.
5. The low work ratio makes the plant sensitive to losses and gives a high steam consumption.

**How the Rankine cycle removes them:** the steam is condensed completely to saturated water, so a small pump does the compression. The pump work is very small because the volume of water is small. Superheating is done easily at constant pressure. So the **Rankine cycle** is taken as the reference cycle for steam plants.

## Rankine Cycle :: With a schematic diagram and a T-s diagram explain the simple Rankine cycle. Derive an expression for its thermal efficiency. Define work ratio and specific steam consumption. [10 marks]

:::fig Steam power plant and the Rankine cycle on a T-s diagram
type: draw
size: 460 133
poly 24 60 72 60 72 94 24 94 thin fill=cream
text 48 74.4 "Boiler" center size=7.2
poly 122 76 162 66 162 112 122 102 thin fill=pink
text 142 86.4 "Turbine" center size=7.2
poly 128 16 180 16 180 38 128 38 thin fill=blue
text 154 24.4 "Condenser" center size=7.2
circle 76 21 11 fill=white thin
text 76 18.8 "Pump" center size=6.2
pline 48 94 48 117 126 117 navy
arrow 126 117 126 102 navy
arrow 154 68 154 38 navy
arrow 128 21 87 21 navy
pline 65 21 48 21 navy
arrow 48 21 48 60 navy
arrow 162 89 186 89 thick
text 88 121 "1" center size=7.2
text 160 51 "2" left size=7.2
text 108 25 "3" center size=7.2
text 42 39 "4" right size=7.2
text 176 94 "work" center size=6.6
arrow 268 17 426 17 navy
arrow 268 17 268 123 navy
pline 272.9 21.9 278.8 28.2 289.8 41.5 297.6 52.2 306.8 66 312.1 74.3 314.6 78.3 321.5 89.3 329.0 100.3 333.3 105.2 341.4 108.6 341.4 108.6 352.2 105.2 356.9 100.3 363.8 89.3 369.2 78.3 371.1 74.3 375.2 66 382.9 52.2 390.6 41.5 403.8 28.2 412.4 21.9 thin
pline 312.1 74.3 371.1 74.3 372.8 78.2 377.0 90.5 380.4 102.8 380.4 28.2 278.8 28.2 279.0 30.2 278.8 29.2 289.8 42.5 297.6 53.2 306.8 67 312.1 75.3 red
dot 380.4 102.8
text 384.4 103.2 "1" left bold size=7.5
dot 380.4 28.2
text 385.4 20.6 "2" left bold size=7.5
dot 278.8 28.2
text 277.8 18.6 "3" center bold size=7.5
dot 279.0 30.7
text 275 32.1 "4" right bold size=7.5
text 424 7 "Entropy s" right size=7.4
text 273 118 "Temperature T" left size=7.4
:::

**Processes**

- 1–2: isentropic expansion of steam in the turbine
- 2–3: complete condensation at constant pressure in the condenser
- 3–4: isentropic pumping of the water to the boiler pressure
- 4–1: heat addition at constant pressure in the boiler (heating, evaporation and superheating)

**Energy equation for 1 kg of steam**

Each part is a steady flow device. Neglecting changes in kinetic and potential energy:

- Turbine: adiabatic, w_{t} = h_{1} − h_{2}
- Condenser: no work, q_{r} = h_{2} − h_{3}
- Pump: adiabatic, w_{p} = h_{4} − h_{3} = v_{3}(p_{1} − p_{2})
- Boiler: no work, q_{s} = h_{1} − h_{4}

**Thermal efficiency**

η = (w_{t} − w_{p})/q_{s}

**η = [(h_{1} − h_{2}) − (h_{4} − h_{3})]/(h_{1} − h_{4})**

The pump work is very small. If it is neglected, h_{4} ≈ h_{3} and

**η ≈ (h_{1} − h_{2})/(h_{1} − h_{3})**

**Work ratio** = net work/turbine work = (w_{t} − w_{p})/w_{t}. It is close to 1 for the Rankine cycle.

**Specific steam consumption (SSC)** is the mass of steam needed for one kilowatt hour of output:

SSC = 3600/(w_{t} − w_{p}) kg/kWh

A smaller SSC means a smaller boiler, turbine and condenser for the same power.

| Point | Carnot vapour cycle | Rankine cycle |
|---|---|---|
| Heat addition | At constant temperature | At constant pressure |
| Condensation | Partial | Complete |
| Compression | Wet steam in a compressor | Water in a small pump |
| Efficiency | Higher | Lower |
| Work ratio | Low | High |
| Practical use | Not practical | Used as the reference cycle |

## Factors Affecting the Rankine Cycle :: Explain with T-s diagrams the effect of boiler pressure, condenser pressure and superheat on the performance of the Rankine cycle. [8 marks]

The efficiency can be written as η = 1 − T_{r}/T_{m}, where T_{m} is the **mean temperature of heat addition** and T_{r} is the temperature of heat rejection. Anything that raises T_{m} or lowers T_{r} improves the efficiency.

:::fig Effect of superheat, boiler pressure and condenser pressure (shaded: extra work)
type: draw
size: 460 128
arrow 30 31 146 31 navy
arrow 30 31 30 121 navy
pline 33.6 35.1 37.8 40.4 45.7 51.5 51.3 60.4 58.0 72 61.7 78.9 63.6 82.3 68.5 91.5 73.9 100.7 77.0 104.8 82.9 107.7 82.9 107.7 90.6 104.8 94.0 100.7 98.9 91.5 102.8 82.3 104.2 78.9 107.2 72 112.7 60.4 118.3 51.5 127.8 40.4 134.0 35.1 thin
pline 61.7 78.9 104.2 78.9 104.2 40.4 37.8 40.4 37.8 41.2 45.7 52.3 51.3 61.3 58.0 72.8 61.7 79.8 red
text 144 21 "s" right size=7.4
text 35 116 "T" left size=7.4
poly 104.2 40.4 104.2 78.9 105.5 82.2 108.5 92.5 110.9 102.8 110.9 40.4 thin fill=pink
text 84 7 "Superheating" center bold size=7.4
arrow 180 31 296 31 navy
arrow 180 31 180 121 navy
pline 183.6 35.1 187.8 40.4 195.7 51.5 201.3 60.4 208.0 72 211.7 78.9 213.6 82.3 218.5 91.5 223.9 100.7 227.0 104.8 232.9 107.7 232.9 107.7 240.6 104.8 244.0 100.7 248.9 91.5 252.8 82.3 254.2 78.9 257.2 72 262.7 60.4 268.3 51.5 277.8 40.4 284.0 35.1 thin
pline 208.0 72 257.2 72 261.6 88.4 261.6 40.4 187.8 40.4 187.8 41.2 195.7 52.3 201.3 61.3 208.0 72.8 red
text 294 21 "s" right size=7.4
text 185 116 "T" left size=7.4
poly 208.0 72 218.5 91.5 248.9 91.5 248.9 72 thin fill=pink
text 234 7 "Higher boiler pressure" center bold size=7.4
arrow 330 31 446 31 navy
arrow 330 31 330 121 navy
pline 333.6 35.1 337.8 40.4 345.7 51.5 351.3 60.4 358.0 72 361.7 78.9 363.6 82.3 368.5 91.5 373.9 100.7 377.0 104.8 382.9 107.7 382.9 107.7 390.6 104.8 394.0 100.7 398.9 91.5 402.8 82.3 404.2 78.9 407.2 72 412.7 60.4 418.3 51.5 427.8 40.4 434.0 35.1 thin
pline 361.7 78.9 404.2 78.9 404.2 51.5 345.7 51.5 345.7 52.3 351.3 61.3 358.0 72.8 361.7 79.8 red
text 444 21 "s" right size=7.4
text 335 116 "T" left size=7.4
poly 345.7 51.5 404.2 51.5 404.2 40.4 337.8 40.4 thin fill=pink
text 384 7 "Lower condenser pressure" center bold size=7.4
:::

**Superheating the steam**

- The extra heat is added at a high temperature, so T_{m} and the efficiency increase.
- The work per kg increases, so the steam consumption falls.
- The steam at the turbine exit is **drier**, which protects the last blades.
- The limit is the strength of the metal at high temperature, about 600°C.

**Raising the boiler pressure**

- The boiling temperature rises, so T_{m} and the efficiency increase.
- For the same maximum temperature the exit steam becomes **wetter**. The dryness fraction should not fall below about 0.88. Reheating is used to correct this.
- The efficiency rises up to about 160 to 170 bar and then changes little. High pressure also needs thicker drums and pipes.

**Lowering the condenser pressure**

- The temperature of heat rejection T_{r} falls. More work is obtained and the efficiency increases.
- The limit is the temperature of the cooling water. If the water is at 25°C the condenser works at about 35 to 40°C, that is 0.06 to 0.08 bar.
- The steam at the exit becomes wetter, and air may leak into the condenser because it is below atmospheric pressure.

| Change | Efficiency | Dryness at exit | Limit |
|---|---|---|---|
| Superheat | Increases | Increases | Metal temperature |
| Higher boiler pressure | Increases | Decreases | Wetness, cost of the boiler |
| Lower condenser pressure | Increases | Decreases | Cooling water temperature |

## Problem on the Rankine Cycle :: Steam at 30 bar and 350°C is supplied to a turbine and exhausts to a condenser at 0.1 bar. Find for the ideal Rankine cycle the dryness fraction at exit, the net work, the efficiency and the specific steam consumption. Find the efficiency and steam consumption again if the turbine and pump efficiencies are 85% and 80%. [12 marks]

**From the steam tables**

- At 30 bar, 350°C: h_{1} = 3116.1 kJ/kg, s_{1} = 6.7450 kJ/kg K
- At 0.1 bar: h_{f} = 191.81, h_{fg} = 2392.1 kJ/kg; s_{f} = 0.6492, s_{fg} = 7.4996 kJ/kg K; v_{f} = 0.00101 m³/kg

(T-s diagram as for the simple Rankine cycle, with state 1 superheated.)

**State 2:** s_{2} = s_{1}

6.7450 = 0.6492 + x_{2} × 7.4996, so **x_{2} = 0.813**

h_{2} = 191.81 + 0.8128 × 2392.1 = 2136.1 kJ/kg

**State 3:** h_{3} = 191.81 kJ/kg

**State 4:** w_{p} = v_{f}(p_{1} − p_{2}) = 0.00101(3000 − 10) = 3.02 kJ/kg; h_{4} = 194.83 kJ/kg

**Ideal cycle**

w_{t} = 3116.1 − 2136.1 = 980.0 kJ/kg

**Net work** = 980.0 − 3.0 = **976.9 kJ/kg**

q_{s} = 3116.1 − 194.8 = 2921.3 kJ/kg

**Efficiency** = 976.9/2921.3 = **33.4%**

**SSC** = 3600/976.9 = **3.69 kg/kWh**

**With turbine efficiency 85% and pump efficiency 80%**

Actual turbine work = 0.85 × 980.0 = 833.0 kJ/kg

Actual pump work = 3.02/0.80 = 3.77 kJ/kg

Net work = 833.0 − 3.8 = 829.2 kJ/kg

q_{s} = 3116.1 − (191.81 + 3.77) = 2920.5 kJ/kg

**Efficiency** = 829.2/2920.5 = **28.4%**

**SSC** = 3600/829.2 = **4.34 kg/kWh**

The exhaust enthalpy is now 3116.1 − 833.0 = 2283.1 kJ/kg, so the exit steam is drier: x = (2283.1 − 191.81)/2392.1 = 0.874.

## Actual Vapour Power Cycle :: Explain with a T-s diagram how the actual vapour power cycle differs from the ideal Rankine cycle. Define the isentropic efficiencies of the turbine and the pump. [8 marks]

:::fig Ideal (dashed) and actual expansion and compression
type: draw
size: 460 128
arrow 130 17 348 17 navy
arrow 130 17 130 121 navy
pline 136.9 21.8 145.1 28 160.5 41 171.5 51.5 184.4 65 191.7 73.1 195.3 77.1 204.8 87.8 215.4 98.6 221.4 103.4 232.8 106.8 232.8 106.8 247.9 103.4 254.5 98.6 264.0 87.8 271.6 77.1 274.3 73.1 280.0 65 290.9 51.5 301.6 41 320.1 28 332.2 21.8 thin
pline 191.7 73.1 274.3 73.1 276.8 77 282.6 89 287.4 101 blue
pline 287.4 101 287.4 28 hidden
pline 287.4 101 298.1 28 red
pline 298.1 28 145.1 28 blue
pline 145.1 28 149.8 33.8 red
pline 160.5 42 171.5 52.4 184.4 66 191.7 74.1 blue
dot 287.4 101
text 291.4 101.4 "1" left bold size=7.5
dot 287.4 28
text 282.4 31.4 "2s" right bold size=7.5
dot 298.1 28
text 302.1 19.4 "2" left bold size=7.5
dot 145.1 28
text 144.1 18.4 "3" center bold size=7.5
dot 149.8 33.8
text 144.8 36.2 "4" right bold size=7.5
text 346 7 "Entropy s" right size=7.4
text 135 116 "Temperature T" left size=7.4
:::

The ideal Rankine cycle has no friction, no pressure drop and no heat loss. A real plant differs in these ways.

**Turbine losses**

Friction between the steam and the blades and leakage past the blade tips increase the entropy of the steam. The expansion ends at 2 instead of 2s, so less work is obtained.

**Turbine efficiency η_{t} = actual work/isentropic work = (h_{1} − h_{2})/(h_{1} − h_{2s})**

It is usually 80 to 90%. The exhaust steam is drier than in the ideal case.

**Pump losses**

Friction in the pump makes the actual work larger than the isentropic work.

**Pump efficiency η_{p} = isentropic work/actual work = (h_{4s} − h_{3})/(h_{4} − h_{3})**

The effect on the plant is small because pump work is small.

**Piping losses**

- Friction in the steam pipe between the boiler and the turbine causes a pressure drop. The enthalpy stays the same but the entropy rises, so less work can be obtained.
- Heat lost from the pipe to the surroundings lowers both the enthalpy and the entropy. Good lagging reduces it.

**Boiler losses**

There is a pressure drop in the boiler tubes, so the water must enter at a pressure higher than that of the steam leaving. The feed pump therefore does more work.

**Condenser losses**

The condensate is cooled a little below the saturation temperature (sub-cooling), so more heat must be added in the boiler. There is also a small pressure drop, and air leaks in.

**Result**

The net work and efficiency are lower and the steam consumption is higher than in the ideal cycle. **Efficiency ratio (relative efficiency)** = thermal efficiency of the actual cycle/Rankine efficiency.

## Regenerative Cycle :: With a schematic and a T-s diagram explain the regenerative vapour power cycle with one open feed water heater and derive its efficiency. Steam enters a turbine at 40 bar, 400°C; some is bled at 4 bar for the heater; the condenser is at 0.1 bar. Find the mass of steam bled and the cycle efficiency. [14 marks]

:::fig Regenerative cycle with one open feed water heater
type: draw
size: 460 156
poly 12 73 56 73 56 107 12 107 thin fill=cream
text 34 87.4 "Boiler" center size=7.2
poly 134 93 182 82 182 130 134 119 thin fill=pink
text 158 103.4 "Turbine" center size=7.2
poly 145 30 195 30 195 50 145 50 thin fill=blue
text 170 37.4 "Condenser" center size=7.2
poly 86 27 122 27 122 53 86 53 thin fill=green
text 104 42 "Open" center size=6.4
text 104 33.4 "heater" center size=6.4
circle 138 16 9 fill=white thin
text 138 13.8 "P1" center size=6.2
circle 62 40 9 fill=white thin
text 62 37.8 "P2" center size=6.2
pline 34 107 34 140 140 140 navy
arrow 140 140 140 120 navy
arrow 174 81 174 50 navy
pline 170 30 170 16 navy
arrow 170 16 147 16 navy
pline 129 16 104 16 navy
arrow 104 16 104 27 navy
arrow 86 40 71 40 navy
pline 53 40 34 40 navy
arrow 34 40 34 73 navy
pline 154 91 154 66 104 66 navy
arrow 104 66 104 53 navy
text 86 144 "1" center size=7.2
text 150 76 "2, m kg" right size=6.8
text 180 66 "3" left size=7.2
text 162 22 "4" center size=7.2
text 116 20 "5" center size=7.2
text 79 44 "6" center size=7.2
text 28 56 "7" right size=7.2
arrow 182 106 202 106 thick
arrow 268 26 426 26 navy
arrow 268 26 268 146 navy
pline 272.9 31.1 278.8 37.7 289.8 51.5 297.6 62.6 306.8 76.9 312.1 85.5 314.6 89.7 321.5 101.1 329.0 112.5 333.3 117.6 341.4 121.2 341.4 121.2 352.2 117.6 356.9 112.5 363.8 101.1 369.2 89.7 371.1 85.5 375.2 76.9 382.9 62.6 390.6 51.5 403.8 37.7 412.4 31.1 thin
pline 314.6 89.7 369.2 89.7 374.1 102.4 377.7 115.1 380.9 127.8 380.9 37.7 278.8 37.7 279.0 40.3 278.8 38.7 289.8 52.5 297.6 63.6 298.0 64.7 306.8 77.9 312.1 86.6 314.6 90.7 red
pline 380.9 62.6 297.6 62.6 blue
dot 380.9 127.8
text 384.9 128.2 "1" left bold size=7.5
dot 380.9 62.6
text 385.9 63 "2" left bold size=7.5
dot 380.9 37.7
text 385.9 30.1 "3" left bold size=7.5
dot 278.8 37.7
text 277.8 28.1 "4" center bold size=7.5
dot 279.0 40.3
text 275 42.7 "5" right bold size=7.5
dot 297.6 62.6
text 302.6 54 "6" left bold size=7.5
dot 298.0 65.7
text 293 67.1 "7" right bold size=7.5
text 424 16 "Entropy s" right size=7.4
text 273 141 "Temperature T" left size=7.4
:::

**Principle**

In the simple cycle the cold feed water is heated in the boiler, which lowers the mean temperature of heat addition. In the regenerative cycle some steam is **bled** from the turbine and mixed with the feed water in an open heater. The water enters the boiler hot (state 7 instead of 5), so the mean temperature of heat addition and the efficiency rise. The work per kg falls because the bled steam does not expand fully.

**Derivation (1 kg of steam entering the turbine, m kg bled)**

Energy balance of the heater: m h_{2} + (1 − m) h_{5} = h_{6}

**m = (h_{6} − h_{5})/(h_{2} − h_{5})**

w_{t} = (h_{1} − h_{2}) + (1 − m)(h_{2} − h_{3})

w_{p} = (1 − m)(h_{5} − h_{4}) + (h_{7} − h_{6})

q_{s} = h_{1} − h_{7}

**η = (w_{t} − w_{p})/(h_{1} − h_{7})**

**Data from the steam tables**

| State | h_{f} | h_{fg} | s_{f} | s_{fg} | v_{f} |
|---|---|---|---|---|---|
| 4 bar | 604.66 | 2133.4 | 1.7765 | 5.1191 | 0.001084 |
| 0.1 bar | 191.81 | 2392.1 | 0.6492 | 7.4996 | 0.00101 |

At 40 bar, 400°C: h_{1} = 3214.5 kJ/kg, s_{1} = 6.7714 kJ/kg K

**Solution**

x_{2} = (6.7714 − 1.7765)/5.1191 = 0.9757; h_{2} = 604.66 + 0.9757 × 2133.4 = 2686.3 kJ/kg

x_{3} = (6.7714 − 0.6492)/7.4996 = 0.8163; h_{3} = 191.81 + 0.8163 × 2392.1 = 2144.6 kJ/kg

h_{4} = 191.81; h_{5} = 191.81 + 0.00101(400 − 10) = 192.20 kJ/kg

h_{6} = 604.66; h_{7} = 604.66 + 0.001084(4000 − 400) = 608.56 kJ/kg

m = (604.66 − 192.20)/(2686.3 − 192.20) = **0.165 kg per kg of steam**

w_{t} = (3214.5 − 2686.3) + (1 − 0.1654)(2686.3 − 2144.6) = 980.3 kJ/kg

w_{p} = 0.8346 × 0.39 + 3.90 = 4.2 kJ/kg

q_{s} = 3214.5 − 608.56 = 2605.9 kJ/kg

**η = (980.3 − 4.2)/2605.9 = 37.5%**

Without bleeding the efficiency would be (1069.9 − 4.0)/3018.7 = 35.3%, so regeneration raises it by about 2 points.

## Reheat Cycle :: Explain the reheat Rankine cycle with a schematic and a T-s diagram. Steam at 80 bar, 500°C expands in the high-pressure turbine to 10 bar, is reheated to 400°C and expands to 0.1 bar. Find the dryness fraction at exit, the efficiency and the steam rate. [12 marks]

:::fig Reheat cycle: plant and T-s diagram
type: draw
size: 460 149
poly 12 57 56 57 56 97 12 97 thin fill=cream
text 34 78.9 "Boiler and" center size=6.6
text 34 70.3 "reheater" center size=6.6
poly 97 87 127 80 127 114 97 107 thin fill=pink
text 112 94.4 "HP" center size=7.2
poly 148 84 184 74 184 120 148 110 thin fill=pink
text 166 94.4 "LP" center size=7.2
poly 149 21 199 21 199 41 149 41 thin fill=blue
text 174 28.4 "Condenser" center size=7.2
circle 92 25 11 fill=white thin
text 92 22.8 "Pump" center size=6.2
pline 127 97 148 97 thick
pline 24 97 24 133 100 133 navy
arrow 100 133 100 107 navy
pline 122 81 122 69 navy
arrow 122 69 56 69 navy
pline 56 83 84 83 84 123 152 123 navy
arrow 152 123 152 110 navy
arrow 178 75 178 41 navy
arrow 149 25 103 25 navy
pline 81 25 34 25 navy
arrow 34 25 34 57 navy
text 60 137 "1" center size=7.2
text 98 72 "2" center size=7.2
text 118 126 "3" center size=7.2
text 184 57 "4" left size=7.2
text 126 29 "5" center size=7.2
text 56 29 "6" center size=7.2
arrow 184 97 202 97 thick
arrow 268 17 426 17 navy
arrow 268 17 268 137 navy
pline 272.9 21 278.8 26.2 289.8 37 297.6 45.7 306.8 57 312.1 63.8 314.6 67.1 321.5 76 329.0 85 333.3 89 341.4 91.8 341.4 91.8 352.2 89 356.9 85 363.8 76 369.2 67.1 371.1 63.8 375.2 57 382.9 45.7 390.6 37 403.8 26.2 412.4 21 thin
pline 321.5 76 363.8 76 364.6 77 370.2 87 374.1 97 377.3 107 380.1 117 380.1 58.3 383.4 67 386.7 77 392.4 97 392.4 26.2 278.8 26.2 279.0 28.2 278.8 27 289.8 37.8 297.6 46.5 306.8 57.8 312.1 64.6 314.6 67.9 321.5 76.8 red
dot 380.1 117
text 376.1 118.4 "1" right bold size=7.5
dot 380.1 58.3
text 375.1 57.7 "2" right bold size=7.5
dot 392.4 97
text 397.4 97.4 "3" left bold size=7.5
dot 392.4 26.2
text 396.4 17.6 "4" left bold size=7.5
dot 278.8 26.2
text 277.8 16.6 "5" center bold size=7.5
dot 279.0 28.2
text 275 30.6 "6" right bold size=7.5
text 424 7 "Entropy s" right size=7.4
text 273 132 "Temperature T" left size=7.4
:::

**Working**

Steam expands in the high-pressure (HP) turbine to a middle pressure. It returns to the boiler, where the **reheater** heats it at constant pressure, and then expands in the low-pressure (LP) turbine to the condenser pressure.

**Advantages:** the exit steam is drier, so blade erosion is less; the work per kg increases, so the steam consumption falls; high boiler pressures can be used. The efficiency rises a little if the reheat pressure is chosen well (about 20 to 25% of the boiler pressure). **Disadvantage:** extra pipes, reheater and cost.

**Efficiency**

w_{t} = (h_{1} − h_{2}) + (h_{3} − h_{4}); w_{p} = h_{6} − h_{5}

q_{s} = (h_{1} − h_{6}) + (h_{3} − h_{2})

**η = [(h_{1} − h_{2}) + (h_{3} − h_{4}) − (h_{6} − h_{5})]/[(h_{1} − h_{6}) + (h_{3} − h_{2})]**

**Data from the steam tables**

- 80 bar, 500°C: h_{1} = 3399.5, s_{1} = 6.7266
- 10 bar, 200°C: h = 2828.3, s = 6.6956; 10 bar, 250°C: h = 2943.1, s = 6.9265
- 10 bar, 400°C: h_{3} = 3264.5, s_{3} = 7.4670
- 0.1 bar: h_{f} = 191.81, h_{fg} = 2392.1, s_{f} = 0.6492, s_{fg} = 7.4996, v_{f} = 0.00101

**Solution**

State 2 (s_{2} = 6.7266, 10 bar, slightly superheated). By interpolation

h_{2} = 2828.3 + [(6.7266 − 6.6956)/(6.9265 − 6.6956)](2943.1 − 2828.3) = 2843.7 kJ/kg

State 4: x_{4} = (7.4670 − 0.6492)/7.4996 = **0.909**; h_{4} = 191.81 + 0.9091 × 2392.1 = 2366.4 kJ/kg

w_{p} = 0.00101(8000 − 10) = 8.07 kJ/kg; h_{6} = 199.88 kJ/kg

w_{t} = (3399.5 − 2843.7) + (3264.5 − 2366.4) = 555.8 + 898.1 = 1453.8 kJ/kg

q_{s} = (3399.5 − 199.9) + (3264.5 − 2843.7) = 3199.6 + 420.8 = 3620.4 kJ/kg

**η = (1453.8 − 8.1)/3620.4 = 39.9%**

**Steam rate** = 3600/1445.8 = **2.49 kg/kWh**

Without reheat the exit dryness would be only 0.810 and the efficiency 39.4%.

# Module 4: Refrigeration, Psychrometry and Air-Conditioning

## Vapour Compression Refrigeration System :: With a neat sketch, p-h and T-s diagrams explain the vapour compression refrigeration cycle. Derive the expression for COP. Define refrigerating effect and ton of refrigeration. [10 marks]

:::fig Vapour compression system: plant, p-h diagram and T-s diagram
type: draw
size: 460 143
poly 39 107 101 107 101 127 39 127 thin fill=pink
text 70 114.4 "Condenser" center size=7.2
poly 39 15 101 15 101 35 39 35 thin fill=blue
text 70 22.4 "Evaporator" center size=7.2
poly 109 61 139 54 139 88 109 81 thin fill=cream
text 124 68.6 "Comp." center size=6.6
poly 10 77 26 65 26 77 10 65 thin fill=green
pline 101 25 124 25 navy
arrow 124 25 124 57 navy
pline 124 85 124 117 navy
arrow 124 117 102 117 navy
pline 39 117 18 117 navy
arrow 18 117 18 78 navy
pline 18 64 18 25 navy
arrow 18 25 38 25 navy
text 130 39 "1" left size=7.2
text 130 99 "2" left size=7.2
text 12 99 "3" right size=7.2
text 12 43 "4" right size=7.2
text 32 69 "Exp. valve" left size=6.6
text 70 131 "heat rejected" center size=6.6
text 70 7 "heat from the cold space" center size=6.6
arrow 182 25 302 25 navy
arrow 182 25 182 129 navy
pline 182.0 27.4 195.3 41 205.1 61 215.2 89 227.5 109.8 241.5 116.2 257.2 113 269.5 106.6 275.4 89 271.6 61 267.4 41 264.6 27.4 thin
pline 267.6 41 277.7 89 215.4 89 215.4 41 267.6 41 red
dot 267.6 41
text 272.6 35.4 "1" left bold size=7.5
dot 277.7 89
text 282.7 89.4 "2" left bold size=7.5
dot 215.4 89
text 210.4 89.4 "3" right bold size=7.5
dot 215.4 41
text 212.4 32.4 "4" right bold size=7.5
text 300 15 "Enthalpy h" right size=7.4
text 187 124 "Pressure p" left size=7.4
arrow 334 25 446 25 navy
arrow 334 25 334 129 navy
pline 338.5 31.1 348.0 55.5 366.0 91.6 379.2 106.2 393.7 111.4 406.3 107.9 417.0 91.6 418.8 55.5 421.3 31.1 thin
pline 418.8 55.5 418.8 96.6 417.1 91.6 366.0 91.6 367.9 55.5 418.8 55.5 red
dot 418.8 55.5
text 423.8 49.9 "1" left bold size=7.5
dot 418.8 96.6
text 423.8 97 "2" left bold size=7.5
dot 366.0 91.6
text 361 92 "3" right bold size=7.5
dot 367.9 55.5
text 364.9 46.9 "4" right bold size=7.5
text 444 15 "Entropy s" right size=7.4
text 339 124 "T" left size=7.4
:::

**Working**

- **Compressor (1–2):** takes in low-pressure dry vapour from the evaporator and compresses it isentropically to the condenser pressure. The vapour becomes superheated.
- **Condenser (2–3):** the vapour gives heat to air or cooling water at constant pressure and becomes saturated liquid.
- **Expansion valve (3–4):** the liquid is throttled to the evaporator pressure. The enthalpy stays the same (h_{3} = h_{4}), the temperature falls and part of the liquid flashes into vapour.
- **Evaporator (4–1):** the cold liquid takes heat from the space to be cooled and evaporates at constant pressure and temperature.

**Performance per kg of refrigerant**

Refrigerating effect = h_{1} − h_{4}

Compressor work = h_{2} − h_{1}

Heat rejected in the condenser = h_{2} − h_{3}

**COP = refrigerating effect/work input = (h_{1} − h_{4})/(h_{2} − h_{1})**

**Definitions**

- **Refrigerating effect:** the heat removed from the cold space per kg of refrigerant, in kJ/kg.
- **Ton of refrigeration (TR):** the rate of heat removal needed to freeze one ton of water at 0°C into ice at 0°C in 24 hours. **1 TR = 211 kJ/min = 3.517 kW.**
- Mass flow of refrigerant m = capacity/(h_{1} − h_{4}); power = m(h_{2} − h_{1}).

**Effect of working conditions**

- **Sub-cooling** the liquid before the valve increases the refrigerating effect and the COP.
- **Superheating** the suction vapour protects the compressor from liquid.
- A lower evaporator pressure or a higher condenser pressure reduces the COP.

**Advantages:** high COP, compact, large range of temperature. **Disadvantages:** the compressor has moving parts and uses costly electrical energy; leakage of refrigerant is a problem.

## Problem on Vapour Compression :: A 5 TR refrigerator uses R134a between an evaporator pressure of 2 bar and a condenser pressure of 8 bar. The vapour is dry saturated at the compressor inlet, the compression is isentropic and the liquid leaves the condenser saturated. Find the COP, the mass flow rate, the power input and the heat rejected in the condenser. [10 marks]

| Pressure and state | h (kJ/kg) | s (kJ/kg K) | v (m³/kg) |
|---|---|---|---|
| 2 bar, dry saturated (−10.1°C) | 244.46 | 0.9377 | 0.0999 |
| 8 bar, saturated liquid (31.3°C) | 95.47 | – | – |
| 8 bar, dry saturated (31.3°C) | 267.29 | 0.9184 | – |
| 8 bar, superheated to 40°C | 276.45 | 0.9480 | – |

**State 1:** h_{1} = 244.46 kJ/kg, s_{1} = 0.9377 kJ/kg K

**State 2:** s_{2} = s_{1} = 0.9377, which is more than 0.9184, so the vapour is superheated. By interpolation at 8 bar

(h_{2} − 267.29)/(276.45 − 267.29) = (0.9377 − 0.9184)/(0.9480 − 0.9184) = 0.653

**h_{2} = 273.3 kJ/kg**, and T_{2} = 31.3 + 0.653 × 8.7 = 37°C

**States 3 and 4:** h_{4} = h_{3} = 95.47 kJ/kg

**COP**

Refrigerating effect = h_{1} − h_{4} = 244.46 − 95.47 = 148.99 kJ/kg

Work = h_{2} − h_{1} = 273.28 − 244.46 = 28.82 kJ/kg

**COP = 148.99/28.82 = 5.17**

**Mass flow rate**

Capacity = 5 × 3.517 = 17.585 kW

m = 17.585/148.99 = 0.118 kg/s = **7.08 kg/min**

**Power input** = 0.118 × 28.82 = **3.40 kW**

**Heat rejected** = m(h_{2} − h_{3}) = 0.118(273.28 − 95.47) = **20.99 kW**

Check: 17.585 + 3.40 = 20.99 kW.

**Volume to be handled by the compressor** = 0.118 × 0.0999 × 60 = 0.707 m³/min

**Carnot COP** between the same temperatures = 263.1/(304.5 − 263.1) = 6.35, so the relative COP is 5.17/6.35 = 81%.

## Vapour Absorption Refrigeration System :: With a neat sketch explain the working of an ammonia-water vapour absorption refrigeration system. Compare it with the vapour compression system. [10 marks]

:::fig Practical ammonia-water vapour absorption system
type: draw
size: 460 179
poly 29 139 91 139 91 159 29 159 thin fill=pink
text 60 146.4 "Condenser" center size=7.2
poly 29 25 91 25 91 45 29 45 thin fill=blue
text 60 32.4 "Evaporator" center size=7.2
poly 7 99 21 87 21 99 7 87 thin fill=green
poly 145 139 207 139 207 159 145 159 thin fill=cream
text 176 151 "Rectifier and" center size=6.4
text 176 142.4 "analyser" center size=6.4
poly 252 137 328 137 328 161 252 161 thin fill=pink
text 290 146.4 "Generator" center size=7.2
poly 252 23 328 23 328 47 252 47 thin fill=blue
text 290 32.4 "Absorber" center size=7.2
poly 238 83 302 83 302 103 238 103 thin fill=green
text 270 90.6 "Heat exchanger" center size=6.6
circle 352 67 10 fill=white thin
text 352 64.8 "Pump" center size=6
arrow 252 155 208 155 navy
arrow 145 149 92 149 navy
pline 29 149 14 149 navy
arrow 14 149 14 100 navy
pline 14 86 14 35 navy
arrow 14 35 28 35 navy
arrow 92 35 251 35 navy
pline 329 35 352 35 navy
arrow 352 35 352 56 navy
pline 352 78 352 93 navy
arrow 352 93 303 93 navy
arrow 282 104 282 136 navy
arrow 262 136 262 104 navy
arrow 262 82 262 48 navy
text 172 40 "low-pressure ammonia vapour" center size=6.8
text 120 155 "NH₃ vapour" center size=6.8
text 26 91 "Expansion valve" left size=6.8
text 359 89 "strong solution" left size=6.8
text 256 63 "weak solution" right size=6.8
arrow 370 149 330 149 red
text 374 147 "heat supplied" left size=6.8
arrow 329 25 372 25 navy
text 376 23 "heat to cooling water" left size=6.8
arrow 60 7 60 24 red
text 66 11 "heat from the cold space" left size=6.8
arrow 60 160 60 173 navy
text 66 167 "heat rejected" left size=6.8
:::

**Principle**

The compressor of the vapour compression system is replaced by an **absorber, a pump, a generator** and a heat exchanger. Cold water absorbs a large amount of ammonia vapour, and heating the solution drives the ammonia out. So heat is used instead of mechanical work. Ammonia is the refrigerant and water is the absorbent.

**Working**

1. **Evaporator:** liquid ammonia at low pressure takes heat from the cold space and becomes vapour.
2. **Absorber:** the vapour is absorbed by the weak solution. Heat is released, and cooling water removes it, because cold water absorbs more ammonia. A strong solution forms.
3. **Pump:** raises the strong solution to the condenser pressure. It needs very little work because it handles a liquid.
4. **Heat exchanger:** the hot weak solution from the generator heats the strong solution. This saves heat in the generator and cooling in the absorber.
5. **Generator:** heat from steam, gas, solar energy or waste heat drives ammonia vapour out of the solution. The weak solution goes back to the absorber through a pressure reducing valve.
6. **Analyser and rectifier:** remove the water vapour carried with the ammonia. Otherwise the water would freeze in the expansion valve.
7. **Condenser and expansion valve:** the ammonia vapour is condensed and throttled to the evaporator pressure, as in the compression system.

**COP = heat absorbed in the evaporator/(heat supplied in the generator + pump work)**

| Point | Vapour compression | Vapour absorption |
|---|---|---|
| Energy used | Mechanical or electrical work | Heat (low grade) |
| Moving parts | Compressor, so wear and noise | Only a small pump; quiet |
| COP | High, 3 to 5 | Low, 0.3 to 0.8 |
| At part load | COP falls quickly | COP changes little |
| Capacity | Small to large, usually below 1000 TR | Good for large capacity |
| Refrigerant leakage | More likely | Less |
| Best use | Homes and general use | Where waste heat or steam is available |

## Refrigerants :: What is a refrigerant? List the desirable properties of a good refrigerant. Write a note on common and alternate refrigerants. [8 marks]

A **refrigerant** is the working fluid of a refrigerating system. It absorbs heat in the evaporator at low temperature and gives it out in the condenser at high temperature.

**Desirable thermodynamic properties**

- **Low boiling point** at atmospheric pressure, so that low temperatures are reached without a vacuum
- **Evaporator pressure slightly above atmospheric**, so that air and moisture do not leak in
- **Moderate condenser pressure**, so that light parts can be used
- **High latent heat** of vaporisation, which gives a large refrigerating effect and a small mass flow
- **Low specific volume** of the vapour, so that the compressor is small
- Low freezing point and high critical temperature
- High COP

**Desirable chemical and safety properties**

- Not toxic, not flammable and not explosive
- Chemically stable; does not attack metals or oil
- Does not harm food

**Other properties**

- High thermal conductivity and low viscosity
- Mixes well with the lubricating oil
- Leaks can be found easily
- Low cost and easily available
- **Zero ozone depletion potential (ODP)** and low global warming potential (GWP)

**Common refrigerants**

| Refrigerant | Boiling point | Use and remarks |
|---|---|---|
| Ammonia (R717) | −33°C | Ice plants and cold storage; high latent heat, but toxic and attacks copper |
| R12 | −30°C | Old domestic refrigerators; banned because it harms the ozone layer |
| R22 | −41°C | Air conditioners; being phased out |
| R134a | −26°C | Domestic refrigerators and car air conditioners; ODP zero |
| Carbon dioxide (R744) | −78°C (sublimes) | Ships and transport; safe, but works at very high pressure |

**Alternate refrigerants**

Chlorofluorocarbons (CFC) release chlorine, which destroys the ozone layer. The **Montreal Protocol (1987)** therefore stopped their use. Substitutes are:

- **R134a** in place of R12
- **R410A** and **R32** in place of R22
- Natural refrigerants: ammonia, carbon dioxide, propane (R290) and isobutane (R600a). R600a is now common in home refrigerators.
- **R1234yf** in cars, with a very low GWP

## Psychrometric Processes :: Define dry bulb, wet bulb and dew point temperatures, specific humidity and relative humidity. Explain the psychrometric processes on a chart. [10 marks]

**Definitions**

- **Dry bulb temperature (DBT):** the temperature shown by an ordinary thermometer.
- **Wet bulb temperature (WBT):** the temperature shown by a thermometer whose bulb is covered with a wet cloth in moving air.
- **Dew point temperature (DPT):** the temperature at which water vapour begins to condense when air is cooled at constant pressure.
- **Specific humidity:** the mass of water vapour per kg of dry air, ω = 0.622 p_{v}/(p − p_{v}).
- **Relative humidity:** φ = p_{v}/p_{s}, the vapour pressure divided by the saturation pressure at the same temperature.
- **Enthalpy of moist air:** h = 1.005t + ω(2500 + 1.88t) kJ/kg of dry air.

:::fig Air-conditioning processes on the psychrometric chart, all starting from the state O
type: draw
size: 460 163.6
arrow 70 17 378 17 navy
arrow 370 17 370 155 navy
pline 70.0 53.1 77.5 55.6 85.0 58.3 92.5 61.2 100.0 64.3 107.5 67.6 115.0 71 122.5 74.7 130.0 78.6 137.5 82.7 145.0 87.1 152.5 91.7 160.0 96.6 167.5 101.8 175.0 107.3 182.5 113.1 190.0 119.3 197.5 125.8 205.0 132.7 212.5 139.9 220.0 147.6 navy
text 217 151.6 "100% RH" right size=6.6
pline 70.0 38.5 77.5 40.1 85.0 41.7 92.5 43.4 100.0 45.2 107.5 47.1 115.0 49.2 122.5 51.4 130.0 53.7 137.5 56.1 145.0 58.7 152.5 61.4 160.0 64.3 167.5 67.4 175.0 70.6 182.5 74 190.0 77.6 197.5 81.4 205.0 85.5 212.5 89.7 220.0 94.2 227.5 98.9 235.0 103.9 242.5 109.2 250.0 114.7 257.5 120.5 265.0 126.7 272.5 133.1 280.0 140 287.5 147.2 cons
text 287.5 151.2 "60% RH" center size=6.6
pline 70.0 27.7 77.5 28.5 85.0 29.3 92.5 30.1 100.0 31 107.5 32 115.0 33 122.5 34.1 130.0 35.2 137.5 36.4 145.0 37.7 152.5 39.1 160.0 40.5 167.5 42 175.0 43.6 182.5 45.3 190.0 47 197.5 48.9 205.0 50.9 212.5 53 220.0 55.2 227.5 57.5 235.0 59.9 242.5 62.5 250.0 65.1 257.5 68 265.0 71 272.5 74.1 280.0 77.4 287.5 80.8 295.0 84.5 302.5 88.3 310.0 92.3 317.5 96.5 325.0 100.9 332.5 105.5 340.0 110.4 347.5 115.5 355.0 120.8 362.5 126.4 370.0 132.3 cons
text 370 136.3 "30% RH" center size=6.6
text 220 7 "Dry bulb temperature (°C)" center size=7.2
text 375 149 "Humidity" left size=6.8
arrow 197.5 73.9 280 73.9 red
text 284 70.9 "sensible heating" left size=6.8
arrow 197.5 73.9 127 73.9 red
text 131 76.9 "sensible cooling" left size=6.8
arrow 197.5 73.9 197.5 111.8 red
text 197.5 115.8 "humidification" center size=6.8
arrow 197.5 73.9 197.5 36 red
text 197.5 27 "dehumidification" center size=6.8
arrow 197.5 73.9 265 109.1 red
text 269 109.1 "heating and humidification" left size=6.8
arrow 197.5 73.9 122.5 45.2 red
text 124.5 36.2 "cooling and dehumidification" center size=6.8
arrow 197.5 73.9 142 89.6 red
text 138 97.6 "evaporative cooling" right size=6.8
arrow 197.5 73.9 253.8 56.5 red
text 257.8 52.5 "chemical dehumidification" left size=6.8
dot 197.5 73.9
text 201.5 64.9 "O" left bold size=8
:::

**Processes**

1. **Sensible heating:** air passes over a hot coil. DBT rises, ω stays the same and the relative humidity falls. Heat added q = h_{2} − h_{1}. The process line is horizontal.
2. **Sensible cooling:** air passes over a coil whose temperature is above the dew point. DBT falls at constant ω and the relative humidity rises.
3. **Humidification and dehumidification:** moisture is added or removed at constant DBT. The line is vertical.
4. **Cooling and dehumidification:** the coil temperature is **below the dew point**, so moisture condenses. This is used in summer air-conditioning.
5. **Heating and humidification:** air passes through hot water spray or steam is added. DBT and ω both rise. This is used in winter.
6. **Evaporative (adiabatic) cooling:** air passes through a spray of recirculated water. Water takes latent heat from the air, so DBT falls and ω rises at constant wet bulb temperature. This is the desert cooler.
7. **Chemical dehumidification:** air passes over silica gel. ω falls and DBT rises.

**Bypass factor of a coil:** the fraction of air that passes without touching the coil. For a coil surface at t_{s}, **BF = (t_{2} − t_{s})/(t_{1} − t_{s})**, and the coil efficiency is 1 − BF.

## Winter and Summer Air-Conditioning Systems :: With a neat sketch explain the winter air-conditioning system and show the processes on a psychrometric chart. How does a summer system differ? [10 marks]

**Air-conditioning** controls the temperature, humidity, purity and motion of the air in a space at the same time. Human comfort needs about 22 to 25°C DBT and 50 to 60% relative humidity.

:::fig Winter air-conditioning system and its processes on the psychrometric chart
type: draw
size: 460 128.6
poly 6 81 214 81 214 45 6 45 thin fill=grey
poly 24 46 36 46 36 80 24 80 thin fill=white
poly 56 46 76 46 76 80 56 80 thin fill=pink
poly 99 46 133 46 133 80 99 80 thin fill=blue
poly 150 46 170 46 170 80 150 80 thin fill=pink
circle 194 63 11 fill=white thin
text 194 60.8 "Fan" center size=6.2
arrow 0 63 20 63 navy
text 30 87 "filter" center size=6.8
text 66 87 "preheater" center size=6.8
text 116 87 "air washer" center size=6.8
text 162 87 "reheater" center size=6.8
arrow 214 63 238 63 navy
text 226 69 "room" center size=6.8
arrow 116 29 116 45 navy
text 116 21 "water spray" center size=6.8
text 12 71 "1" left size=7.2
text 84 61 "2" center size=7.2
text 143 61 "3" center size=7.2
text 177 69 "4" center size=7.2
arrow 256 17 414 17 navy
arrow 406 17 406 119 navy
pline 256.0 55.9 259.8 58 263.5 60.2 267.2 62.5 271.0 64.9 274.8 67.4 278.5 70 282.2 72.7 286.0 75.6 289.8 78.6 293.5 81.8 297.2 85.1 301.0 88.5 304.8 92.1 308.5 95.8 312.2 99.8 316.0 103.9 319.8 108.1 323.5 112.6 navy
text 320.5 116.6 "100% RH" right size=6.6
pline 256.0 36.4 259.8 37.4 263.5 38.5 267.2 39.6 271.0 40.8 274.8 42 278.5 43.3 282.2 44.7 286.0 46.1 289.8 47.6 293.5 49.1 297.2 50.8 301.0 52.4 304.8 54.2 308.5 56.1 312.2 58 316.0 60 319.8 62.1 323.5 64.3 327.2 66.5 331.0 68.9 334.8 71.4 338.5 74 342.2 76.6 346.0 79.4 349.8 82.4 353.5 85.4 357.2 88.5 361.0 91.8 364.8 95.3 368.5 98.8 372.2 102.5 376.0 106.4 379.8 110.4 cons
text 379.8 114.4 "50% RH" center size=6.6
text 331 7 "Dry bulb temperature (°C)" center size=7.2
text 411 113 "Humidity" left size=6.8
arrow 276 52.7 361 52.7 red
arrow 361 52.7 312 78.1 red
arrow 312 78.1 346 78.1 red
text 273 55.7 "1" right bold size=7.5
text 365 49.7 "2" left bold size=7.5
text 310 82.1 "3" right bold size=7.5
text 350 76.1 "4" left bold size=7.5
:::

**Winter air-conditioning system**

In winter the outside air is cold and has little moisture, so it must be heated and humidified.

1. **Dampers and filter:** fresh air mixes with some return air from the room. The filter removes dust.
2. **Preheating (1–2):** a heating coil raises the temperature at constant specific humidity. It also prevents freezing of the spray water.
3. **Humidifying (2–3):** in the air washer, water is sprayed into the air. The specific humidity rises and the temperature falls at nearly constant enthalpy.
4. **Reheating (3–4):** a second coil brings the air to the supply temperature.
5. **Fan:** sends the conditioned air to the room through ducts. Part of the room air returns and part is exhausted.

**Heat supplied** = m_{a}[(h_{2} − h_{1}) + (h_{4} − h_{3})]; **water added** = m_{a}(ω_{3} − ω_{2})

**Summer air-conditioning system**

In summer the outside air is hot and humid, so it must be cooled and dehumidified. After the filter the air passes over a **cooling coil below its dew point**. It is cooled and moisture condenses. A **heating coil** may then raise the temperature a little to bring the relative humidity to the required value. The fan sends the air to the room.

| Point | Winter system | Summer system |
|---|---|---|
| Outside air | Cold and dry | Hot and humid |
| Main processes | Preheat, humidify, reheat | Cool and dehumidify, reheat |
| Main equipment | Heating coils and air washer | Cooling coil with refrigeration plant |
| Moisture | Added | Removed |

## Problem on Air-Conditioning :: Outdoor air at 10°C DBT and 70% relative humidity is to be supplied to a hall at 22°C DBT and 55% relative humidity at the rate of 100 m³/min. It is first heated and then humidified adiabatically. Find the temperature after heating, the heating capacity and the water added per hour. Take the atmospheric pressure as 1.01325 bar. [10 marks]

**Data:** saturation pressure of water at 10°C = 1.228 kPa and at 22°C = 2.645 kPa.

:::fig Heating followed by adiabatic humidification
type: draw
size: 460 126.6
arrow 100 17 338 17 navy
arrow 330 17 330 117 navy
pline 100.0 50.1 105.8 52.1 111.5 54.3 117.2 56.6 123.0 59 128.8 61.5 134.5 64.2 140.2 67 146.0 69.9 151.8 73 157.5 76.3 163.2 79.8 169.0 83.4 174.8 87.2 180.5 91.2 186.2 95.4 192.0 99.8 197.8 104.5 203.5 109.4 navy
text 200.5 113.4 "100% RH" right size=6.6
pline 100.0 35.1 105.8 36.2 111.5 37.4 117.2 38.7 123.0 40 128.8 41.4 134.5 42.8 140.2 44.3 146.0 45.9 151.8 47.6 157.5 49.4 163.2 51.3 169.0 53.3 174.8 55.3 180.5 57.5 186.2 59.8 192.0 62.2 197.8 64.7 203.5 67.3 209.2 70.1 215.0 72.9 220.8 76 226.5 79.2 232.3 82.5 238.0 86 243.8 89.6 249.5 93.5 255.2 97.5 261.0 101.7 266.8 106 272.5 110.6 cons
text 272.5 114.6 "55% RH" center size=6.6
text 215 7 "Dry bulb temperature (°C)" center size=7.2
text 335 111 "Humidity" left size=6.8
arrow 140.6 52 285.4 52 red
arrow 285.4 52 221.8 76.5 red
text 137.6 55 "1" right bold size=7.5
text 289.4 42 "2 (31.4°C)" center bold size=7.5
text 219.8 80.5 "3" right bold size=7.5
:::

**Outdoor air (state 1)**

p_{v1} = 0.70 × 1.228 = 0.8596 kPa

ω_{1} = 0.622 × 0.8596/(101.325 − 0.8596) = **0.00532 kg/kg of dry air**

h_{1} = 1.005 × 10 + 0.00532(2500 + 1.88 × 10) = 23.45 kJ/kg

**Required air (state 3)**

p_{v3} = 0.55 × 2.645 = 1.4546 kPa

ω_{3} = 0.622 × 1.4546/(101.325 − 1.4546) = **0.00906 kg/kg of dry air**

h_{3} = 1.005 × 22 + 0.00906(2500 + 1.88 × 22) = 45.13 kJ/kg

**After heating (state 2)**

Heating is at constant specific humidity: ω_{2} = ω_{1} = 0.00532. Adiabatic humidification is at constant enthalpy: h_{2} = h_{3} = 45.13 kJ/kg.

45.13 = 1.005 t_{2} + 0.00532(2500 + 1.88 t_{2})

45.13 − 13.30 = 1.015 t_{2}, so **t_{2} = 31.4°C**

**Mass of dry air**

v_{1} = R_{a}T_{1}/(p − p_{v1}) = 0.287 × 283.15/(101.325 − 0.860) = 0.8089 m³/kg

m_{a} = 100/0.8089 = 123.6 kg/min

**Heating capacity**

Q = m_{a}(h_{2} − h_{1}) = 123.6(45.13 − 23.45)/60 = **44.7 kW**

**Water added in the humidifier**

m_{w} = m_{a}(ω_{3} − ω_{2}) × 60 = 123.6(0.00906 − 0.00532) × 60 = **27.7 kg/h**

# Module 5: Reciprocating Compressors and Steam Nozzles

## Work Done by a Single-Stage Compressor :: Derive an expression for the work done by a single-stage reciprocating air compressor without clearance for polytropic compression. Define isothermal, adiabatic and mechanical efficiencies. [10 marks]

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

**Efficiencies**

- **Isothermal efficiency** = isothermal work/actual (indicated) work
- **Adiabatic (isentropic) efficiency** = isentropic work/actual work
- **Mechanical efficiency** = indicated power/shaft power

The same result comes from the steady flow energy equation. For a reversible steady flow machine the work is ∫V dp, which is the area between the compression curve and the pressure axis.

## Volumetric Efficiency and Clearance :: What is clearance volume and why is it needed? Derive an expression for the volumetric efficiency of a single-stage reciprocating compressor. [10 marks]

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

## Multi-Stage Compression :: Why is multi-stage compression used? Derive the condition for minimum work in a two-stage compressor with perfect intercooling. Find the percentage saving in work when air at 1 bar and 27°C is compressed to 16 bar with n = 1.3. [12 marks]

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

**Problem (per kg of air, T_{1} = 300 K, R = 0.287 kJ/kg K)**

Intermediate pressure p_{2} = √(1 × 16) = **4 bar**

Two-stage work = 2 × (1.3/0.3) × 0.287 × 300 × (4^{0.2308} − 1) = 746.2 × 0.3770 = **281.3 kJ/kg**

Single-stage work = (1.3/0.3) × 0.287 × 300 × (16^{0.2308} − 1) = 373.1 × 0.8962 = **334.4 kJ/kg**

**Saving** = (334.4 − 281.3)/334.4 = **15.9%**

Delivery temperature: single stage 300 × 16^{0.2308} = 568.8 K (296°C); two-stage 300 × 4^{0.2308} = 413.1 K (140°C).

## Problem on a Single-Stage Compressor :: A single-acting single-stage compressor delivers 2 m³/min of free air from 1 bar, 27°C to 7 bar at 300 rpm. The compression and expansion follow pV^{1.3} = constant, the clearance is 5% of the swept volume and the stroke is 1.2 times the bore. The mechanical efficiency is 85% and the drive efficiency is 90%. Find the indicated power, the isothermal efficiency, the motor power and the cylinder dimensions. [12 marks]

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

## Flow Through Steam Nozzles :: What is a steam nozzle? Explain its shapes. Derive the expression for the exit velocity and the critical pressure ratio for maximum discharge. [12 marks]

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

## Problem on a Steam Nozzle :: Dry saturated steam at 10 bar enters a convergent-divergent nozzle and leaves at 1.5 bar. The mass flow is 0.5 kg/s. Friction reduces the total isentropic heat drop by 10%, and all the loss is in the divergent part. Find the throat and exit velocities and diameters. [12 marks]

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

## Friction and Supersaturated Flow in Nozzles :: Explain the effect of friction on the flow through a nozzle. What is supersaturated flow? Explain it with an h-s diagram and list its effects. [8 marks]

**Effect of friction**

Friction acts between the steam and the nozzle walls, and inside the steam because of turbulence and shocks. Most of it occurs in the **divergent part**, where the velocity is high and the length is large.

- The heat drop and the exit velocity are reduced.
- The kinetic energy lost reheats the steam, so the final **dryness fraction** and specific volume increase and the mass flow falls a little.

**Nozzle efficiency** = actual heat drop/isentropic heat drop = (h_{1} − h_{2})/(h_{1} − h_{2s})

**Velocity coefficient** = actual velocity/isentropic velocity = √(nozzle efficiency)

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
