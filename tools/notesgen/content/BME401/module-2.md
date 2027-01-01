---
code: BME401
subject: Applied Thermodynamics
scheme: VTU 2022 Scheme
module: 2
title: Gas Power Cycles and Jet Propulsion
syllabus: Gas turbine (Brayton) cycle: description and analysis. Regenerative, intercooling and reheating in gas turbine cycles. Jet propulsion cycles: turbojet, turboprop, turbofan, ram jet, rocket, pulse jet, ram rocket. (Texts: P. K. Nag, Engineering Thermodynamics; Yunus A. Cengel and Michael A. Boles, Thermodynamics)
---

# 2.1 Gas Turbine Plants

A **gas turbine** plant changes the heat of a fuel into shaft work with rotating machines only. It has three main parts: a rotary compressor, a combustion chamber and a turbine. The compressor and the turbine are on one shaft. The ideal cycle of this plant is the **Brayton** (or **Joule**) cycle.

**Advantages over an I.C. engine:** no reciprocating parts, so less vibration; high speed; large power for a small weight; can use cheaper fuels; simple lubrication.

**Disadvantages:** lower thermal efficiency, poor efficiency at part load, needs blades of costly heat-resisting alloys, cannot start by itself.

**Uses:** aircraft, power stations for peak load, ships, pumping stations of gas pipelines.

# 2.2 Brayton Cycle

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

## 2.2.1 Closed cycle plant

:::fig Closed cycle gas turbine plant
type: draw
size: 460 171
poly 47 63 93 73 93 101 47 111 thin fill=blue
text 70 84.4 "Comp." center size=7.2
poly 207 73 253 63 253 111 207 101 thin fill=pink
text 230 84.4 "Turbine" center size=7.2
pline 93 87 207 87 thick
arrow 253 87 286 87 thick
text 270 92 "work" center size=6.6
poly 115 122 185 122 185 144 115 144 thin fill=cream
text 150 130.4 "Heater" center size=7.2
poly 115 26 185 26 185 48 115 48 thin fill=green
text 150 34.4 "Cooler" center size=7.2
pline 90 101 90 133 navy
arrow 90 133 114 133 navy
pline 186 133 212 133 navy
arrow 212 133 212 103 navy
pline 250 65 250 37 navy
arrow 250 37 186 37 navy
pline 114 37 50 37 navy
arrow 50 37 50 62 navy
text 82 117 "2" right size=7.2
text 220 117 "3" left size=7.2
text 256 51 "4" left size=7.2
text 44 49 "1" right size=7.2
arrow 150 165 150 145 red
text 156 157 "heat from any fuel" left size=6.8
arrow 150 25 150 7 navy
text 156 12 "heat to cooling water" left size=6.8
text 150 92 "shaft" center size=6.6
text 370 97.5 "The same gas goes round and round." center size=6.8
text 370 88.9 "It never touches the fuel or the" center size=6.8
text 370 80.3 "atmosphere, so helium or argon" center size=6.8
text 370 71.7 "can also be used." center size=6.8
:::

In a closed cycle the same gas is used again and again. It is heated through the walls of a heater and cooled in a cooler. The pressure of the whole circuit can be raised, so the machines are small for the same power. The turbine stays clean because no burnt gas passes through it. The heater and the cooler make the plant heavy and costly.

:::note Example 1 (Ideal Brayton cycle)
**Question.** In an ideal Brayton cycle air enters the compressor at 1 bar and 300 K. The pressure ratio is 8 and the maximum temperature is 1200 K. Find the compressor work, the turbine work, the efficiency and the work ratio. Find the air flow needed for a net power of 5 MW.

**Solution.**

r_{p}^{(γ−1)/γ} = 8^{0.2857} = 1.811

T_{2} = 300 × 1.811 = **543.4 K**; T_{4} = 1200/1.811 = **662.5 K**

Compressor work = 1.005(543.4 − 300) = **244.7 kJ/kg**

Turbine work = 1.005(1200 − 662.5) = **540.2 kJ/kg**

Net work = 540.2 − 244.7 = **295.6 kJ/kg**

Heat supplied = 1.005(1200 − 543.4) = 659.8 kJ/kg

η = 295.6/659.8 = **44.8%**. Check: 1 − 1/1.811 = 44.8%

