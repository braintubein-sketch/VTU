---
code: BME401
subject: Applied Thermodynamics
scheme: VTU 2022 Scheme
module: 3
title: Vapour Power Cycles
syllabus: Carnot vapour power cycle, drawbacks as a reference cycle. Simple Rankine cycle: description, T-s diagram, analysis for performance. Comparison of Carnot and Rankine cycles. Effects of pressure and temperature on Rankine cycle performance. Actual vapour power cycles, regenerative vapour power cycle with open and closed feed water heaters, reheat Rankine cycle. (Texts: P. K. Nag, Engineering Thermodynamics; Yunus A. Cengel and Michael A. Boles, Thermodynamics)
---

# 3.1 Steam Power Plants

A steam power plant changes the heat of a fuel into work with water as the working fluid. Water is boiled, the steam drives a turbine, and the steam is condensed back to water. The same water is used again and again. Such a cycle is called a **vapour power cycle**, because the working fluid changes from liquid to vapour and back.

| Part | What it does | Process in the ideal cycle |
|---|---|---|
| Boiler | Turns water into steam | Heat is added at constant pressure |
| Turbine | Gives work from the steam | Isentropic expansion |
| Condenser | Turns exhaust steam into water | Heat is rejected at constant pressure |
| Feed pump | Sends water back to the boiler | Isentropic compression of the liquid |

**Properties of wet steam** with dryness fraction x:

h = h_{f} + xh_{fg}, s = s_{f} + xs_{fg}, v ≈ xv_{g}

**How every problem is solved:** read h_{1} and s_{1} from the steam tables; put s_{2} = s_{1} to find x_{2}; find h_{2}; find the pump work from v_{f}(p_{1} − p_{2}); then find the work, the heat and the efficiency.

# 3.2 Carnot Vapour Power Cycle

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

# 3.3 Simple Rankine Cycle

The **Rankine cycle** is the ideal cycle for steam power plants.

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

### Example 1: Problem on the Rankine Cycle

**Question.** Steam at 30 bar and 350°C is supplied to a turbine and exhausts to a condenser at 0.1 bar. Find for the ideal Rankine cycle the dryness fraction at exit, the net work, the efficiency and the specific steam consumption. Find the efficiency and steam consumption again if the turbine and pump efficiencies are 85% and 80%.

**Solution.**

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

:::note Example 2 (Steam and cooling water for a power station)
**Question.** A 50 MW power station works on the ideal Rankine cycle of the last example (30 bar, 350°C, 0.1 bar). Find the steam flow, the heat supplied in the boiler, and the cooling water flow if its temperature rises by 10°C.

**Solution.**

Net work = 976.9 kJ/kg, so steam flow = 50 000/976.9 = **51.2 kg/s** = 184 t/h

Heat supplied = 51.18 × 2921.3 = 149 500 kW = **149.5 MW**

Heat rejected in the condenser = 51.18(2136.1 − 191.8) = 99 500 kW = 99.5 MW

Check: 149.5 − 99.5 = 50 MW

Cooling water = 99 500/(4.187 × 10) = **2377 kg/s**

About two thirds of the heat goes to the cooling water. This is why large power stations are built near a river or the sea.
:::

# 3.4 Comparison of Carnot and Rankine Cycles

:::fig Carnot cycle 1-2-3c-4c and Rankine cycle 1-2-3-4 with the same dry saturated steam
type: draw
size: 460 136
arrow 130 17 348 17 navy
arrow 130 17 130 129 navy
pline 136.9 22.2 145.1 28.9 160.5 43 171.5 54.3 184.4 69 191.7 77.8 195.3 82.1 204.8 93.7 215.4 105.4 221.4 110.6 232.8 114.2 232.8 114.2 247.9 110.6 254.5 105.4 264.0 93.7 271.6 82.1 274.3 77.8 280.0 69 290.9 54.3 301.6 43 320.1 28.9 332.2 22.2 thin
pline 191.7 28.9 191.7 77.8 hidden
pline 274.3 28.9 145.1 28.9 145.4 31 145.1 29.9 160.5 44 171.5 55.4 184.4 70 191.7 78.9 274.3 77.8 274.3 28.9 red
dot 274.3 77.8
text 278.3 80.2 "1" left bold size=7.5
dot 274.3 28.9
text 279.3 21.3 "2" left bold size=7.5
dot 191.7 28.9
text 194.7 19.3 "3c" center bold size=7.5
dot 145.1 28.9
text 143.1 19.3 "3" center bold size=7.5
dot 191.7 77.8
text 188.7 82.2 "4c" right bold size=7.5
dot 145.4 32.1
text 140.4 35.5 "4" right bold size=7.5
text 346 7 "Entropy s" right size=7.4
text 135 124 "Temperature T" left size=7.4
:::

