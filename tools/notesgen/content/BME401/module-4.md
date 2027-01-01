---
code: BME401
subject: Applied Thermodynamics
scheme: VTU 2022 Scheme
module: 4
title: Refrigeration, Psychrometrics and Air-Conditioning
syllabus: Vapour compression refrigeration system: description, analysis, refrigerating effect, capacity, power required, units of refrigeration, COP. Refrigerants and their desirable properties, alternate refrigerants. Vapour absorption refrigeration system. Psychrometric properties of air, psychrometric chart, air-conditioning processes: heating, cooling, dehumidification and humidification, evaporative cooling, adiabatic mixing of two moist air streams. (Texts: P. K. Nag, Engineering Thermodynamics; Yunus A. Cengel and Michael A. Boles, Thermodynamics)
---

# 4.1 Refrigeration: Basic Ideas

**Refrigeration** is the process of taking heat from a space and keeping its temperature below that of the surroundings. Heat does not flow from a cold place to a hot place by itself. So work or heat must be supplied to the system.

:::fig A heat engine, a refrigerator and a heat pump
type: draw
size: 460 134
poly 45 110 115 110 115 128 45 128 thin fill=pink
text 80 116.6 "hot source" center size=6.8
circle 80 75 17 fill=white thin
text 80 72.6 "Engine" center size=6.8
poly 45 22 115 22 115 40 45 40 thin fill=blue
text 80 28.6 "surroundings" center size=6.8
arrow 80 110 80 93 red
arrow 80 58 80 41 navy
arrow 97 75 122 75 thick
text 112 80 "W" center size=7
text 75 99 "Q₁" right size=7.2
text 75 47 "Q₂" right size=7.2
text 80 7 "Heat engine: η = W/Q₁" center bold size=7.5
poly 185 110 255 110 255 128 185 128 thin fill=pink
text 220 116.6 "surroundings" center size=6.8
circle 220 75 17 fill=white thin
text 220 72.6 "Refrig." center size=6.8
poly 185 22 255 22 255 40 185 40 thin fill=blue
text 220 28.6 "cold space" center size=6.8
arrow 220 93 220 109 red
arrow 220 41 220 57 navy
arrow 262 75 238 75 thick
text 252 80 "W" center size=7
text 215 99 "Q₁" right size=7.2
text 215 47 "Q₂" right size=7.2
text 220 7 "Refrigerator: COP = Q₂/W" center bold size=7.5
poly 335 110 405 110 405 128 335 128 thin fill=pink
text 370 116.6 "warm room" center size=6.8
circle 370 75 17 fill=white thin
text 370 72.6 "Pump" center size=6.8
poly 335 22 405 22 405 40 335 40 thin fill=blue
text 370 28.6 "surroundings" center size=6.8
arrow 370 93 370 109 red
arrow 370 41 370 57 navy
arrow 412 75 388 75 thick
text 402 80 "W" center size=7
text 365 99 "Q₁" right size=7.2
text 365 47 "Q₂" right size=7.2
text 370 7 "Heat pump: COP = Q₁/W" center bold size=7.5
:::

| Term | Meaning |
|---|---|
| Refrigerating effect | Heat taken from the cold space by 1 kg of refrigerant, in kJ/kg |
| Capacity | Heat taken from the cold space per second, in kW or TR |
| Ton of refrigeration (TR) | Unit of capacity; 1 TR = 211 kJ/min = 3.517 kW |
| COP | Coefficient of performance = heat taken from the cold space/work supplied |
| Relative COP | Actual COP/Carnot COP |
| Energy efficiency ratio | Cooling in watts for each watt of power; the same number as the COP |

**Why 1 TR is 3.517 kW.** One American ton is 907.2 kg, and ice needs 335 kJ/kg. So 907.2 × 335/(24 × 60) = 211 kJ/min = 3.517 kW.

**Carnot refrigerator.** Between a cold temperature T_{L} and a hot temperature T_{H} the highest possible COP is **T_{L}/(T_{H} − T_{L})**. For a heat pump it is T_{H}/(T_{H} − T_{L}), so COP of heat pump = COP of refrigerator + 1.

:::note Example 1 (Ice plant)
**Question.** An ice plant makes 10 tonnes of ice per day at −5°C from water at 25°C. The plant works between −15°C and 35°C, and its COP is 60% of the Carnot COP. Find the capacity, the power needed and the heat rejected. Take the latent heat of ice as 335 kJ/kg and the specific heat of ice as 2.1 kJ/kg K.

**Solution.**

Heat taken from 1 kg = 4.187 × 25 + 335 + 2.1 × 5 = 450.2 kJ/kg

Capacity = 10 000 × 450.2/(24 × 3600) = **52.1 kW** = 52.1/3.517 = **14.8 TR**