Work ratio = 295.6/540.2 = **0.547**

Air flow = 5000/295.6 = **16.9 kg/s**
:::

# 2.3 Optimum Pressure Ratio

If the pressure ratio is very small, the turbine gives little work. If it is very large, T_{2} comes close to T_{3}, so little heat can be added and the net work is again small. Between the two there is a pressure ratio that gives the **maximum net work**.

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

### Example 2: Optimum pressure ratio

**Question.** Find the optimum pressure ratio, the maximum net work and the efficiency of an ideal Brayton cycle working between 300 K and 1100 K.

**Solution.**

**For T_{1} = 300 K and T_{3} = 1100 K** (c_{p} = 1.005 kJ/kg K, γ = 1.4)

r_{p} = (1100/300)^{1.4/0.8} = 3.6667^{1.75} = **9.72**

T_{2} = T_{4} = √(300 × 1100) = 574.5 K

w_{max} = 1.005(√1100 − √300)² = **252.3 kJ/kg**

η = 1 − √(300/1100) = **47.8%**

# 2.4 Actual Gas Turbine Cycle

In a real plant the compression and the expansion are not isentropic, because of friction and turbulence. The entropy increases in both. The compressor needs more work and the turbine gives less.

| Loss | How it is taken into the calculation |
|---|---|
| Friction in the compressor | η_{c} = isentropic work/actual work = (T_{2s} − T_{1})/(T_{2} − T_{1}) |
| Friction in the turbine | η_{t} = actual work/isentropic work = (T_{3} − T_{4})/(T_{3} − T_{4s}) |
| Pressure loss in the combustion chamber and pipes | The turbine gets a smaller pressure ratio than the compressor |
| Bearing friction | Mechanical efficiency of the shaft |
| Incomplete combustion | Combustion efficiency |

The net work is the small difference of two large quantities. So a small fall in the machine efficiencies causes a large fall in the net work.

### Example 3: Problem on a Gas Turbine Plant

**Question.** Air enters the compressor of an open cycle gas turbine at 1 bar and 27°C and is compressed to 6 bar. The maximum temperature is 1100 K. The isentropic efficiencies of the compressor and the turbine are 82% and 86%. The air flow is 10 kg/s. Find the net power, the work ratio and the thermal efficiency. Find the efficiency again when a regenerator of effectiveness 0.75 is added.

**Solution.**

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

# 2.5 Regenerative Gas Turbine Cycle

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

# 2.6 Intercooling and Reheating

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

# 2.7 Intercooling, Reheating and Regeneration Together

:::fig Gas turbine plant with intercooling, reheating and regeneration
type: draw
size: 460 163
poly 36 69 76 77 76 105 36 113 thin fill=blue
text 56 93 "LP" center size=6.4
text 56 84.4 "comp." center size=6.4
poly 126 72 166 79 166 103 126 110 thin fill=blue
text 146 93 "HP" center size=6.4
text 146 84.4 "comp." center size=6.4
poly 236 79 276 72 276 110 236 103 thin fill=pink
text 256 93 "HP" center size=6.4
text 256 84.4 "turbine" center size=6.4
poly 340 77 380 68 380 114 340 105 thin fill=pink
text 360 93 "LP" center size=6.4
text 360 84.4 "turbine" center size=6.4
pline 76 91 126 91 thick
pline 166 91 236 91 thick
pline 276 91 340 91 thick
arrow 380 91 410 91 thick
text 398 96 "work" center size=6.6
poly 78 124 124 124 124 142 78 142 thin fill=green
text 101 130.7 "Intercooler" center size=6.4
poly 288 124 328 124 328 142 288 142 thin fill=cream
text 308 130.7 "Reheater" center size=6.4
poly 170 21 230 21 230 41 170 41 thin fill=green
text 200 28.6 "Regenerator" center size=6.6
poly 260 21 304 21 304 41 260 41 thin fill=cream
text 282 28.4 "C.C." center size=7.2
arrow 20 77 36 77 navy
text 22 67 "air 1" center size=6.8
pline 70 106 70 133 navy
arrow 70 133 78 133 navy
text 64 119 "2" right size=7.2
pline 124 133 132 133 navy
arrow 132 133 132 109 navy
text 138 119 "3" left size=7.2
pline 160 78 160 31 navy
arrow 160 31 170 31 navy
text 154 51 "4" right size=7.2
arrow 230 31 260 31 navy
text 245 35 "5" center size=7.2
pline 304 31 318 31 318 61 244 61 navy
arrow 244 61 244 79 navy
text 324 47 "6" left size=7.2
pline 268 107 268 133 navy
arrow 268 133 288 133 navy
text 262 119 "7" right size=7.2
pline 328 133 348 133 navy
arrow 348 133 348 105 navy
text 354 119 "8" left size=7.2
pline 370 70 370 7 200 7 navy
arrow 200 7 200 21 navy
text 376 47 "9" left size=7.2
arrow 200 41 200 59 navy
text 206 53 "10 exhaust" left size=6.6
arrow 282 55 282 41 navy
text 276 47 "fuel" right size=6.4
arrow 308 157 308 142 navy
text 313 150 "fuel" left size=6.4
arrow 101 142 101 157 navy
text 106 150 "heat" left size=6.4
:::