| Point | Carnot vapour cycle | Rankine cycle |
|---|---|---|
| Heat addition | At constant temperature | At constant pressure |
| Condensation | Partial | Complete |
| Compression | Wet steam in a compressor | Water in a small pump |
| Efficiency | Higher | Lower |
| Work ratio | Low | High |
| Practical use | Not practical | Used as the reference cycle |

:::note Example 3 (Carnot and Rankine cycles between the same pressures)
**Question.** Dry saturated steam at 30 bar is used in a plant with a condenser pressure of 0.1 bar. Find the net work, the efficiency, the work ratio and the steam consumption for (a) the Carnot cycle, (b) the Rankine cycle.

**Solution.** At 30 bar: h_{g} = 2803.2, h_{f} = 1008.3 kJ/kg; s_{g} = 6.1856, s_{f} = 2.6454 kJ/kg K; temperature 233.9°C. At 0.1 bar: 45.8°C and the values of the last example.

Turbine (same for both): x_{2} = (6.1856 − 0.6492)/7.4996 = 0.738; h_{2} = 191.81 + 0.7382 × 2392.1 = 1957.7 kJ/kg

Turbine work = 2803.2 − 1957.7 = 845.5 kJ/kg

**(a) Carnot cycle**

x_{3c} = (2.6454 − 0.6492)/7.4996 = 0.266; h_{3c} = 191.81 + 0.2662 × 2392.1 = 828.5 kJ/kg

Compressor work = 1008.3 − 828.5 = 179.8 kJ/kg

Net work = 845.5 − 179.8 = **665.7 kJ/kg**

Heat supplied = 2803.2 − 1008.3 = 1794.9 kJ/kg; η = 665.7/1794.9 = **37.1%**

Check: 1 − 319/507 = 37.1%

Work ratio = 665.7/845.5 = **0.787**; SSC = 3600/665.7 = **5.41 kg/kWh**

**(b) Rankine cycle**

Pump work = 0.00101(3000 − 10) = 3.0 kJ/kg; net work = 845.5 − 3.0 = **842.5 kJ/kg**

Heat supplied = 2803.2 − 194.8 = 2608.4 kJ/kg; η = 842.5/2608.4 = **32.3%**

Work ratio = 842.5/845.5 = **0.996**; SSC = 3600/842.5 = **4.27 kg/kWh**

The Carnot cycle has the higher efficiency. But the Rankine cycle gives 27% more work from each kilogram of steam and needs only a small pump. So its plant is smaller and cheaper.
:::

# 3.5 Mean Temperature of Heat Addition