Carnot COP = 258.15/(308.15 − 258.15) = 5.16; actual COP = 0.6 × 5.163 = 3.10

Power = 52.1/3.098 = **16.8 kW**

Heat rejected = 52.1 + 16.8 = **68.9 kW**
:::

# 4.2 Vapour Compression Refrigeration System

This is the system used in home refrigerators, air conditioners and cold stores. The refrigerant takes heat when it boils at low pressure and gives out heat when it condenses at high pressure.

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

### Example 2: Problem on Vapour Compression

**Question.** A 5 TR refrigerator uses R134a between an evaporator pressure of 2 bar and a condenser pressure of 8 bar. The vapour is dry saturated at the compressor inlet, the compression is isentropic and the liquid leaves the condenser saturated. Find the COP, the mass flow rate, the power input and the heat rejected in the condenser.

| Pressure and state | h (kJ/kg) | s (kJ/kg K) | v (m³/kg) |
|---|---|---|---|
| 2 bar, dry saturated (−10.1°C) | 244.46 | 0.9377 | 0.0999 |
| 8 bar, saturated liquid (31.3°C) | 95.47 | – | – |
| 8 bar, dry saturated (31.3°C) | 267.29 | 0.9184 | – |
| 8 bar, superheated to 40°C | 276.45 | 0.9480 | – |

**Solution.**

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

## 4.2.1 Sub-cooling and superheating

:::fig p-h diagram with sub-cooled liquid and superheated suction vapour
type: draw
size: 460 136
arrow 120 17 368 17 navy
arrow 120 17 120 129 navy
pline 120.0 19.5 121.6 19.9 123.8 20.3 126.3 20.8 129.1 21.4 132.2 22 135.3 22.8 138.5 23.6 141.5 24.6 144.3 25.8 146.8 27.1 149.1 28.5 151.2 30 153.2 31.7 155.2 33.4 157.1 35.3 158.9 37.3 160.8 39.5 162.7 41.9 164.6 44.4 166.6 47.2 168.6 50.3 170.7 53.7 172.7 57.5 174.8 61.5 176.9 65.5 179.0 69.6 181.1 73.6 183.2 77.4 185.3 80.9 187.4 84.1 189.5 87 191.5 89.7 193.5 92.2 195.5 94.6 197.5 96.8 199.6 98.9 201.8 100.9 204.0 102.7 206.4 104.4 208.9 105.9 211.7 107.3 214.5 108.5 217.5 109.6 220.6 110.5 223.8 111.3 227.1 112 230.3 112.5 233.6 112.9 236.8 113.2 240.0 113.5 243.2 113.5 246.4 113.5 249.7 113.3 253.0 113 256.3 112.6 259.5 112 262.7 111.4 265.9 110.8 268.9 110 271.8 109.3 274.6 108.4 277.4 107.4 280.1 106.3 282.8 105.2 285.4 104 287.9 102.7 290.3 101.4 292.5 100.1 294.6 98.8 296.5 97.5 298.2 96.3 299.9 95.2 301.4 94.1 302.8 93 304.1 91.9 305.2 90.7 306.1 89.3 306.8 87.8 307.4 86.1 307.8 84.1 307.9 81.8 307.7 79.1 307.2 76.2 306.6 73.1 305.8 69.9 305.0 66.6 304.1 63.4 303.1 60.3 302.2 57.4 301.4 54.7 300.6 52.3 299.8 49.9 298.9 47.6 297.9 45.4 297.0 43.3 296.0 41.3 295.1 39.3 294.2 37.4 293.4 35.6 292.6 33.8 291.8 32 291.1 30.3 290.4 28.6 289.7 26.9 289.0 25.3 288.4 23.9 287.9 22.5 287.4 21.3 286.9 20.3 286.6 19.5 thin
pline 304.9 33.8 327.5 84.1 166.6 84.1 166.6 33.8 304.9 33.8 red
pline 187.4 33.8 187.4 84.1 hidden
pline 292.6 33.8 312.9 84.1 hidden
dot 304.9 33.8
text 309.9 27.2 "1′" left bold size=7.5
dot 327.5 84.1
text 332.5 84.5 "2′" left bold size=7.5
dot 166.6 84.1
text 162.6 87.5 "3′" right bold size=7.5
dot 166.6 33.8
text 162.6 25.2 "4′" right bold size=7.5
dot 292.6 33.8
text 286.6 37.2 "1" right bold size=7.5
dot 187.4 84.1
text 191.4 74.5 "3" left bold size=7.5
dot 187.4 33.8
text 189.4 24.2 "4" left bold size=7.5
text 232.9 38.2 "refrigerating effect" center size=7
text 332.1 56.3 "work" left size=7
text 254.1 74.5 "heat rejected" center size=7
text 366 7 "Enthalpy h" right size=7.4
text 125 124 "Pressure p" left size=7.4
:::