:::fig T-s diagram of the ideal plant with intercooling, reheating and regeneration
type: draw
size: 460 144
arrow 120 17 358 17 navy
arrow 120 17 120 137 navy
pline 171.1 34.2 171.1 43.8 red
pline 139.0 34.2 140.1 34.5 141.2 34.8 142.2 35.1 143.3 35.3 144.4 35.6 145.4 35.9 146.5 36.2 147.6 36.5 148.7 36.8 149.7 37.1 150.8 37.4 151.9 37.7 152.9 38 154.0 38.3 155.1 38.6 156.1 38.9 157.2 39.3 158.3 39.6 159.3 39.9 160.4 40.2 161.5 40.6 162.6 40.9 163.6 41.3 164.7 41.6 165.8 42 166.8 42.3 167.9 42.7 169.0 43 170.0 43.4 171.1 43.8 blue
pline 139.0 34.2 139.0 43.8 red
pline 139.0 43.8 143.0 45.1 146.9 46.6 150.8 48.1 154.7 49.6 158.7 51.3 162.6 52.9 166.5 54.7 170.4 56.5 174.4 58.4 178.3 60.3 182.2 62.4 186.1 64.5 190.1 66.7 194.0 69 197.9 71.3 201.9 73.8 205.8 76.4 209.7 79 213.6 81.8 217.6 84.7 221.5 87.6 225.4 90.8 229.3 94 233.3 97.3 237.2 100.8 241.1 104.4 245.0 108.2 249.0 112.1 252.9 116.2 256.8 120.4 blue
pline 256.8 120.4 256.8 90.2 red
pline 256.8 90.2 257.9 91.1 259.0 91.9 260.0 92.8 261.1 93.7 262.2 94.6 263.2 95.5 264.3 96.4 265.4 97.4 266.5 98.3 267.5 99.2 268.6 100.2 269.7 101.2 270.7 102.1 271.8 103.1 272.9 104.1 273.9 105.1 275.0 106.1 276.1 107.2 277.2 108.2 278.2 109.3 279.3 110.3 280.4 111.4 281.4 112.5 282.5 113.6 283.6 114.7 284.6 115.8 285.7 116.9 286.8 118.1 287.8 119.2 288.9 120.4 blue
pline 288.9 120.4 288.9 90.2 red
pline 171.1 34.2 175.0 35.2 179.0 36.3 182.9 37.4 186.8 38.5 190.7 39.7 194.7 40.9 198.6 42.2 202.5 43.5 206.5 44.9 210.4 46.3 214.3 47.8 218.2 49.4 222.2 51 226.1 52.6 230.0 54.4 233.9 56.2 237.9 58 241.8 60 245.7 62 249.6 64.1 253.6 66.3 257.5 68.6 261.4 70.9 265.4 73.4 269.3 75.9 273.2 78.6 277.1 81.3 281.1 84.2 285.0 87.1 288.9 90.2 blue
pline 224.7 90.2 288.9 90.2 hidden
pline 139.0 43.8 203.2 43.8 hidden
dot 171.1 34.2
text 175.1 26.6 "1" left bold size=7.5
dot 171.1 43.8
text 167.1 47.2 "2" right bold size=7.5
dot 139.0 34.2
text 134 29.6 "3" right bold size=7.5
dot 139.0 43.8
text 134 44.2 "4" right bold size=7.5
dot 224.7 90.2
text 219.7 90.6 "5" right bold size=7.5
dot 256.8 120.4
text 253.8 122.8 "6" right bold size=7.5
dot 256.8 90.2
text 252.8 81.6 "7" right bold size=7.5
dot 288.9 120.4
text 292.9 121.8 "8" left bold size=7.5
dot 288.9 90.2
text 293.9 85.6 "9" left bold size=7.5
dot 203.2 43.8
text 208.2 36.2 "10" left bold size=7.5
text 356 7 "Entropy s" right size=7.4
text 125 132 "Temperature (K)" left size=7.4
:::