:::fig Mean temperature of heat addition
type: draw
size: 460 136
arrow 130 17 348 17 navy
arrow 130 17 130 129 navy
pline 136.9 22.2 145.1 28.9 160.5 43 171.5 54.3 184.4 69 191.7 77.8 195.3 82.1 204.8 93.7 215.4 105.4 221.4 110.6 232.8 114.2 232.8 114.2 247.9 110.6 254.5 105.4 264.0 93.7 271.6 82.1 274.3 77.8 280.0 69 290.9 54.3 301.6 43 320.1 28.9 332.2 22.2 thin
pline 191.7 77.8 274.3 77.8 276.8 82 282.6 95 287.4 108 287.4 28.9 145.1 28.9 145.4 31 145.1 29.9 160.5 44 171.5 55.4 184.4 70 191.7 78.9 red
pline 145.4 70.6 287.4 70.6 blue
dot 287.4 108
text 291.4 108.4 "1" left bold size=7.5
dot 287.4 28.9
text 292.4 21.3 "2" left bold size=7.5
dot 145.1 28.9
text 144.1 19.3 "3" center bold size=7.5
dot 145.4 31.6
text 141.4 34 "4" right bold size=7.5
text 297.3 68 "mean temperature of heat addition" left size=7
text 221 19.3 "heat is rejected at this temperature" center size=7
text 346 7 "Entropy s" right size=7.4
text 135 124 "Temperature T" left size=7.4
:::

In the Rankine cycle heat is added at a changing temperature. The **mean temperature of heat addition** T_{m} is the constant temperature that gives the same heat with the same change of entropy:

T_{m} = q_{s}/(s_{1} − s_{4}) = (h_{1} − h_{4})/(s_{1} − s_{4})

Heat rejected = T_{2}(s_{2} − s_{3}), and s_{2} − s_{3} = s_{1} − s_{4}. So

**η = 1 − T_{2}/T_{m}**

For the plant at 30 bar, 350°C and 0.1 bar: T_{m} = 2921.3/(6.7450 − 0.6492) = 479.2 K and η = 1 − 319/479.2 = 33.4%, the same as before.

To improve the efficiency, raise T_{m} or lower T_{2}. All the methods in the next parts do this.

# 3.6 Effect of Pressure and Temperature on the Rankine Cycle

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

:::note Example 4 (Effect of boiler pressure)
**Question.** Steam at 400°C is supplied to a turbine at 30, 60 and 100 bar. The condenser is at 0.1 bar. Compare the dryness at exit, the net work, the efficiency and the steam consumption.

**Solution.** The work is shown for 60 bar: h_{1} = 3178.3 kJ/kg, s_{1} = 6.5432 kJ/kg K

x_{2} = (6.5432 − 0.6492)/7.4996 = 0.786; h_{2} = 191.81 + 0.7859 × 2392.1 = 2071.8 kJ/kg

Pump work = 0.00101(6000 − 10) = 6.05 kJ/kg

Net work = 3178.3 − 2071.8 − 6.05 = 1100.5 kJ/kg; q_{s} = 3178.3 − 197.9 = 2980.4 kJ/kg

η = 1100.5/2980.4 = 36.9%; SSC = 3600/1100.5 = 3.27 kg/kWh

| Boiler pressure | h_{1} | s_{1} | x_{2} | Net work (kJ/kg) | Efficiency | SSC (kg/kWh) |
|---|---|---|---|---|---|---|
| 30 bar | 3231.7 | 6.9235 | 0.837 | 1035.6 | 34.1% | 3.48 |
| 60 bar | 3178.3 | 6.5432 | 0.786 | 1100.5 | 36.9% | 3.27 |
| 100 bar | 3097.5 | 6.2141 | 0.742 | 1120.6 | 38.7% | 3.21 |

The efficiency rises with the pressure, but the exit steam becomes much wetter. The gain also becomes smaller at high pressure.
:::

# 3.7 Actual Vapour Power Cycle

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

:::fig Ideal (1–2s) and actual (1–2) expansion on the h-s (Mollier) diagram
type: draw
size: 460 140
arrow 130 17 348 17 navy
arrow 130 17 130 133 navy
pline 140.5 83 160.4 83.7 193.0 81.6 235.0 78.3 282.2 73.1 329.5 67.7 navy
pline 218.7 109.7 218.7 28.3 hidden
pline 218.7 109.7 267.1 40.5 red
pline 198.2 100.9 240.2 120.4 cons
pline 187.7 20.5 329.5 56.2 blue
dot 218.7 109.7
text 213.7 111.1 "1" right bold size=7.5
dot 218.7 28.3
text 213.7 29.7 "2s" right bold size=7.5
dot 267.1 40.5
text 271.1 31.9 "2" left bold size=7.5
text 249.5 119.4 "30 bar" left size=7
text 312.6 40.3 "0.1 bar" left size=7
text 334.5 65.1 "saturation line" left size=7
text 238.9 87.5 "actual, with friction" left size=7
text 213.7 55.9 "ideal" right size=7
text 346 7 "Entropy s" right size=7.4
text 135 128 "Enthalpy h" left size=7.4
:::