The cycle 1–2–3–4 is the standard cycle. In the cycle 1′–2′–3′–4′ the liquid is cooled below its saturation temperature before the valve, and the vapour is heated a little before the compressor.

- **Sub-cooling (3 to 3′)** increases the refrigerating effect. The work does not change, so the COP rises. It also stops vapour bubbles in the liquid line.
- **Superheating (1 to 1′)** makes sure that no liquid enters the compressor. If the extra heat is taken inside the cold space, the refrigerating effect rises. But the compressor work also rises, because the vapour has a larger volume.

:::note Example 3 (Effect of sub-cooling)
**Question.** In the last example the liquid is cooled to 25°C before the expansion valve (h_{f} = 86.41 kJ/kg at 25°C). Find the new COP, mass flow and power for 5 TR.

**Solution.**

Refrigerating effect = 244.46 − 86.41 = 158.05 kJ/kg (it was 148.99)

COP = 158.05/28.82 = **5.48** (it was 5.17)

Mass flow = 17.585/158.05 = **0.111 kg/s**; power = 0.1113 × 28.82 = **3.21 kW**

Cooling the liquid by about 6°C raises the refrigerating effect and the COP by 6%.
:::

# 4.3 Refrigerants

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

**How refrigerants are numbered.** For a compound of carbon, hydrogen, fluorine and chlorine the number is R(a)(b)(c), where a = carbon atoms − 1, b = hydrogen atoms + 1 and c = fluorine atoms. For example CHClF_{2} has a = 0, b = 2 and c = 2, so it is R22. Inorganic refrigerants are numbered 700 + molecular mass: ammonia (17) is R717, water (18) is R718 and carbon dioxide (44) is R744.

**Primary and secondary refrigerants.** A primary refrigerant goes through the cycle, such as ammonia or R134a. A secondary refrigerant, such as brine or chilled water, is cooled by the primary one and carries the cold to the place where it is needed.

# 4.4 Vapour Absorption Refrigeration System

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

**Highest COP of an absorption system.** If heat is supplied in the generator at T_{G}, taken in from the cold space at T_{E} and rejected to the surroundings at T_{0}:

COP_{max} = [(T_{G} − T_{0})/T_{G}] × [T_{E}/(T_{0} − T_{E})]

It is the product of the Carnot efficiency between T_{G} and T_{0}, and the Carnot COP between T_{E} and T_{0}.

**Lithium bromide and water system.** Water is the refrigerant and lithium bromide solution is the absorbent. It cannot go below 0°C, so it is used only for air-conditioning.

# 4.5 Psychrometric Properties of Air

**Psychrometrics** (psychrometry) is the study of moist air, which is a mixture of dry air and water vapour. By Dalton's law the total pressure is p = p_{a} + p_{v}, where p_{a} is the pressure of dry air and p_{v} that of water vapour.

**Definitions**

- **Dry bulb temperature (DBT):** the temperature shown by an ordinary thermometer.
- **Wet bulb temperature (WBT):** the temperature shown by a thermometer whose bulb is covered with a wet cloth in moving air.
- **Dew point temperature (DPT):** the temperature at which water vapour begins to condense when air is cooled at constant pressure.
- **Specific humidity:** the mass of water vapour per kg of dry air, ω = 0.622 p_{v}/(p − p_{v}).
- **Relative humidity:** φ = p_{v}/p_{s}, the vapour pressure divided by the saturation pressure at the same temperature.
- **Enthalpy of moist air:** h = 1.005t + ω(2500 + 1.88t) kJ/kg of dry air.

**More properties**

- **Saturated air** holds the largest possible amount of water vapour at its temperature. Then DBT = WBT = DPT and φ = 100%.
- **Degree of saturation** μ = ω/ω_{s}, where ω_{s} is the specific humidity of saturated air at the same temperature.
- **Specific volume** v = 0.287T/(p − p_{v}) m³ per kg of dry air, with the pressure in kPa.
- **Wet bulb depression** = DBT − WBT. It is large when the air is dry.