Intercooling makes T_{4} at the compressor outlet lower, and reheating makes the exhaust hotter. Both give the regenerator a larger temperature difference. So a plant with **intercooling, reheating and regeneration** has both high work output and high efficiency. With a very large number of stages the cycle approaches the **Ericsson cycle**, whose efficiency is that of the Carnot cycle.

| Method | Net work | Efficiency (alone) | Main use |
|---|---|---|---|
| Regeneration | No change | Increases | Low pressure ratios |
| Intercooling | Increases | Falls slightly | High pressure ratios |
| Reheating | Increases | Falls slightly | High pressure ratios |

:::note Example 4 (Ideal plant with intercooling, reheating and regeneration)
**Question.** A gas turbine plant takes air at 1 bar and 300 K. The total pressure ratio is 9. Compression is in two equal stages with perfect intercooling. Expansion is in two equal stages with reheating to 1300 K. All machines are ideal. Find the net work and the efficiency (a) without a regenerator, (b) with an ideal regenerator. Compare with the simple cycle.

**Solution.**

Pressure ratio of each stage = √9 = 3, and 3^{0.2857} = 1.3687

T_{2} = T_{4} = 300 × 1.3687 = 410.6 K

T_{7} = T_{9} = 1300/1.3687 = 949.8 K

Compressor work = 2 × 1.005(410.6 − 300) = 222.3 kJ/kg

Turbine work = 2 × 1.005(1300 − 949.8) = 703.9 kJ/kg

Net work = 703.9 − 222.3 = **481.6 kJ/kg**; work ratio = 481.6/703.9 = **0.684**

(a) Heat supplied = 1.005(1300 − 410.6) + 1.005(1300 − 949.8) = 1245.8 kJ/kg, so η = 481.6/1245.8 = **38.7%**

(b) With an ideal regenerator the air is heated to T_{5} = T_{9} = 949.8 K. Heat supplied = 2 × 1.005(1300 − 949.8) = 703.9 kJ/kg, so η = 481.6/703.9 = **68.4%**

Simple cycle with r_{p} = 9: net work = 345.8 kJ/kg, η = 1 − 1/9^{0.2857} = **46.6%**

Intercooling and reheating raise the work by 39%. The efficiency rises only when the regenerator is added.
:::

# 2.8 Jet Propulsion

**Jet propulsion** uses Newton's third law. The engine takes in a mass of air, accelerates it and throws it backwards; the reaction pushes the aircraft forward. If m kg/s of air enters with velocity V_{a} and leaves with velocity V_{j}, then

**Thrust F = m(V_{j} − V_{a})** (fuel mass neglected, exit pressure equal to atmospheric)

**Powers and efficiencies of a jet engine**

| Quantity | Formula (fuel mass neglected) |
|---|---|
| Thrust | F = m(V_{j} − V_{a}) |
| Thrust power | TP = F × V_{a} |
| Propulsive power (rise of kinetic energy) | PP = m(V_{j}² − V_{a}²)/2 |
| Propulsive efficiency | η_{p} = TP/PP = 2V_{a}/(V_{j} + V_{a}) |
| Thermal efficiency | η_{th} = PP/(m_{f} × CV) |
| Overall efficiency | η_{o} = TP/(m_{f} × CV) = η_{p} × η_{th} |
| Specific fuel consumption | Fuel in kg per hour for each newton of thrust |