**The h-s (Mollier) diagram** is useful for steam problems, because the work of the turbine is a vertical distance. The ideal expansion is a vertical line. In the actual expansion the end point moves to the right on the same exhaust pressure line. For the plant above with a turbine efficiency of 85%: h_{2} = 3116.1 − 0.85 × 980.0 = 2283.1 kJ/kg and x_{2} = (2283.1 − 191.8)/2392.1 = 0.874. The ideal value was 0.813, so the steam is drier, but the work is less.

# 3.8 Regenerative Cycle with an Open Feed Water Heater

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

### Example 5: Regenerative cycle with an open heater

**Question.** Steam enters a turbine at 40 bar, 400°C. Some steam is bled at 4 bar for an open feed water heater. The condenser is at 0.1 bar. Find the mass of steam bled and the cycle efficiency.

**Solution.**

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

# 3.9 Regenerative Cycle with a Closed Feed Water Heater

:::fig Regenerative cycle with one closed feed water heater
type: draw
size: 460 175
poly 12 92 56 92 56 126 12 126 thin fill=cream
text 34 106.4 "Boiler" center size=7.2
poly 134 112 182 101 182 149 134 138 thin fill=pink
text 158 122.4 "Turbine" center size=7.2
poly 153 53 203 53 203 73 153 73 thin fill=blue
text 178 60.4 "Condenser" center size=7.2
poly 84 46 124 46 124 72 84 72 thin fill=green
text 104 61 "Closed" center size=6.4
text 104 52.4 "heater" center size=6.4
circle 150 35 9 fill=white thin
text 150 33.1 "Pump" center size=5.4
pline 34 126 34 159 140 159 navy
arrow 140 159 140 139 navy
arrow 176 100 176 73 navy
pline 190 53 190 35 navy
arrow 190 35 160 35 navy
pline 141 35 132 35 132 59 navy
arrow 132 59 125 59 navy
pline 84 59 34 59 navy
arrow 34 59 34 92 navy
pline 150 109 150 85 104 85 navy
arrow 104 85 104 72 navy
pline 104 46 104 19 206 19 navy
arrow 206 19 206 53 navy
poly 144 24 156 14 156 24 144 14 thin fill=white
text 150 7 "trap" center size=6.2
text 86 163 "1" center size=7.2
text 146 93 "2, m kg" right size=6.8
text 182 85 "3" left size=7.2
text 184 43 "4" right size=7.2
text 138 47 "5" left size=7.2
text 98 33 "6" right size=7.2
text 58 63 "7" center size=7.2
arrow 182 125 202 125 thick
arrow 268 45 426 45 navy
arrow 268 45 268 165 navy
pline 272.9 50.1 278.8 56.7 289.8 70.5 297.6 81.6 306.8 95.9 312.1 104.5 314.6 108.7 321.5 120.1 329.0 131.5 333.3 136.6 341.4 140.2 341.4 140.2 352.2 136.6 356.9 131.5 363.8 120.1 369.2 108.7 371.1 104.5 375.2 95.9 382.9 81.6 390.6 70.5 403.8 56.7 412.4 50.1 thin
pline 314.6 108.7 369.2 108.7 374.1 121.4 377.7 134.1 380.9 146.8 380.9 56.7 278.8 56.7 279.0 59.3 278.8 57.7 289.8 71.5 297.6 82.6 298.0 83.7 306.8 96.9 312.1 105.6 314.6 109.7 red
pline 380.9 81.6 297.6 81.6 blue
pline 297.6 81.6 299.3 70.5 301.3 56.7 hidden
dot 380.9 146.8
text 384.9 147.2 "1" left bold size=7.5
dot 380.9 81.6
text 385.9 82 "2" left bold size=7.5
dot 380.9 56.7
text 385.9 49.1 "3" left bold size=7.5
dot 278.8 56.7
text 277.8 47.1 "4" center bold size=7.5
dot 279.0 59.3
text 275 61.7 "5" right bold size=7.5
dot 297.6 81.6
text 302.6 73 "6" left bold size=7.5
dot 298.0 84.7
text 293 86.1 "7" right bold size=7.5
text 424 35 "Entropy s" right size=7.4
text 273 160 "Temperature T" left size=7.4
:::