**Vapour pressure from DBT and WBT (Carrier's equation)**

p_{v} = p_{w} − (p − p_{w})(t_{d} − t_{w}) × 1.8/[2800 − 1.3(1.8t_{w} + 32)]

Here p_{w} is the saturation pressure at the wet bulb temperature, and the temperatures are in °C.

:::note Example 4 (Properties of moist air)
**Question.** Air is at 30°C DBT and 60% relative humidity. The total pressure is 101.325 kPa. Find the vapour pressure, dew point, specific humidity, enthalpy, specific volume and degree of saturation. The saturation pressure at 30°C is 4.246 kPa.

**Solution.**

p_{v} = 0.60 × 4.246 = **2.548 kPa**

Dew point = saturation temperature at 2.548 kPa = **21.4°C**

ω = 0.622 × 2.548/(101.325 − 2.548) = **0.0160 kg/kg of dry air**

h = 1.005 × 30 + 0.01604(2500 + 1.88 × 30) = **71.2 kJ/kg of dry air**

v = 0.287 × 303.15/(101.325 − 2.548) = **0.881 m³/kg of dry air**

ω_{s} = 0.622 × 4.246/(101.325 − 4.246) = 0.0272; μ = 0.01604/0.0272 = **0.59**
:::

:::note Example 5 (Relative humidity from DBT and WBT)
**Question.** A sling psychrometer reads 35°C DBT and 25°C WBT. Find the vapour pressure, the relative humidity and the specific humidity. The saturation pressure is 3.169 kPa at 25°C and 5.628 kPa at 35°C.

**Solution.**

1.8t_{w} + 32 = 1.8 × 25 + 32 = 77

p_{v} = 3.169 − (101.325 − 3.169)(35 − 25) × 1.8/(2800 − 1.3 × 77) = 3.169 − 0.654 = **2.515 kPa**

φ = 2.515/5.628 = **44.7%**

ω = 0.622 × 2.515/(101.325 − 2.515) = **0.0158 kg/kg of dry air**
:::

# 4.6 Psychrometric Chart

The **psychrometric chart** shows all the properties of moist air at one total pressure. If two properties are known, the state is a point on the chart and all the other properties can be read.

:::fig How to read the psychrometric chart: the state 30°C DBT and 60% relative humidity
type: draw
size: 460 161.5
arrow 70 17 368 17 navy
arrow 360 17 360 151 navy
pline 70.0 47 77.2 49.2 84.5 51.6 91.8 54.1 99.0 56.8 106.2 59.7 113.5 62.8 120.8 66 128.0 69.5 135.2 73.2 142.5 77.1 149.8 81.3 157.0 85.7 164.2 90.4 171.5 95.4 178.8 100.7 186.0 106.3 193.2 112.2 200.5 118.5 207.8 125.2 215.0 132.3 222.2 139.8 navy
text 219.2 143.8 "100% RH" right size=6.6
pline 70.0 40.9 77.2 42.7 84.5 44.6 91.8 46.6 99.0 48.8 106.2 51.1 113.5 53.5 120.8 56.1 128.0 58.8 135.2 61.8 142.5 64.9 149.8 68.2 157.0 71.7 164.2 75.4 171.5 79.3 178.8 83.5 186.0 88 193.2 92.7 200.5 97.6 207.8 102.9 215.0 108.5 222.2 114.4 229.5 120.6 236.8 127.2 244.0 134.2 251.2 141.6 cons
text 251.2 145.6 "80% RH" center size=6.6
pline 70.0 34.9 77.2 36.2 84.5 37.6 91.8 39.1 99.0 40.8 106.2 42.5 113.5 44.3 120.8 46.2 128.0 48.3 135.2 50.4 142.5 52.8 149.8 55.2 157.0 57.8 164.2 60.6 171.5 63.5 178.8 66.6 186.0 69.9 193.2 73.4 200.5 77 207.8 80.9 215.0 85.1 222.2 89.4 229.5 94 236.8 98.9 244.0 104 251.2 109.4 258.5 115.2 265.8 121.2 273.0 127.6 280.2 134.3 287.5 141.4 cons
text 287.5 145.4 "60% RH" center size=6.6
pline 70.0 28.9 77.2 29.8 84.5 30.7 91.8 31.7 99.0 32.8 106.2 33.9 113.5 35.1 120.8 36.4 128.0 37.8 135.2 39.2 142.5 40.7 149.8 42.4 157.0 44.1 164.2 45.9 171.5 47.8 178.8 49.9 186.0 52 193.2 54.3 200.5 56.7 207.8 59.3 215.0 62 222.2 64.9 229.5 67.9 236.8 71.1 244.0 74.4 251.2 78 258.5 81.7 265.8 85.6 273.0 89.8 280.2 94.1 287.5 98.8 294.8 103.6 302.0 108.7 309.2 114.1 316.5 119.8 323.8 125.7 331.0 132 338.2 138.6 345.5 145.5 cons
text 345.5 149.5 "40% RH" center size=6.6
text 215 7 "Dry bulb temperature (°C)" center size=7.2
text 365 145 "Humidity" left size=6.8
pline 221.9 17 221.9 89.2 red
pline 162.5 89.2 360.0 89.2 red
pline 179.1 100.9 221.9 89.2 blue
dot 221.9 89.2
dot 162.5 89.2
dot 179.1 100.9
text 225.9 30.5 "DBT 30°C" left size=6.8
text 157.5 91.2 "DPT 21.4°C" right size=6.8
text 174.1 103.9 "WBT 23.8°C" right size=6.8
text 364 87.2 "ω = 16 g/kg" left size=6.8
text 225.9 94.2 "state" left bold size=7.4
text 83.8 10 "10" center size=6
text 152.9 10 "20" center size=6
text 291 10 "40" center size=6
text 360 10 "50" center size=6
:::

| Line on the chart | Direction |
|---|---|
| Dry bulb temperature | Vertical |
| Specific humidity | Horizontal |
| Dew point temperature | Horizontal, read on the saturation curve |
| Wet bulb temperature | Sloping down to the right, read on the saturation curve |
| Enthalpy | Almost the same direction as the wet bulb lines |
| Relative humidity | Curves; the 100% curve is the saturation curve |
| Specific volume | Steep sloping lines |

# 4.7 Air-Conditioning Processes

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

**Heat in each process** (m_{a} is the mass of dry air)

| Process | Heat | Water |
|---|---|---|
| Sensible heating or cooling | Q = m_{a}(h_{2} − h_{1}) | No change |
| Cooling and dehumidification | Q = m_{a}(h_{1} − h_{2}) | Removed: m_{a}(ω_{1} − ω_{2}) |
| Heating and humidification | Q = m_{a}(h_{2} − h_{1}) | Added: m_{a}(ω_{2} − ω_{1}) |
| Evaporative cooling | h_{1} ≈ h_{2}, no outside heat | Added: m_{a}(ω_{2} − ω_{1}) |

**Sensible heat factor** SHF = sensible heat/(sensible heat + latent heat).

## 4.7.1 Cooling and dehumidification

:::fig Cooling and dehumidification with a coil colder than the dew point
type: draw
size: 460 149.5
poly 10 49 160 49 160 99 10 99 thin fill=grey
circle 78 83 3 fill=blue thin
circle 78 65 3 fill=blue thin
circle 87 83 3 fill=blue thin
circle 87 65 3 fill=blue thin
circle 96 83 3 fill=blue thin
circle 96 65 3 fill=blue thin
circle 105 83 3 fill=blue thin
circle 105 65 3 fill=blue thin
arrow 0 85 40 85 navy
arrow 130 85 172 85 navy
arrow 91 49 91 29 navy
text 97 31 "condensate" left size=6.6
text 91 105 "cooling coil at 10°C" center size=6.8
text 26 63 "1" center bold size=7.4
text 146 63 "2" center bold size=7.4
text 26 91 "35°C" center size=6.4
text 140 91 "13.75°C" center size=6.4
arrow 200 17 408 17 navy
arrow 400 17 400 143 navy
pline 200.0 46 205.0 47.9 210.0 50 215.0 52.2 220.0 54.5 225.0 56.9 230.0 59.5 235.0 62.2 240.0 65.1 245.0 68.1 250.0 71.4 255.0 74.8 260.0 78.4 265.0 82.2 270.0 86.2 275.0 90.4 280.0 94.8 285.0 99.5 290.0 104.5 295.0 109.7 300.0 115.2 305.0 121 310.0 127.1 315.0 133.5 navy
text 312 137.5 "100% RH" right size=6.6
pline 200.0 31.4 205.0 32.4 210.0 33.4 215.0 34.5 220.0 35.6 225.0 36.8 230.0 38.1 235.0 39.5 240.0 40.9 245.0 42.4 250.0 44 255.0 45.6 260.0 47.4 265.0 49.3 270.0 51.2 275.0 53.3 280.0 55.5 285.0 57.8 290.0 60.2 295.0 62.7 300.0 65.4 305.0 68.2 310.0 71.1 315.0 74.2 320.0 77.5 325.0 80.9 330.0 84.5 335.0 88.3 340.0 92.3 345.0 96.4 350.0 100.8 355.0 105.4 360.0 110.1 365.0 115.2 370.0 120.5 375.0 126 380.0 131.8 cons
text 380 135.8 "50% RH" center size=6.6
text 300 7 "Dry bulb temperature (°C)" center size=7.2
text 405 137 "Humidity" left size=6.8
arrow 362.2 112.3 247.3 66.1 red
line 247.3 66.1 227.0 57.9 hidden
dot 362.2 112.3
dot 227.0 57.9
dot 247.3 66.1
text 367.2 110.3 "1" left bold size=7.5
text 249.3 56.1 "2" left bold size=7.5
text 224 61.9 "ADP" right bold size=7.5
:::

**Bypass factor of a coil:** the fraction of air that passes without touching the coil. For a coil surface at t_{s}, **BF = (t_{2} − t_{s})/(t_{1} − t_{s})**, and the coil efficiency is 1 − BF.

The **apparatus dew point (ADP)** is the temperature of the coil surface. On the chart the line from the inlet state to the ADP on the saturation curve shows the process. Point 2 divides this line according to the bypass factor.

:::note Example 6 (Cooling coil)
**Question.** Air at 35°C DBT and 50% relative humidity flows at 50 m³/min over a cooling coil with an apparatus dew point of 10°C and a bypass factor of 0.15. Find the outlet state, the capacity of the coil and the water removed per hour. The saturation pressure is 5.628 kPa at 35°C and 1.228 kPa at 10°C.

**Solution.**

p_{v1} = 0.5 × 5.628 = 2.814 kPa; ω_{1} = 0.622 × 2.814/98.511 = 0.01777; h_{1} = 1.005 × 35 + 0.01777 × 2565.8 = 80.8 kJ/kg

Coil surface (saturated at 10°C): ω_{s} = 0.622 × 1.228/100.097 = 0.00763; h_{s} = 1.005 × 10 + 0.00763 × 2518.8 = 29.3 kJ/kg

t_{2} = 10 + 0.15(35 − 10) = **13.75°C**

ω_{2} = 0.00763 + 0.15(0.01777 − 0.00763) = **0.00915 kg/kg**

h_{2} = 29.3 + 0.15(80.8 − 29.3) = 37.0 kJ/kg

v_{1} = 0.287 × 308.15/98.511 = 0.898 m³/kg; m_{a} = 50/0.898 = 55.7 kg/min

Capacity = 55.7(80.8 − 37.0)/60 = **40.6 kW = 11.6 TR** (the small heat of the condensate is neglected)

Water removed = 55.7(0.01777 − 0.00915) × 60 = **28.8 kg/h**
:::

## 4.7.2 Adiabatic mixing of two air streams

In an air-conditioning plant fresh air is mixed with return air. No heat is supplied or lost.

:::fig Adiabatic mixing of two air streams
type: draw
size: 460 151.6
poly 20 87 80 87 110 65 160 65 160 45 110 45 80 23 20 23 20 41 70 41 84 55 70 69 20 69 thin fill=grey
arrow 4 78 50 78 navy
arrow 4 32 50 32 navy
arrow 120 55 176 55 navy
text 30 93 "1: 30 kg/min, 36°C" left size=6.6
text 30 13 "2: 90 kg/min, 24°C" left size=6.6
text 140 71 "3: 27°C" center size=6.6
arrow 200 17 408 17 navy
arrow 400 17 400 143 navy
pline 200.0 59.9 205.0 62.3 210.0 64.7 215.0 67.3 220.0 70 225.0 72.9 230.0 75.9 235.0 79 240.0 82.3 245.0 85.7 250.0 89.3 255.0 93 260.0 96.9 265.0 101 270.0 105.3 275.0 109.8 280.0 114.5 285.0 119.4 290.0 124.6 295.0 130 300.0 135.6 navy
text 297 139.6 "100% RH" right size=6.6
pline 200.0 38.3 205.0 39.5 210.0 40.7 215.0 42 220.0 43.3 225.0 44.7 230.0 46.2 235.0 47.7 240.0 49.3 245.0 51 250.0 52.7 255.0 54.5 260.0 56.5 265.0 58.5 270.0 60.5 275.0 62.7 280.0 65 285.0 67.4 290.0 69.9 295.0 72.5 300.0 75.2 305.0 78 310.0 80.9 315.0 84 320.0 87.2 325.0 90.5 330.0 94 335.0 97.6 340.0 101.4 345.0 105.4 350.0 109.5 355.0 113.7 360.0 118.2 365.0 122.8 370.0 127.6 375.0 132.6 cons
text 375 136.6 "50% RH" center size=6.6
text 300 7 "Dry bulb temperature (°C)" center size=7.2
text 405 137 "Humidity" left size=6.8
line 350.0 109.5 275.0 62.7 red
dot 350.0 109.5
dot 275.0 62.7
dot 293.8 74.4
text 355 107.5 "1" left bold size=7.5
text 271 55.7 "2" right bold size=7.5
text 297.8 66.4 "3" left bold size=7.5
:::

Mass of dry air: m_{1} + m_{2} = m_{3}

Mass of water vapour: m_{1}ω_{1} + m_{2}ω_{2} = m_{3}ω_{3}

Energy: m_{1}h_{1} + m_{2}h_{2} = m_{3}h_{3}

From these equations

**m_{1}/m_{2} = (ω_{3} − ω_{2})/(ω_{1} − ω_{3}) = (h_{3} − h_{2})/(h_{1} − h_{3})**

So point 3 lies on the straight line joining 1 and 2. It divides the line in the inverse ratio of the masses, so it is nearer to the stream of larger mass. If one stream is very cold, point 3 can fall on the left of the saturation curve. Then some moisture condenses as fog.

:::note Example 7 (Mixing of fresh air and return air)
**Question.** 30 kg/min of fresh air at 36°C and 50% relative humidity is mixed with 90 kg/min of return air at 24°C and 50% relative humidity. Find the temperature, specific humidity and relative humidity of the mixture. The saturation pressure is 5.947 kPa at 36°C, 2.985 kPa at 24°C and 3.567 kPa at 27°C.

**Solution.**

Stream 1: p_{v} = 2.974 kPa; ω_{1} = 0.622 × 2.974/98.351 = 0.01881; h_{1} = 1.005 × 36 + 0.01881 × 2567.7 = 84.5 kJ/kg

Stream 2: p_{v} = 1.493 kPa; ω_{2} = 0.622 × 1.493/99.832 = 0.00930; h_{2} = 1.005 × 24 + 0.00930 × 2545.1 = 47.8 kJ/kg

ω_{3} = (30 × 0.01881 + 90 × 0.00930)/120 = **0.01168 kg/kg**

h_{3} = (30 × 84.5 + 90 × 47.8)/120 = 57.0 kJ/kg

57.0 = 1.005t_{3} + 0.01168(2500 + 1.88t_{3}), so t_{3} = **27.0°C**

p_{v3} = 101.325 × 0.01168/(0.622 + 0.01168) = 1.867 kPa; φ_{3} = 1.867/3.567 = **52%**
:::

## 4.7.3 Evaporative cooling

:::fig Evaporative cooling in a desert cooler
type: draw
size: 460 152.7
poly 20 23 140 23 140 97 20 97 thin fill=grey
poly 31 36 41 36 41 90 31 90 thin fill=green
circle 104 63 14 fill=white thin
text 104 60.6 "Fan" center size=6.6
circle 70 33 7 fill=white thin
text 70 30.8 "P" center size=6
poly 21 24 139 24 139 29 21 29 thin fill=blue
pline 70 40 70 93 36 93 navy
arrow 36 93 36 91 navy
arrow 0 63 30 63 navy
arrow 42 63 88 63 navy
arrow 119 63 168 63 navy
text 8 69 "hot" center size=6.2
text 8 53 "dry air" center size=6.2
text 158 69 "cool" center size=6.2
text 158 53 "moist air" center size=6.2
text 80 103 "water drips through the wet pads" center size=6.6
text 80 11 "water tank" center size=6.6
arrow 200 17 408 17 navy
arrow 400 17 400 143 navy
pline 200.0 59.9 205.0 62.4 210.0 65.1 215.0 67.8 220.0 70.7 225.0 73.8 230.0 77 235.0 80.4 240.0 83.9 245.0 87.7 250.0 91.6 255.0 95.7 260.0 100 265.0 104.5 270.0 109.3 275.0 114.2 280.0 119.4 285.0 124.9 290.0 130.7 295.0 136.7 navy
text 292 140.7 "100% RH" right size=6.6
text 300 7 "Dry bulb temperature (°C)" center size=7.2
text 405 137 "Humidity" left size=6.8
arrow 364.7 62.2 280 90.7 red
line 280.0 90.7 257.6 97.9 hidden
dot 364.7 62.2
dot 280.0 90.7
dot 257.6 97.9
text 369.7 60.2 "1" left bold size=7.5
text 283 94.7 "2" left bold size=7.5
text 252.6 99.9 "WBT" right size=6.8
:::

Hot dry air is drawn through wet pads. Some water evaporates and takes its latent heat from the air. So the air becomes cooler and more humid. The enthalpy stays almost the same, and the process follows the wet bulb line. The lowest temperature that can be reached is the wet bulb temperature.

**Saturation efficiency of the cooler** = (t_{1} − t_{2})/(t_{1} − t_{wb})

Evaporative cooling is cheap and uses little power. It works well in hot dry places. It does not work well in humid places near the sea, because the wet bulb temperature is close to the dry bulb temperature.

:::note Example 8 (Desert cooler)
**Question.** A desert cooler takes in 3000 m³/h of air at 40°C and 20% relative humidity. The wet bulb temperature is 22°C and the saturation efficiency is 80%. Find the outlet temperature, the outlet relative humidity and the water used per hour. The saturation pressure is 7.384 kPa at 40°C and 3.284 kPa at 25.6°C.

**Solution.**

t_{2} = 40 − 0.8(40 − 22) = **25.6°C**

p_{v1} = 0.2 × 7.384 = 1.477 kPa; ω_{1} = 0.622 × 1.477/99.848 = 0.00920

h_{1} = 1.005 × 40 + 0.00920 × 2575.2 = 63.9 kJ/kg = h_{2}

ω_{2} = (63.9 − 1.005 × 25.6)/(2500 + 1.88 × 25.6) = 0.01498

p_{v2} = 101.325 × 0.01498/(0.622 + 0.01498) = 2.38 kPa; φ_{2} = 2.38/3.284 = **73%**

v_{1} = 0.287 × 313.15/99.848 = 0.900 m³/kg; m_{a} = 3000/0.900 = 3333 kg/h

Water used = 3333(0.01498 − 0.00920) = **19.3 kg/h**
:::

# 4.8 Winter and Summer Air-Conditioning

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

### Example 9: Problem on Air-Conditioning

**Question.** Outdoor air at 10°C DBT and 70% relative humidity is to be supplied to a hall at 22°C DBT and 55% relative humidity at the rate of 100 m³/min. It is first heated and then humidified adiabatically. Find the temperature after heating, the heating capacity and the water added per hour. Take the atmospheric pressure as 1.01325 bar.

**Solution.**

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

:::note Common mistakes in this module
- Using the heat rejected in the condenser to find the COP of a refrigerator. Use the heat taken in the evaporator.
- Writing 1 TR = 3.5 kW of power. It is the cooling rate, not the power of the motor.
- Taking the expansion in the valve as isentropic. It is a throttling process, so the enthalpy is constant.
- Using (p_{v}/p) for the relative humidity. It is p_{v}/p_{s} at the same temperature.
- Using the mass of moist air in place of dry air. All values on the chart are for 1 kg of dry air.
- Calling evaporative cooling a sensible cooling process. The specific humidity rises in it.
- Finding the temperature of mixed air without checking the larger mass. Point 3 must be nearer to the larger stream.
:::

# 4.9 Practice (with answers)

:::panel
1. The enthalpies are 180 kJ/kg at the compressor inlet, 205 kJ/kg at its outlet and 60 kJ/kg at the condenser outlet. Find the COP. (**4.8**)
2. For a 10 TR plant the refrigerating effect is 120 kJ/kg and the compressor work is 25 kJ/kg. Find the mass flow and the power. (**0.293 kg/s; 7.33 kW**)
3. Find the Carnot COP of a refrigerator between 268 K and 308 K. (**6.7**)
4. Find the specific humidity and the enthalpy of air at 25°C and 50% relative humidity. The saturation pressure is 3.169 kPa. (**0.00988 kg/kg; 50.3 kJ/kg**)
5. Air at 32°C leaves a coil at 16°C. The coil surface is at 12°C. Find the bypass factor. (**0.2**)
6. 20 kg of air at 32°C is mixed with 60 kg of air at 24°C. Find the temperature of the mixture, nearly. (**26°C**)
:::

# Quick Revision

:::panel
- **1 TR** = 211 kJ/min = 3.517 kW.
- **Vapour compression:** COP = (h_{1} − h_{4})/(h_{2} − h_{1}), h_{3} = h_{4}; mass flow = capacity/(h_{1} − h_{4}).
- **Sub-cooling** raises the COP. **Superheating** protects the compressor.
- **Absorption system:** absorber, pump and generator in place of the compressor; runs on heat; COP 0.3 to 0.8.
- **Good refrigerant:** low boiling point, high latent heat, not toxic, zero ODP, low GWP.
- **Specific humidity** ω = 0.622p_{v}/(p − p_{v}); **relative humidity** φ = p_{v}/p_{s}.
- **Enthalpy** h = 1.005t + ω(2500 + 1.88t) kJ/kg of dry air.
- **Sensible heating:** ω constant. **Evaporative cooling:** h and WBT constant.
- **Cooling and dehumidification:** the coil must be below the dew point; BF = (t_{2} − t_{s})/(t_{1} − t_{s}).
- **Mixing:** m_{1}/m_{2} = (ω_{3} − ω_{2})/(ω_{1} − ω_{3}).
- **Summer:** cool and dehumidify, reheat. **Winter:** preheat, humidify, reheat.
:::

# 4.10 Important Exam Questions

:::panel
1. With a neat sketch, p-h and T-s diagrams explain the vapour compression refrigeration system and derive its COP.
2. Solve a numerical problem on the vapour compression cycle: COP, mass flow, power and heat rejected.
3. Explain the effect of sub-cooling, superheating, evaporator pressure and condenser pressure on the COP.
4. Explain the vapour absorption refrigeration system with a neat sketch. Compare it with the vapour compression system.
5. List the desirable properties of a refrigerant. Write a note on alternate refrigerants.
6. Define ton of refrigeration, refrigerating effect, COP, bypass factor and apparatus dew point.
7. Define dry bulb, wet bulb and dew point temperatures, specific humidity, relative humidity and degree of saturation.
8. Explain the psychrometric processes on a psychrometric chart.
9. Derive the equations for the adiabatic mixing of two moist air streams.
10. Explain the winter and summer air-conditioning systems with neat sketches.
11. Solve a numerical problem on an air-conditioning process or on the mixing of two streams.
:::