**Proof of the propulsive efficiency:** η_{p} = m(V_{j} − V_{a})V_{a}/[m(V_{j}² − V_{a}²)/2] = 2V_{a}/(V_{j} + V_{a}). When V_{j} = V_{a} it is 100%, but then the thrust is zero. So a large mass of air with a small increase of velocity is better than a small mass with a large increase.

# 2.9 Turbojet, Turboprop and Turbofan Engines

## 2.9.1 Turbojet engine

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

:::note Example 5 (Turbojet engine)
**Question.** A turbojet flies at 250 m/s and takes in 50 kg/s of air. It burns 1 kg/s of fuel of calorific value 43 000 kJ/kg. The jet velocity relative to the engine is 650 m/s. Find the thrust, the thrust power, and the propulsive, thermal and overall efficiencies. Include the mass of fuel.

**Solution.**

Thrust F = (m_{a} + m_{f})V_{j} − m_{a}V_{a} = 51 × 650 − 50 × 250 = 20 650 N = **20.65 kN**

Thrust power = 20.65 × 250 = **5162.5 kW**

Propulsive power = (51 × 650² − 50 × 250²)/2000 = 9211 kW

Propulsive efficiency = 5162.5/9211 = **56.0%**

Heat supplied = 1 × 43 000 = 43 000 kW

Thermal efficiency = 9211/43 000 = **21.4%**

Overall efficiency = 5162.5/43 000 = **12.0%**. Check: 0.560 × 0.214 = 0.12
:::

## 2.9.2 Turboprop engine

:::fig Turboprop engine
type: draw
size: 460 129
poly 120 85 150 95 350 95 396 75 396 43 350 23 150 23 120 33 thin fill=grey
poly 40 7 47 7 47 53 40 53 thin fill=cream
poly 40 65 47 65 47 111 40 111 thin fill=cream
poly 47 49 56 53 56 65 47 69 thin fill=white
poly 66 47 100 47 100 71 66 71 thin fill=green
text 83 61 "Gear" center size=6.4
text 83 52.4 "box" center size=6.4
pline 56 59 66 59 thick
pline 100 59 150 59 thick
poly 150 29 194 40 194 78 150 89 thin fill=blue
text 172 56.8 "Compressor" center size=6
poly 211 33 265 33 265 85 211 85 thin fill=cream
text 238 61 "Combustion" center size=6.4
text 238 52.4 "chamber" center size=6.4
poly 280 40 324 28 324 90 280 78 thin fill=pink
text 302 56.6 "Turbine" center size=6.8
pline 194 59 211 59 thick
pline 265 59 280 59 thick
arrow 398 59 430 59 navy
text 414 65 "jet" center size=7.2
text 360 57 "nozzle" center size=6.6
text 43 117 "propeller" center size=6.8
arrow 108 101 140 83 navy
text 104 103 "air" right size=7.2
arrow 238 109 238 86 navy
text 243 104 "fuel" left size=7.2
arrow 14 93 36 93 navy
arrow 14 25 36 25 navy
text 230 7 "the turbine drives the compressor and, through the gear box, the propeller" center size=6.8
:::

The turbine drives the compressor and also a **propeller** through a reduction gear. About 80 to 90% of the thrust comes from the propeller, which moves a large mass of air at low velocity. The rest comes from the jet. It is economical up to about 800 km/h.

- Advantages: high propulsive efficiency and low fuel consumption at low speed, large thrust at take-off, short runway.
- Limitations: the propeller tips lose efficiency at high speed; the gear box adds weight and needs care.

## 2.9.3 Turbofan engine

:::fig Turbofan engine
type: draw
size: 460 133
poly 50 117 70 123 300 113 300 109 70 117 thin fill=grey
poly 50 13 70 7 300 17 300 21 70 13 thin fill=grey
poly 110 89 130 93 340 93 390 77 390 53 340 37 130 37 110 41 thin fill=grey
poly 78 23 90 23 90 107 78 107 thin fill=green
text 74 87 "fan" right size=6.8
pline 90 65 128 65 thick
poly 130 41 170 49 170 81 130 89 thin fill=blue
text 150 62.7 "Comp." center size=6.4
poly 187 45 237 45 237 85 187 85 thin fill=cream
text 212 67.1 "Combustion" center size=6.2
text 212 58.5 "chamber" center size=6.2
poly 254 49 298 40 298 90 254 81 thin fill=pink
text 276 62.6 "Turbine" center size=6.6
pline 170 65 187 65 thick
pline 237 65 254 65 thick
arrow 26 65 70 65 navy
text 44 70 "air" center size=7.2
arrow 96 103 330 103 red
arrow 96 27 330 27 red
text 334 101 "bypass air (cold jet)" left size=6.8
text 334 25 "bypass air (cold jet)" left size=6.8
arrow 392 65 432 65 navy
text 414 70 "hot jet" center size=7.2
text 352 63 "nozzle" center size=6.4
arrow 212 123 212 86 navy
text 217 121 "fuel" left size=6.8
:::