In a **closed heater** the bled steam and the feed water do not mix. The water flows inside tubes and the steam condenses outside them. So the two sides can be at different pressures. The condensed steam (the **drain**) is sent back to the condenser through a steam trap, or it is pumped into the feed line.

**Analysis for 1 kg of steam, with the drain sent to the condenser**

All the water passes through the pump and the heater, so the feed flow is 1 kg. Heat given by the steam = heat taken by the water:

m(h_{2} − h_{6}) = h_{7} − h_{5}

**m = (h_{7} − h_{5})/(h_{2} − h_{6})**

w_{t} = (h_{1} − h_{2}) + (1 − m)(h_{2} − h_{3}); w_{p} = h_{5} − h_{4}; q_{s} = h_{1} − h_{7}

:::note Example 6 (Regenerative cycle with a closed heater)
**Question.** Solve the last example with a closed feed water heater. The feed water is heated to the saturation temperature at 4 bar, and the drain goes to the condenser.

**Solution.** From the last example h_{1} = 3214.5, h_{2} = 2686.3, h_{3} = 2144.6, h_{4} = 191.81 and h_{6} = 604.66 kJ/kg.

h_{5} = 191.81 + 0.00101(4000 − 10) = 195.84 kJ/kg

h_{7} = 604.66 + 0.001084(4000 − 400) = 608.56 kJ/kg (water at 143.6°C and 40 bar)

m = (608.56 − 195.84)/(2686.3 − 604.66) = **0.198 kg per kg of steam**

w_{t} = 528.2 + (1 − 0.1983)(2686.3 − 2144.6) = 962.5 kJ/kg; w_{p} = 4.0 kJ/kg

q_{s} = 3214.5 − 608.56 = 2605.9 kJ/kg

η = (962.5 − 4.0)/2605.9 = **36.8%**

| Cycle | Steam bled | Net work (kJ/kg) | Efficiency |
|---|---|---|---|
| Simple Rankine | 0 | 1065.9 | 35.3% |
| Closed heater | 0.198 | 958.5 | 36.8% |
| Open heater | 0.165 | 976.1 | 37.5% |
:::

**Open and closed heaters compared**

| Point | Open heater | Closed heater |
|---|---|---|
| Mixing | Steam and water mix | They do not mix |
| Pressures | Must be the same | Can be different |
| Heat transfer | Very good; water reaches saturation | Water stays a little below it |
| Pumps | One extra pump for every heater | One feed pump can serve many heaters |
| Construction | Simple and cheap | Costly, with many tubes |
| Other use | Also removes dissolved air (deaerator) | None |

Large power stations use several closed heaters and one open heater.

**Advantages of regeneration:** higher efficiency; less thermal stress in the boiler because the water enters hot; less steam to the condenser, so a smaller condenser; smaller last stage of the turbine. **Disadvantages:** less work per kg, more steam for the same power, higher cost and more parts.

# 3.10 Reheat Rankine Cycle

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

### Example 7: Reheat cycle

**Question.** Steam at 80 bar, 500°C expands in the high-pressure turbine to 10 bar, is reheated to 400°C and expands to 0.1 bar. Find the dryness fraction at exit, the efficiency and the steam rate.

**Solution.**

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

**Ideal working fluid for a vapour cycle.** It should have a high critical temperature, a high latent heat, a low specific heat of the liquid, a condenser pressure a little above atmospheric, and low cost. It should not be toxic or corrosive. Water has most of these properties, but its critical temperature (374°C) is low and its condenser pressure is below atmospheric.