A large fan at the front pushes some air through the engine core and the rest (the **bypass air**) around it. It has a higher mass flow and a lower jet velocity than the turbojet.

| Point | Turbojet | Turboprop | Turbofan |
|---|---|---|---|
| Thrust from | Hot jet | Mostly the propeller | Fan air and jet |
| Best speed | Above 900 km/h | Below 800 km/h | 700 to 1000 km/h |
| Propulsive efficiency | Low at low speed | High at low speed | Medium to high |
| Fuel consumption | High | Low | Medium |
| Noise | High | Propeller noise | Low |
| Use | Fighter aircraft | Short-range aircraft | Passenger aircraft |

**Bypass ratio** = mass of bypass air/mass of air through the core. A high bypass ratio gives a lower fuel consumption and less noise. Modern passenger aircraft engines use a ratio of 5 to 12.

:::fig Propulsive efficiency against the flight speed (general shape)
type: draw
size: 460 142
arrow 110 27 358 27 navy
arrow 110 27 110 135 navy
pline 110.0 27 113.2 37 116.4 45.8 119.6 53.6 122.8 60.4 126.0 66.5 129.2 71.9 132.4 76.7 135.6 80.9 138.8 84.6 142.0 87.9 145.2 90.8 148.4 93.4 151.6 95.6 154.8 97.6 158.0 99.4 161.2 101 164.4 102.4 167.6 103.6 170.8 104.7 174.0 105.7 177.2 106.5 180.4 107.3 183.6 107.9 186.8 108.5 190.0 109 193.2 109.5 196.4 109.9 199.6 110.3 202.8 110.6 206.0 110.9 209.2 111.1 212.4 111.3 215.6 111.5 218.8 111.7 222.0 111.8 225.2 111.8 228.4 111.5 231.6 111.2 234.8 110.8 238.0 110.3 241.2 109.7 244.4 109.1 247.6 108.5 250.8 107.8 254.0 107 257.2 106.2 260.4 105.4 263.6 104.5 266.8 103.6 270.0 102.6 273.2 101.6 276.4 100.6 279.6 99.6 282.8 98.5 286.0 97.4 289.2 96.3 292.4 95.2 295.6 94 298.8 92.8 302.0 91.6 blue
pline 110.0 27 114.0 29.8 118.0 32.5 122.0 35.2 126.0 37.8 130.0 40.3 134.0 42.7 138.0 45.1 142.0 47.5 146.0 49.7 150.0 51.9 154.0 54.1 158.0 56.2 162.0 58.2 166.0 60.3 170.0 62.2 174.0 64.1 178.0 66 182.0 67.8 186.0 69.6 190.0 71.3 194.0 73.1 198.0 74.7 202.0 76.4 206.0 78 210.0 79.5 214.0 81.1 218.0 82.6 222.0 84 226.0 85.5 230.0 86.9 234.0 88.3 238.0 89.6 242.0 91 246.0 92.3 250.0 93.5 254.0 94.8 258.0 96 262.0 97.2 266.0 98.4 270.0 99.6 274.0 100.7 278.0 101.9 282.0 103 286.0 104.1 290.0 105.1 294.0 106.2 298.0 107.2 302.0 108.2 306.0 109.2 310.0 110.2 314.0 111.2 318.0 112.1 322.0 113 326.0 114 330.0 114.9 334.0 115.7 338.0 116.6 342.0 117.5 346.0 118.3 350.0 119.2 gold
pline 110.0 27 114.0 28.8 118.0 30.5 122.0 32.2 126.0 33.9 130.0 35.6 134.0 37.2 138.0 38.8 142.0 40.4 146.0 41.9 150.0 43.4 154.0 44.9 158.0 46.4 162.0 47.9 166.0 49.3 170.0 50.7 174.0 52.1 178.0 53.4 182.0 54.8 186.0 56.1 190.0 57.4 194.0 58.7 198.0 59.9 202.0 61.2 206.0 62.4 210.0 63.6 214.0 64.8 218.0 66 222.0 67.1 226.0 68.3 230.0 69.4 234.0 70.5 238.0 71.6 242.0 72.6 246.0 73.7 250.0 74.7 254.0 75.8 258.0 76.8 262.0 77.8 266.0 78.8 270.0 79.8 274.0 80.7 278.0 81.7 282.0 82.6 286.0 83.6 290.0 84.5 294.0 85.4 298.0 86.3 302.0 87.2 306.0 88 310.0 88.9 314.0 89.7 318.0 90.6 322.0 91.4 326.0 92.2 330.0 93 334.0 93.8 338.0 94.6 342.0 95.4 346.0 96.2 350.0 96.9 red
text 176 114.4 "turboprop" center size=7
text 354 116.6 "turbofan" left size=7
text 354 94.3 "turbojet" left size=7
text 150 18.4 "200" center size=7
text 190 18.4 "400" center size=7
text 230 18.4 "600" center size=7
text 270 18.4 "800" center size=7
text 310 18.4 "1000" center size=7
text 106 44.4 "20" right size=7
text 106 64.4 "40" right size=7
text 106 84.4 "60" right size=7
text 106 104.4 "80" right size=7
text 115 130 "Propulsive efficiency (%)" left size=7.4
text 356 7 "Flight speed (km/h)" right size=7.4
:::

# 2.10 Ram Jet, Pulse Jet, Rocket and Ram Rocket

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

:::note Example 6 (Rocket engine)
**Question.** A rocket uses 12 kg/s of propellant. The jet velocity is 2500 m/s. The exit area is 0.05 m² and the exit pressure is 120 kN/m². Find the thrust and the specific impulse at sea level (101.3 kN/m²) and in space.

**Solution.**

Momentum thrust = 12 × 2500 = 30 000 N

At sea level: pressure thrust = (120 − 101.3) × 1000 × 0.05 = 935 N

F = 30 000 + 935 = **30.9 kN**

Specific impulse = F/(m_{p}g) = 30 935/(12 × 9.81) = **263 s**

In space p_{a} = 0: pressure thrust = 120 × 1000 × 0.05 = 6000 N, so F = **36 kN** and the specific impulse = **306 s**

The thrust of a rocket is higher in space because no outside pressure acts on the exit.
:::

## 2.10.1 Ram rocket

:::fig Ram rocket
type: draw
size: 460 97
poly 60 79 110 87 250 87 330 75 400 91 400 7 330 23 250 11 110 11 60 19 thin fill=grey
poly 60 49 120 61 190 61 204 53 204 45 190 37 120 37 thin fill=cream
text 154 51 "rocket: fuel and" center size=6.4
text 154 42.4 "oxidiser" center size=6.4
arrow 206 49 240 49 red
text 276 55.3 "hot gas mixes with" center size=6.4
text 276 46.7 "the air: second" center size=6.4
text 276 38.1 "combustion" center size=6.4
arrow 26 71 62 71 navy
arrow 26 27 62 27 navy
text 24 49 "ram air" center size=7.2
arrow 110 74 180 74 navy
arrow 110 24 180 24 navy
arrow 402 49 440 49 navy
text 420 54 "jet" center size=7.2
text 364 47 "nozzle" center size=6.4
:::

A **ram rocket** (ducted rocket) is a rocket placed inside a ram jet duct.

- At take-off the rocket gives the thrust. So, unlike a ram jet, it can start from rest.
- The rocket burns with less oxidiser than it needs, so its exhaust still has unburnt fuel.
- In flight the ram air enters the duct, mixes with this exhaust and burns it again. This gives extra thrust without carrying more oxidiser.
- It needs less propellant than a rocket for the same thrust. It is used in long-range missiles.

**Air-breathing engines and rockets compared**