:::note Common mistakes in this module
- Reading h_{g} for superheated steam. Check first whether the steam temperature is above the saturation temperature.
- Using the pump work v_{f}(p_{1} − p_{2}) with the pressure in bar. Use kN/m²: 1 bar = 100 kN/m².
- Taking h_{3} = h_{fg}. It is h_{f} at the condenser pressure.
- Writing that the exit steam becomes drier when the boiler pressure rises. It becomes wetter.
- Using (1 − m) for the steam before the bleeding point. Only the steam after the bleeding point is (1 − m).
- Forgetting the heat added in the reheater when finding q_{s} of the reheat cycle.
- Saying that regeneration increases the work per kg. It lowers the work and raises the efficiency.
:::

# 3.11 Practice (with answers)

:::panel
1. Find the Carnot efficiency between the saturation temperatures at 40 bar (250.4°C) and 0.1 bar (45.8°C). (**39.1%**)
2. Steam at 20 bar and 300°C (h = 3024.2, s = 6.7684) expands to 0.1 bar in an ideal Rankine cycle. Find the dryness at exit, the efficiency and the steam consumption. (**0.816; 31.0%; 4.10 kg/kWh**)
3. Find the pump work between 0.1 bar and 60 bar. (**6.05 kJ/kg**)
4. Steam expands from h = 3231.7 kJ/kg to an isentropic value of 2193.1 kJ/kg. The turbine efficiency is 85%. Find the actual enthalpy at exit. (**2348.9 kJ/kg**)
5. Steam of enthalpy 2700 kJ/kg is bled to an open heater. The feed water enters with 192.2 kJ/kg and leaves with 604.7 kJ/kg. Find the steam bled. (**0.164 kg per kg**)
6. The turbine work is 850 kJ/kg and the pump work is 3 kJ/kg. Find the work ratio. (**0.996**)
:::

# Quick Revision

:::panel
- **Rankine cycle:** η = [(h_{1} − h_{2}) − (h_{4} − h_{3})]/(h_{1} − h_{4}); pump work = v_{f}(p_{1} − p_{2}).
- **SSC** = 3600/net work, in kg/kWh.
- **Carnot vapour cycle drawbacks:** partial condensation, wet compression, no superheat, wet exhaust, low work ratio.
- **Mean temperature:** η = 1 − T_{2}/T_{m}. Raise T_{m} or lower T_{2}.
- **Superheat:** efficiency up, steam drier. **Higher boiler pressure:** efficiency up, steam wetter. **Lower condenser pressure:** efficiency up, steam wetter.
- **Turbine efficiency** = (h_{1} − h_{2})/(h_{1} − h_{2s}); **pump efficiency** = (h_{4s} − h_{3})/(h_{4} − h_{3}).
- **Open heater:** m = (h_{6} − h_{5})/(h_{2} − h_{5}). **Closed heater:** m = (h_{7} − h_{5})/(h_{2} − h_{6}).
- **Reheat:** keeps the exit steam dry (x above 0.88) and raises the work per kg.
:::

# 3.12 Important Exam Questions

:::panel
1. Explain the Carnot vapour power cycle with a T-s diagram and list its drawbacks as a reference cycle.
2. With a schematic and a T-s diagram explain the simple Rankine cycle and derive its efficiency.
3. Compare the Carnot and the Rankine cycles.
4. Explain the effect of boiler pressure, superheat and condenser pressure on the Rankine cycle with T-s diagrams.
5. Solve a numerical problem on the Rankine cycle with and without turbine and pump efficiencies.
6. Explain how the actual vapour power cycle differs from the ideal cycle.
7. Explain the regenerative cycle with an open feed water heater and derive its efficiency.
8. Explain the closed feed water heater, and compare open and closed heaters.
9. Explain the reheat cycle with a schematic and a T-s diagram. List its advantages.
10. Solve a numerical problem on the regenerative cycle or the reheat cycle.
:::