| Point | Ram jet | Pulse jet | Rocket | Ram rocket |
|---|---|---|---|---|
| Takes air from outside | Yes | Yes | No | Yes, in flight |
| Starts from rest | No | Yes | Yes | Yes |
| Moving parts | None | Flap valves | None (pumps in liquid type) | None |
| Works in space | No | No | Yes | Only as a rocket |
| Use | Missiles | Small targets, models | Launch vehicles, missiles | Long-range missiles |

:::note Common mistakes in this module
- Using the exponent (γ − 1) instead of (γ − 1)/γ with the pressure ratio.
- Dividing by the turbine efficiency. The actual turbine work is the isentropic work **multiplied** by η_{t}; the actual compressor work is the isentropic work **divided** by η_{c}.
- Saying that intercooling or reheating alone raises the efficiency of the ideal cycle. They raise the net work. The efficiency rises only with a regenerator.
- Saying that regeneration changes the net work. It only saves fuel.
- Using the same formula for the efficiency of the simple and the regenerative cycle. The first rises with the pressure ratio and the second falls.
- Writing that a ram jet can start from rest. It cannot.
- Adding air drag or air flow to the thrust of a rocket. A rocket takes no air from outside.
:::

# 2.11 Practice (with answers)

:::panel
1. Find the efficiency of an ideal Brayton cycle of pressure ratio 5. (**36.9%**)
2. Find the optimum pressure ratio and the maximum net work for 300 K and 1200 K. (**11.3; 301.5 kJ/kg**)
3. Air at 300 K is compressed through a pressure ratio of 7 with an isentropic efficiency of 80%. Find the actual outlet temperature. (**579 K**)
4. Find the efficiency of an ideal regenerative cycle of pressure ratio 4 between 300 K and 1200 K. (**62.8%**)
5. Air leaves the compressor at 480 K and the exhaust gas is at 760 K. The regenerator heats the air to 700 K. Find its effectiveness. (**0.786**)
6. A jet engine takes 40 kg/s of air at 200 m/s and the jet velocity is 600 m/s. Find the thrust and the propulsive efficiency, neglecting the fuel. (**16 kN; 50%**)
:::

# Quick Revision

:::panel
- **Brayton cycle:** two isentropic and two constant pressure processes; η = 1 − 1/r_{p}^{(γ−1)/γ}.
- **Work ratio** = 1 − (T_{1}/T_{3})r_{p}^{(γ−1)/γ}
- **Optimum pressure ratio** = (T_{3}/T_{1})^{γ/[2(γ−1)]}; then T_{2} = T_{4} = √(T_{1}T_{3}) and w_{max} = c_{p}(√T_{3} − √T_{1})².
- **Regeneration:** same work, less fuel; ideal η = 1 − (T_{1}/T_{3})r_{p}^{(γ−1)/γ}.
- **Intercooling** reduces the compressor work; **reheating** raises the turbine work; best when the stage ratios are equal.
- **Thrust** F = m(V_{j} − V_{a}); **propulsive efficiency** = 2V_{a}/(V_{j} + V_{a}).
- **Turboprop:** best below 800 km/h. **Turbofan:** passenger aircraft. **Turbojet:** high speed.
- **Ram jet:** no moving parts, cannot start from rest. **Pulse jet:** flap valves, starts at rest.
- **Rocket:** F = m_{p}V_{j} + (p_{e} − p_{a})A_{e}; carries its own oxidiser and works in space.
:::

# 2.12 Important Exam Questions

:::panel
1. With a neat sketch and T-s diagram explain the open cycle gas turbine plant and derive its efficiency in terms of the pressure ratio.
2. Compare open cycle and closed cycle gas turbine plants.
3. Derive the expression for the optimum pressure ratio for maximum net work of a Brayton cycle.
4. Explain the effect of machine efficiencies, and solve a numerical problem on an actual gas turbine plant.
5. Explain regeneration in a gas turbine and derive the efficiency with an ideal regenerator.
6. Explain intercooling and reheating with T-s diagrams.
7. Explain the working of a turbojet engine. Derive the expressions for the thrust and the propulsive efficiency.
8. Explain the turboprop and turbofan engines, and compare them with the turbojet.
9. Explain the ram jet and the pulse jet with sketches.
10. Explain the principle of rocket propulsion. Write a short note on the ram rocket.
:::
