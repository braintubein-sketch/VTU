---
code: 1BPHYM102
subject: Physics of Materials
scheme: VTU 2025 Scheme
module: 4
title: Cryogenics
syllabus: Introduction to thermodynamics, Carnot's principle, efficiency, production of low temperature: Joule-Thomson effect (derivation with 3 cases), porous plug experiment with theory, thermodynamical analysis of Joule-Thomson effect, liquefaction of oxygen by cascade process, Linde's air liquefier, liquefaction of helium and its properties (superfluidity), platinum resistance thermometer, applications of cryogenics: aerospace, Dewar flask, numerical problems.
---

# 4.1 Introduction to Thermodynamics

**Thermodynamics** studies heat, work and temperature. **Cryogenics** is the science of producing and using very low temperatures, below about **−150 °C (123 K)**.

| Law | Statement |
|---|---|
| **Zeroth law** | Two bodies in thermal equilibrium with a third are in equilibrium with each other. It defines temperature. |
| **First law** | dQ = dU + dW: heat supplied = increase of internal energy + work done (energy is conserved) |
| **Second law** | Heat does not flow by itself from cold to hot. No engine changes all the heat into work. |
| **Third law** | Absolute zero (0 K) cannot be reached in a finite number of steps. |

**Useful quantities:** enthalpy **H = U + PV**, entropy **dS = dQ/T**, Gibbs function G = H − TS.

| Process | Constant | Relation (ideal gas) |
|---|---|---|
| Isothermal | T | PV = constant |
| Adiabatic | Q (no heat exchange) | PV^{γ} = constant, TV^{γ−1} = constant |
| Isobaric | P | V/T = constant |
| Isochoric | V | P/T = constant |

**Boiling points at 1 atm**

| Oxygen | Argon | Nitrogen | Neon | Hydrogen | Helium-4 | Helium-3 |
|---|---|---|---|---|---|---|
| 90.2 K | 87.3 K | 77.4 K | 27.1 K | 20.3 K | 4.2 K | 3.2 K |

# 4.2 Carnot's Principle and Efficiency

A **heat engine** takes the heat Q_{1} from a hot source (T_{1}), changes a part into work W and gives the rest Q_{2} to a cold sink (T_{2}).

:::panel
**Efficiency η = W/Q_{1} = (Q_{1} − Q_{2})/Q_{1} = 1 − Q_{2}/Q_{1}**
:::

:::fig Carnot cycle and heat engine
type: draw
size: 460 147
arrow 50 27.6 235 27.6 navy
arrow 50 27.6 50 131.6 navy
text 239 25 "V" left size=7.4
text 50 135 "P" center size=7.4
poly 90 117.6 91.8 113.8 93.5 110.4 95.2 107.2 97 104.2 98.8 101.4 100.5 98.9 102.2 96.5 104 94.3 105.8 92.2 107.5 90.2 109.2 88.4 111 86.6 112.8 85 114.5 83.4 116.2 81.9 118 80.5 119.8 79.2 121.5 77.9 123.2 76.7 125 75.6 125 75.6 127.3 72.9 129.7 70.3 132 68 134.3 65.9 136.6 64 138.9 62.1 141.3 60.5 143.6 58.9 145.9 57.5 148.2 56.1 150.6 54.9 152.9 53.7 155.2 52.6 157.6 51.6 159.9 50.6 162.2 49.7 164.5 48.8 166.9 48 169.2 47.2 171.5 46.5 171.5 46.5 168.7 47 165.8 47.5 163 48 160.2 48.5 157.3 49 154.5 49.6 151.7 50.2 148.8 50.9 146 51.6 143.2 52.3 140.3 53.1 137.5 53.9 134.6 54.8 131.8 55.7 129 56.7 126.1 57.8 123.3 59 120.5 60.2 117.6 61.6 114.8 63.1 114.8 63.1 113.6 64.4 112.3 65.9 111.1 67.4 109.8 69 108.6 70.7 107.4 72.5 106.1 74.4 104.9 76.5 103.6 78.7 102.4 81.1 101.2 83.6 99.9 86.3 98.7 89.2 97.4 92.4 96.2 95.8 95 99.4 93.7 103.4 92.5 107.7 91.2 112.5 90 117.6 thin fill=cream
pline 90.0 117.6 91.8 113.8 93.5 110.4 95.2 107.2 97.0 104.2 98.8 101.4 100.5 98.9 102.2 96.5 104.0 94.3 105.8 92.2 107.5 90.2 109.2 88.4 111.0 86.6 112.8 85 114.5 83.4 116.2 81.9 118.0 80.5 119.8 79.2 121.5 77.9 123.2 76.7 125.0 75.6 red
pline 125.0 75.6 127.3 72.9 129.7 70.3 132.0 68 134.3 65.9 136.6 64 138.9 62.1 141.3 60.5 143.6 58.9 145.9 57.5 148.2 56.1 150.6 54.9 152.9 53.7 155.2 52.6 157.6 51.6 159.9 50.6 162.2 49.7 164.5 48.8 166.9 48 169.2 47.2 171.5 46.5 gold
pline 171.5 46.5 168.7 47 165.8 47.5 163.0 48 160.2 48.5 157.3 49 154.5 49.6 151.7 50.2 148.8 50.9 146.0 51.6 143.2 52.3 140.3 53.1 137.5 53.9 134.6 54.8 131.8 55.7 129.0 56.7 126.1 57.8 123.3 59 120.5 60.2 117.6 61.6 114.8 63.1 blue
pline 114.8 63.1 113.6 64.4 112.3 65.9 111.1 67.4 109.8 69 108.6 70.7 107.4 72.5 106.1 74.4 104.9 76.5 103.6 78.7 102.4 81.1 101.2 83.6 99.9 86.3 98.7 89.2 97.4 92.4 96.2 95.8 95.0 99.4 93.7 103.4 92.5 107.7 91.2 112.5 90.0 117.6 gold
circle 90.0 117.6 1.6 thin fill=white
text 84 119 "A" center bold size=7.4
circle 125.0 75.6 1.6 thin fill=white
text 131 78 "B" center bold size=7.4
circle 171.5 46.5 1.6 thin fill=white
text 177.5 47.9 "C" center bold size=7.4
circle 114.8 63.1 1.6 thin fill=white
text 107.8 55.5 "D" center bold size=7.4
line 106 91.9 128 111.6 thin
dot 106.0 91.9
text 131 109 "T_{1}, heat Q_{1} in" left size=6.8
text 138 37 "T_{2}, heat Q_{2} out" center size=6.8
text 140 7 "Carnot cycle" center bold size=7
poly 306 111.6 394 111.6 394 129.6 306 129.6 thin fill=pink
text 350 118 "source T_{1}" center size=7
poly 306 29.6 394 29.6 394 47.6 306 47.6 thin fill=blue
text 350 36 "sink T_{2}" center size=7
circle 350.0 79.6 14.0 thin fill=cream
text 350 77 "engine" center size=6.2
arrow 350 111.6 350 94.6 red
text 355 100 "Q_{1}" left size=7.2
arrow 350 65.6 350 48.6 blue
text 355 55 "Q_{2}" left size=7.2
arrow 364 79.6 394 79.6 gold
text 398 77 "W = Q_{1} − Q_{2}" left size=7.2
text 350 7 "heat engine" center bold size=7
:::

**Carnot cycle** (ideal gas, all steps reversible):

1. **A to B, isothermal expansion** at T_{1}: heat Q_{1} is taken in.
2. **B to C, adiabatic expansion:** the temperature falls from T_{1} to T_{2}.
3. **C to D, isothermal compression** at T_{2}: heat Q_{2} is given out.
4. **D to A, adiabatic compression:** the temperature rises to T_{1}.

Q_{1} = RT_{1} ln(V_{B}/V_{A}), Q_{2} = RT_{2} ln(V_{C}/V_{D})

The two adiabatic steps give V_{B}/V_{A} = V_{C}/V_{D}. So Q_{2}/Q_{1} = T_{2}/T_{1}:

:::panel
**Carnot efficiency: η = 1 − T_{2}/T_{1}** (T in kelvin)
**Refrigerator: COP = Q_{2}/W = T_{2}/(T_{1} − T_{2})**
:::

**Carnot's principle (theorem):** no engine that works between two given temperatures can be more efficient than a **reversible engine** between the same temperatures. All reversible engines between the same temperatures have the **same efficiency**, whatever the working substance is.

**Meaning:** the efficiency rises when the source is hotter or the sink is colder. It is 100 % only if T_{2} = 0 K, which is impossible. For a refrigerator the COP becomes very small at low temperature: cooling at 4 K needs very much work.

:::note Example 1 (Carnot engine)
An engine works between 500 K and 300 K and takes 2000 J per cycle. Find the largest efficiency, the work and the heat given out. By how much must the source temperature rise for 50 %?
η = 1 − 300/500 = **40 %**. W = 0.40 × 2000 = **800 J**. Q_{2} = **1200 J**.
For 50 %: T_{1} = 300/0.50 = 600 K, an increase of **100 K**.
:::

:::note Example 2 (cooling at very low temperature)
A refrigerator takes 1.0 J of heat from a cold body and gives heat to a room at 300 K. Find the smallest work for the cold temperatures 77 K and 4.2 K.
W = Q_{2}(T_{1} − T_{2})/T_{2}. At 77 K: 223/77 = **2.9 J**. At 4.2 K: 295.8/4.2 = **70 J**.
A real helium plant needs about 5 to 10 times more.
:::

# 4.3 Production of Low Temperature

| Method | Principle | Range |
|---|---|---|
| Freezing mixture (ice + salt) | Heat of solution | 252 K |
| Evaporation under low pressure | Heat of evaporation | 1 K (He-4), 0.3 K (He-3) |
| Adiabatic expansion with work | Internal energy falls | About 20 K |
| **Joule-Thomson expansion** | Work against the forces between molecules | Down to 4 K |
| Dilution refrigerator (He-3/He-4) | He-3 goes into He-4 | 2 mK |
| Adiabatic demagnetisation | Magnetic order is lost | mK (electron spins), μK (nuclear spins) |

# 4.4 Joule-Thomson Effect

:::panel
When a gas at constant high pressure passes through a **porous plug** (or a small nozzle) to a region of constant low pressure, without heat exchange, its **temperature changes**. This is the **Joule-Thomson (Joule-Kelvin) effect**.
:::

## 4.4.1 Porous plug experiment

:::fig Porous plug experiment
type: draw
size: 460 114
poly 60 30.6 400 30.6 400 82.6 60 82.6 thin fill=grey
poly 60 38.6 400 38.6 400 74.6 60 74.6 thin fill=white
poly 82 38.6 222 38.6 222 74.6 82 74.6 thin fill=pink
poly 238 38.6 378 38.6 378 74.6 238 74.6 thin fill=blue
poly 222 38.6 238 38.6 238 74.6 222 74.6 thin fill=cream
circle 225.5 42.6 1.3 thin fill=white
circle 225.5 49.6 1.3 thin fill=white
circle 225.5 56.6 1.3 thin fill=white
circle 225.5 63.6 1.3 thin fill=white
circle 225.5 70.6 1.3 thin fill=white
circle 230.1 42.6 1.3 thin fill=white
circle 230.1 49.6 1.3 thin fill=white
circle 230.1 56.6 1.3 thin fill=white
circle 230.1 63.6 1.3 thin fill=white
circle 230.1 70.6 1.3 thin fill=white
circle 234.7 42.6 1.3 thin fill=white
circle 234.7 49.6 1.3 thin fill=white
circle 234.7 56.6 1.3 thin fill=white
circle 234.7 63.6 1.3 thin fill=white
circle 234.7 70.6 1.3 thin fill=white
poly 74 38.6 82 38.6 82 74.6 74 74.6 thin fill=grey
poly 378 38.6 386 38.6 386 74.6 378 74.6 thin fill=grey
line 74 56.6 40 56.6 thick
line 386 56.6 424 56.6 thick
arrow 24 64.6 42 64.6 red
arrow 404 64.6 424 64.6 red
text 130 48 "P_{1}, V_{1}, T_{1}" center bold size=7.4
text 322 48 "P_{2}, V_{2}, T_{2}" center bold size=7.4
arrow 170 64.6 212 64.6 gold
arrow 248 64.6 290 64.6 gold
poly 101.5 60.6 106.5 60.6 106.5 100.6 101.5 100.6 thin fill=white
line 104 96.6 122 104.6 thin
dot 104.0 96.6
text 125 102 "thermometer T_{1}" left size=6.8
poly 297.5 60.6 302.5 60.6 302.5 100.6 297.5 100.6 thin fill=white
line 300 96.6 318 104.6 thin
dot 300.0 96.6
text 321 102 "thermometer T_{2}" left size=6.8
line 230 42.6 230 14.6 thin
dot 230.0 42.6
text 230 7 "porous plug" center size=6.8
line 78 44.6 66 16.6 thin
dot 78.0 44.6
text 66 9 "piston" center size=6.8
line 382 44.6 396 16.6 thin
dot 382.0 44.6
text 396 9 "piston" center size=6.8
line 150 33.6 150 14.6 thin
dot 150.0 33.6
text 150 7 "insulation" center size=6.8
:::

**Construction:** a porous plug (cotton wool or silk between two perforated brass plates) sits in a tube of a bad conductor (boxwood) with heat insulation. Two pistons keep the pressures P_{1} and P_{2} constant (P_{1} > P_{2}). Two platinum resistance thermometers measure T_{1} and T_{2}. The gas first flows through a long copper spiral in a water bath, so that it has the temperature of the bath.

**Results**

- At room temperature **most gases become cooler**. **Hydrogen and helium become warmer**.
- The change of temperature is **proportional to the pressure difference** (P_{1} − P_{2}).
- The cooling per atmosphere is larger when the first temperature is lower.
- Every gas has an **inversion temperature T_{i}**. Below T_{i} the gas is cooled, above T_{i} it is heated, at T_{i} there is no change.

## 4.4.2 Theory

The volume V_{1} on the left side goes through the plug and has the volume V_{2} on the right side.

Work done on the gas by the left piston = P_{1}V_{1}. Work done by the gas on the right piston = P_{2}V_{2}.

External work done by the gas: W = P_{2}V_{2} − P_{1}V_{1}

No heat is exchanged (Q = 0), so by the first law U_{2} − U_{1} + W = 0:

U_{1} + P_{1}V_{1} = U_{2} + P_{2}V_{2}, that is **H_{1} = H_{2}**: the **enthalpy is constant**.

**Van der Waals gas.** (P + a/V^{2})(V − b) = RT for one mole. With the small terms neglected:

PV = RT − a/V + bP

The gas also does work against the attraction of the molecules (internal work). The internal pressure is a/V^{2}, so this work is ∫(a/V^{2})dV = a/V_{1} − a/V_{2}.

Total work: w = (P_{2}V_{2} − P_{1}V_{1}) + (a/V_{1} − a/V_{2})

With PV = RT − a/V + bP and nearly equal T on both sides in these small terms:

P_{2}V_{2} − P_{1}V_{1} = a/V_{1} − a/V_{2} − b(P_{1} − P_{2})

w = 2(a/V_{1} − a/V_{2}) − b(P_{1} − P_{2})

With V_{1} = RT/P_{1} and V_{2} = RT/P_{2} in the small terms: a/V_{1} − a/V_{2} = (a/RT)(P_{1} − P_{2})

w = (P_{1} − P_{2})(2a/RT − b)

The gas takes this energy from its own heat: C_{p} δT = w (δT = fall of temperature):

:::panel
**δT = [(P_{1} − P_{2})/C_{p}] × (2a/(RT) − b)**
:::

**Three cases**

| Case | Condition | Result |
|---|---|---|
| **1** | 2a/(RT) > b, that is **T < 2a/(Rb)** | δT is positive: **cooling** |
| **2** | 2a/(RT) = b, that is **T = 2a/(Rb) = T_{i}** | δT = 0: **no change** |
| **3** | 2a/(RT) < b, that is **T > 2a/(Rb)** | δT is negative: **heating** |

:::panel
**Inversion temperature: T_{i} = 2a/(Rb)**. With Boyle temperature T_{B} = a/(Rb) and critical temperature T_{c} = 8a/(27Rb): **T_{i} = 2T_{B} = 6.75 T_{c}**
:::

| Gas | Largest inversion temperature (K, measured) | At 300 K |
|---|---|---|
| Oxygen | 760 | Cooling |
| Air | 600 | Cooling |
| Nitrogen | 620 | Cooling |
| Hydrogen | 200 | Heating |
| Helium | 40 to 45 | Heating |

So hydrogen and helium must be cooled **below their inversion temperature first**.

:::note Example 3 (inversion temperature)
For helium a = 3.46 × 10^{−3} Pa m^{6}/mol^{2} and b = 2.38 × 10^{−5} m^{3}/mol. Find the inversion temperature.
T_{i} = 2a/(Rb) = 6.92 × 10^{−3}/(8.314 × 2.38 × 10^{−5}) = **35 K** (measured: about 40 K).
:::

:::note Example 4 (cooling of nitrogen)
Nitrogen (a = 0.137 Pa m^{6}/mol^{2}, b = 3.87 × 10^{−5} m^{3}/mol, C_{p} = 29.1 J/mol K) at 300 K expands from 100 atm to 1 atm. Estimate the fall of temperature.
2a/(RT) = 0.274/(8.314 × 300) = 1.099 × 10^{−4}. Bracket = 1.099 × 10^{−4} − 0.387 × 10^{−4} = 7.12 × 10^{−5} m^{3}/mol.
δT = 99 × 1.013 × 10^{5} × 7.12 × 10^{−5}/29.1 = **24.5 K**.
:::

# 4.5 Thermodynamical Analysis of the Joule-Thomson Effect

The enthalpy is constant in the process. The **Joule-Thomson coefficient** is the change of temperature per unit change of pressure at constant enthalpy:

:::panel
**μ = (∂T/∂P)_{H}**
:::

**Derivation**

1. H = U + PV, so dH = dU + P dV + V dP. With T dS = dU + P dV: **dH = T dS + V dP**.
2. Take S as a function of T and P: dS = (∂S/∂T)_{P} dT + (∂S/∂P)_{T} dP.
3. T(∂S/∂T)_{P} = C_{p}, and Maxwell's relation gives (∂S/∂P)_{T} = −(∂V/∂T)_{P}.
4. dH = C_{p} dT + [V − T(∂V/∂T)_{P}] dP.
5. In the process dH = 0. So:

:::panel
**μ = (∂T/∂P)_{H} = (1/C_{p})[T(∂V/∂T)_{P} − V]**
:::

- **Ideal gas:** V = RT/P, so T(∂V/∂T)_{P} = V and **μ = 0**: an ideal gas shows no Joule-Thomson effect.
- **Van der Waals gas:** μ = (1/C_{p})(2a/(RT) − b), the same result as before.
- **μ > 0:** the pressure falls and the gas becomes cooler. **μ < 0:** the gas becomes warmer.

:::fig Isenthalpic curves with inversion curve; μ against temperature
type: draw
size: 460 133
arrow 60 9.6 260 9.6 navy
arrow 60 9.6 60 117.6 navy
text 264 7 "P" left size=7.4
text 60 121 "T" center size=7.4
poly 60 15.6 72.8 17.6 85 19.6 96.6 21.6 107.6 23.6 118.1 25.6 128.1 27.6 137.4 29.6 146.2 31.6 154.4 33.6 162.1 35.6 169.2 37.6 175.7 39.6 181.6 41.6 187 43.6 191.9 45.6 196.1 47.6 199.8 49.6 202.9 51.6 205.5 53.6 207.4 55.6 208.9 57.6 209.7 59.6 210 61.6 209.7 63.6 208.9 65.6 207.4 67.6 205.5 69.6 202.9 71.6 199.8 73.6 196.1 75.6 191.9 77.6 187 79.6 181.6 81.6 175.7 83.6 169.2 85.6 162.1 87.6 154.4 89.6 146.2 91.6 137.4 93.6 128.1 95.6 118.1 97.6 107.6 99.6 96.6 101.6 85 103.6 72.8 105.6 60 107.6 60 107.6 60 15.6 thin fill=blue
pline 60.0 15.6 72.8 17.6 85.0 19.6 96.6 21.6 107.6 23.6 118.1 25.6 128.1 27.6 137.4 29.6 146.2 31.6 154.4 33.6 162.1 35.6 169.2 37.6 175.7 39.6 181.6 41.6 187.0 43.6 191.9 45.6 196.1 47.6 199.8 49.6 202.9 51.6 205.5 53.6 207.4 55.6 208.9 57.6 209.7 59.6 210.0 61.6 209.7 63.6 208.9 65.6 207.4 67.6 205.5 69.6 202.9 71.6 199.8 73.6 196.1 75.6 191.9 77.6 187.0 79.6 181.6 81.6 175.7 83.6 169.2 85.6 162.1 87.6 154.4 89.6 146.2 91.6 137.4 93.6 128.1 95.6 118.1 97.6 107.6 99.6 96.6 101.6 85.0 103.6 72.8 105.6 60.0 107.6 red
pline 60.0 25.6 65.0 26.4 70.0 27.2 75.0 27.9 80.0 28.6 85.0 29.3 90.0 29.9 95.0 30.4 100.0 30.9 105.0 31.4 110.0 31.8 115.0 32.2 120.0 32.5 125.0 32.8 130.0 33.1 135.0 33.3 140.0 33.4 145.0 33.5 150.0 33.6 155.0 33.6 160.0 33.6 165.0 33.5 170.0 33.4 175.0 33.2 180.0 33 185.0 32.8 190.0 32.5 195.0 32.1 200.0 31.7 205.0 31.3 210.0 30.8 215.0 30.3 220.0 29.7 225.0 29.1 230.0 28.5 235.0 27.8 240.0 27 245.0 26.2 250.0 25.4 255.0 24.5 navy
circle 154.4 33.6 1.7 thin fill=cream
pline 60.0 32 65.0 33.2 70.0 34.4 75.0 35.6 80.0 36.7 85.0 37.7 90.0 38.8 95.0 39.7 100.0 40.6 105.0 41.5 110.0 42.3 115.0 43.1 120.0 43.9 125.0 44.6 130.0 45.2 135.0 45.8 140.0 46.4 145.0 46.9 150.0 47.4 155.0 47.8 160.0 48.2 165.0 48.5 170.0 48.8 175.0 49 180.0 49.2 185.0 49.4 190.0 49.5 195.0 49.6 200.0 49.6 205.0 49.6 210.0 49.5 215.0 49.4 220.0 49.2 225.0 49 230.0 48.8 235.0 48.5 240.0 48.1 245.0 47.8 250.0 47.3 255.0 46.9 navy
circle 199.8 49.6 1.7 thin fill=cream
pline 60.0 48 65.0 49.3 70.0 50.6 75.0 51.8 80.0 53 85.0 54.1 90.0 55.2 95.0 56.2 100.0 57.2 105.0 58.2 110.0 59.1 115.0 59.9 120.0 60.7 125.0 61.5 130.0 62.2 135.0 62.9 140.0 63.5 145.0 64.1 150.0 64.6 155.0 65.1 160.0 65.6 165.0 66 170.0 66.3 175.0 66.7 180.0 66.9 185.0 67.1 190.0 67.3 195.0 67.5 200.0 67.6 205.0 67.6 210.0 67.6 215.0 67.5 220.0 67.5 225.0 67.3 230.0 67.1 235.0 66.9 240.0 66.6 245.0 66.3 250.0 66 255.0 65.6 navy
circle 207.4 67.6 1.7 thin fill=cream
pline 60.0 71.6 65.0 72.6 70.0 73.5 75.0 74.5 80.0 75.4 85.0 76.2 90.0 77 95.0 77.7 100.0 78.4 105.0 79.1 110.0 79.7 115.0 80.3 120.0 80.8 125.0 81.3 130.0 81.7 135.0 82.1 140.0 82.5 145.0 82.8 150.0 83 155.0 83.2 160.0 83.4 165.0 83.5 170.0 83.6 175.0 83.6 180.0 83.6 185.0 83.5 190.0 83.4 195.0 83.3 200.0 83.1 205.0 82.8 210.0 82.5 215.0 82.2 220.0 81.8 225.0 81.4 230.0 80.9 235.0 80.4 240.0 79.9 245.0 79.3 250.0 78.6 255.0 77.9 navy
circle 175.7 83.6 1.7 thin fill=cream
pline 60.0 94.6 65.0 95.1 70.0 95.5 75.0 95.9 80.0 96.3 85.0 96.6 90.0 96.9 95.0 97.1 100.0 97.3 105.0 97.4 110.0 97.5 115.0 97.6 120.0 97.6 125.0 97.6 130.0 97.5 135.0 97.3 140.0 97.2 145.0 97 150.0 96.7 155.0 96.4 160.0 96 165.0 95.6 170.0 95.2 175.0 94.7 180.0 94.2 185.0 93.6 190.0 93 195.0 92.3 200.0 91.6 205.0 90.8 210.0 90 215.0 89.2 220.0 88.3 225.0 87.3 230.0 86.3 235.0 85.3 240.0 84.2 245.0 83.1 250.0 81.9 255.0 80.7 navy
circle 118.1 97.6 1.7 thin fill=cream
text 104 64 "cooling, μ > 0" center bold size=7
text 246 101 "heating, μ < 0" center bold size=7
line 208.2 56.6 260 56.6 thin
dot 208.2 56.6
text 263 54 "inversion curve" left size=6.8
text 55 105 "T_{i}" right size=7.2
arrow 350 63.6 440 63.6 navy
arrow 350 9.6 350 117.6 navy
text 444 61 "T" left size=7.4
text 350 121 "μ" center size=7.4
pline 372.0 108 373.0 105.2 374.0 102.6 375.0 100.1 376.0 97.8 377.0 95.6 378.0 93.5 379.0 91.6 380.0 89.8 381.0 88.1 382.0 86.4 383.0 84.9 384.0 83.4 385.0 82 386.0 80.7 387.0 79.4 388.0 78.2 389.0 77 390.0 75.9 391.0 74.8 392.0 73.8 393.0 72.8 394.0 71.9 395.0 71 396.0 70.1 397.0 69.3 398.0 68.5 399.0 67.7 400.0 67 401.0 66.2 402.0 65.6 403.0 64.9 404.0 64.2 405.0 63.6 406.0 63 407.0 62.4 408.0 61.8 409.0 61.3 410.0 60.7 411.0 60.2 412.0 59.7 413.0 59.2 414.0 58.8 415.0 58.3 416.0 57.8 417.0 57.4 418.0 57 419.0 56.6 420.0 56.2 421.0 55.8 422.0 55.4 423.0 55 424.0 54.6 425.0 54.3 426.0 53.9 427.0 53.6 428.0 53.3 429.0 53 430.0 52.6 431.0 52.3 432.0 52 433.0 51.7 434.0 51.5 435.0 51.2 red
circle 405.0 63.6 2.0 thin fill=cream
text 409 69 "T_{i}" left size=7.2
text 400 97 "cooling" left size=6.8
text 412 41 "heating" left size=6.8
:::

The curves of constant enthalpy (isenthalpic curves) have a highest point where μ = 0. The line through these points is the **inversion curve**. Inside it the gas is cooled.

| | Joule-Thomson expansion | Adiabatic expansion |
|---|---|---|
| Constant | Enthalpy | Entropy |
| Work | Internal work only | External work on a piston or turbine |
| Cooling | Only below T_{i}, small | Always, large |
| Moving parts at low temperature | None | Yes |

# 4.6 Liquefaction of Oxygen by the Cascade Process

**Principle:** a gas can be liquefied by pressure only **below its critical temperature**. One gas is liquefied and evaporates under low pressure. It then cools the next gas below its critical temperature. The steps work like a cascade (Pictet, 1877).

| Gas | Critical temperature (°C) | Boiling point at 1 atm (°C) |
|---|---|---|
| Methyl chloride (CH_{3}Cl) | 143 | −24 |
| Ethylene (C_{2}H_{4}) | 9.5 | −104 |
| Oxygen (O_{2}) | −118.6 | −183 |

:::fig Cascade process for oxygen
type: draw
size: 460 142.4
poly 68 61 112 61 112 113 68 113 thin fill=grey
pline 90.0 125 98.0 120.4 82.0 111.3 98.0 102.1 82.0 93 98.0 83.9 82.0 74.7 98.0 65.6 90.0 61 red
text 116 72.4 "water, 20 °C" left size=6.8
circle 40.0 125 11.0 thin fill=cream
line 30.5 130.5 48 132.5 navy
line 30.5 119.5 48 117.5 navy
arrow 51 125 88 125 red
text 70 130.4 "CH_{3}Cl" center bold size=7.2
line 90 61 90 45 red
line 90 45 150 45 red
poly 144 49 144 41 150 45 thin fill=white
poly 156 49 156 41 150 45 thin fill=white
pline 156.0 45 200.0 45 200.0 57 blue
arrow 200 49 200 62 blue
pline 193.0 95 154.0 95 154.0 111 blue
arrow 154 103 154 113 blue
poly 193 61 237 61 237 113 193 113 thin fill=pink
pline 215.0 125 223.0 120.4 207.0 111.3 223.0 102.1 207.0 93 223.0 83.9 207.0 74.7 223.0 65.6 215.0 61 red
text 241 72.4 "−90 °C" left size=6.8
circle 165.0 125 11.0 thin fill=cream
line 155.5 130.5 173 132.5 navy
line 155.5 119.5 173 117.5 navy
arrow 176 125 213 125 red
text 195 130.4 "C_{2}H_{4}" center bold size=7.2
line 215 61 215 45 red
line 215 45 275 45 red
poly 269 49 269 41 275 45 thin fill=white
poly 281 49 281 41 275 45 thin fill=white
pline 281.0 45 325.0 45 325.0 57 blue
arrow 325 49 325 62 blue
pline 318.0 95 279.0 95 279.0 111 blue
arrow 279 103 279 113 blue
poly 318 61 362 61 362 113 318 113 thin fill=blue
pline 340.0 125 348.0 120.4 332.0 111.3 348.0 102.1 332.0 93 348.0 83.9 332.0 74.7 348.0 65.6 340.0 61 red
text 366 72.4 "−160 °C" left size=6.8
circle 290.0 125 11.0 thin fill=cream
line 280.5 130.5 298 132.5 navy
line 280.5 119.5 298 117.5 navy
arrow 301 125 338 125 red
text 320 130.4 "O_{2}" center bold size=7.2
line 340 61 340 45 red
poly 334 43 334 35 340 39 thin fill=white
poly 346 43 346 35 340 39 thin fill=white
poly 326 27 326 7 354 7 354 27 thin fill=white
poly 327 8 353 8 353 19 327 19 thin fill=blue
line 346 13 374 17 thin
dot 346.0 13
text 377 14.4 "liquid O_{2}" left size=6.8
line 337 39 374 39 thin
dot 337.0 39
text 377 36.4 "valve" left size=6.8
text 90 42.4 "" center size=7
text 60 10.4 "each liquid evaporates under low pressure and cools the next gas" left size=6.8
:::

**Working**

1. **Methyl chloride** is compressed. Cooling water (tube A) at room temperature makes it liquid. It evaporates under low pressure and reaches about **−90 °C**.
2. **Ethylene** is compressed and flows through a tube in this bath. It becomes liquid. It evaporates under low pressure and reaches about **−160 °C**.
3. **Oxygen** is compressed and flows through a tube in the ethylene bath. This is below its critical temperature of −118.6 °C, so it becomes **liquid** and is collected in a **Dewar flask**.

**Limit:** neon, hydrogen and helium cannot be liquefied in this way, because no other liquid cools below their critical temperatures (44 K, 33 K and 5.2 K).

# 4.7 Linde's Air Liquefier

**Principle:** Joule-Thomson effect together with **regenerative cooling**: the gas that was cooled by expansion cools the gas that comes next.

:::fig Linde's air liquefier
type: draw
size: 460 170.4
circle 64.0 117 11.0 thin fill=cream
line 54.5 122.5 72.0 124.5 navy
line 54.5 111.5 72.0 109.5 navy
text 64.0 96.4 "compressor" center size=6.6
arrow 75.0 117 114.0 117 red
text 94.0 121.4 "200 atm" center size=6.6
poly 114.0 99 170.0 99 170.0 137 114.0 137 thin fill=blue
pline 121.0 125 127.0 109 133.0 125 139.0 109 145.0 125 151.0 109 157.0 125 163.0 109 red
text 142.0 140.4 "cooling water" center size=6.6
line 170.0 117 244.0 117 red
poly 238.0 61 296.0 61 296.0 133 238.0 133 thin fill=cream
poly 248.0 113 286.0 113 286.0 121 248.0 121 thin fill=blue
poly 248.0 99 286.0 99 286.0 107 248.0 107 thin fill=blue
poly 248.0 85 286.0 85 286.0 93 248.0 93 thin fill=blue
poly 248.0 71 286.0 71 286.0 79 248.0 79 thin fill=blue
pline 244.0 117 290.0 117 290.0 103 244.0 103 244.0 89 290.0 89 290.0 75 266.0 75 266.0 51 red
poly 260.0 51 272.0 51 266.0 43 thin fill=cream
poly 240.0 43 240.0 7 292.0 7 292.0 43 thin fill=white
poly 241.0 8 291.0 8 291.0 21 241.0 21 thin fill=blue
arrow 266.0 41 266.0 27 blue
line 280.0 15 310.0 13 thin
dot 280.0 15
text 313.0 10.4 "liquid air" left size=6.8
line 269.0 48 310.0 45 thin
dot 269.0 48
text 313.0 42.4 "nozzle (Joule-Thomson expansion)" left size=6.8
line 284.0 96 310.0 95 thin
dot 284.0 96
text 313.0 92.4 "heat exchanger: cold air cools new air" left size=6.8
pline 240.0 35 218.0 35 218.0 61 blue
arrow 218.0 51 218.0 63 blue
pline 218.0 63 218.0 81 238.0 81 blue
pline 238.0 127 218.0 127 218.0 155 64.0 155 64.0 131 blue
arrow 64.0 141 64.0 129 blue
text 134.0 158.4 "cold air returns, 1 atm" center size=6.6
arrow 24.0 117 52.0 117 navy
text 26.0 100.4 "pure" center size=6.6
text 26.0 92.4 "dry air" center size=6.6
:::

**Working**

1. The air is freed from **CO_{2}** (KOH) and **water vapour** (drying agent). They would become solid and block the nozzle.
2. The compressor brings the air to about **200 atm**. Cooling water takes away the heat of compression.
3. The air flows through the **inner tube of the heat exchanger** to the nozzle and expands to about 20 atm (later to 1 atm). Its temperature falls by the Joule-Thomson effect.
4. The cold air flows back through the **outer tube** and cools the air that comes in. Then it goes back to the compressor.
5. In every round the air at the nozzle is colder. After some time a part of it becomes **liquid** (at about 78.8 K) and collects in a Dewar flask.

**Advantages:** simple, no moving parts at low temperature. **Disadvantage:** low efficiency. Air has an inversion temperature of about 600 K, so no cooling before the start is needed.

:::note Example 5 (yield of a Linde liquefier)
The enthalpy of the air is 505 kJ/kg at the entrance of the heat exchanger (200 atm, 300 K), 540 kJ/kg for the gas that leaves it (1 atm, 300 K) and 114 kJ/kg for the liquid. Which part of the air becomes liquid?
Energy balance: h_{in} = y h_{liquid} + (1 − y) h_{out}, so y = (h_{out} − h_{in})/(h_{out} − h_{liquid}) = 35/426 = 0.082 = **8.2 %**.
:::

# 4.8 Liquefaction of Helium and its Properties

Helium has the lowest boiling point (4.2 K) and an inversion temperature of about 40 K. It was first liquefied by **Kamerlingh Onnes in 1908**.

**Method:** pure helium is compressed to about 30 to 40 atm. It is cooled first by **liquid nitrogen (77 K)**, then by **liquid hydrogen** under low pressure (about 15 K). Now it is below its inversion temperature. In the heat exchanger and at the nozzle the **Joule-Thomson effect** with regenerative cooling makes it liquid. Modern (**Collins**) machines use expansion engines or turbines in place of liquid hydrogen.

:::fig Liquefaction of helium
type: draw
size: 460 111.4
poly 10 49 78 49 78 81 10 81 thin fill=cream
text 44 67.4 "compressor" center bold size=7
text 44 55.4 "He, 30 atm, 300 K" center size=6.8
poly 100 49 168 49 168 81 100 81 thin fill=pink
text 134 67.4 "liquid N_{2}" center bold size=7
text 134 55.4 "77 K" center size=6.8
poly 190 49 258 49 258 81 190 81 thin fill=lav
text 224 67.4 "liquid H_{2}" center bold size=7
text 224 55.4 "about 15 K" center size=6.8
poly 280 49 348 49 348 81 280 81 thin fill=green
text 314 67.4 "heat exchanger" center bold size=7
text 314 55.4 "6 K" center size=6.8
arrow 79 65 99 65 red
arrow 169 65 189 65 red
arrow 259 65 279 65 red
arrow 348 65 372 65 red
poly 374 69 374 61 380 65 thin fill=white
poly 386 69 386 61 380 65 thin fill=white
poly 362 43 362 7 400 7 400 43 thin fill=white
poly 363 8 399 8 399 21 363 21 thin fill=blue
arrow 380 59 380 27 blue
line 390 15 412 13 thin
dot 390.0 15
text 415 10.4 "4.2 K" left size=6.8
line 383 65 400 79 thin
dot 383.0 65
text 403 76.4 "nozzle" left size=6.8
pline 364.0 37 314.0 37 blue
arrow 314 37 314 48 blue
pline 314.0 81 314.0 95 44.0 95 blue
arrow 44 95 44 82 blue
text 180 99.4 "cold gas returns" center size=6.8
:::

## 4.8.1 Properties: helium I, helium II and superfluidity

- At the **λ point, 2.17 K,** liquid helium-4 changes from **helium I** (normal liquid) to **helium II** (superfluid). The curve of the specific heat has the shape of the letter λ.
- It does **not become solid** at normal pressure, even near 0 K. It needs more than 25 atm.
- It is very light: density 125 kg/m^{3} at 4.2 K; the density is largest near the λ point.
- The heat of evaporation is very small: about 20.7 J/g.

:::panel
**Superfluidity:** below 2.17 K helium II flows **without viscosity** through the finest capillaries.
:::

| Property of helium II | Explanation |
|---|---|
| **Zero viscosity** | Flows through gaps of 10^{−7} m without a pressure difference |
| **Film creep** (Rollin film) | A film about 30 nm thick climbs over the wall of a vessel, and the vessel becomes empty |
| **Very large heat conduction** | Some hundred times better than copper; so helium II evaporates without bubbles |
| **Fountain effect** | When one side is heated, the superfluid flows to it and shoots up like a fountain |
| **Second sound** | Temperature waves travel through the liquid |

**Two-fluid model:** helium II behaves like a mixture of a **normal** part and a **superfluid** part without entropy. The superfluid part grows from 0 at 2.17 K to 100 % at 0 K. Cause: Bose-Einstein condensation of the He-4 atoms.

# 4.9 Platinum Resistance Thermometer

**Principle:** the electrical resistance of pure platinum increases with temperature in a well-known way.

:::panel
**R_{t} = R_{0}(1 + αt + βt^{2})**, for a small range R_{t} = R_{0}(1 + αt)
**Platinum temperature: t_{p} = [(R_{t} − R_{0})/(R_{100} − R_{0})] × 100**
Pt100: R_{0} = 100 Ω, R_{100} = 138.5 Ω
:::

:::fig Platinum resistance thermometer and its bridge
type: draw
size: 460 139.6
poly 66.0 129.6 66.0 41.6 66.0 41.6 66.5 38 67.9 34.6 70.1 31.7 73.0 29.5 76.4 28.1 80.0 27.6 83.6 28.1 87.0 29.5 89.9 31.7 92.1 34.6 93.5 38 94.0 41.6 94.0 41.6 94.0 129.6 thin fill=white
poly 62.0 123.6 98.0 123.6 98.0 133.6 62.0 133.6 thin fill=grey
poly 74.0 39.6 86.0 39.6 86.0 81.6 74.0 81.6 thin fill=cream
pline 77.0 123.6 77.0 79.6 87.0 77.6 73.0 73.6 87.0 69.6 73.0 65.6 87.0 61.6 73.0 57.6 87.0 53.6 73.0 49.6 87.0 45.6 83.0 41.6 red
line 89.0 123.6 89.0 83.6 blue
line 83.0 123.6 83.0 81.6 red
line 71.0 123.6 71.0 83.6 blue
line 71.0 83.6 75.0 83.6 blue
line 86.0 59.6 114.0 53.6 thin
dot 86.0 59.6
text 117.0 51 "platinum wire on mica" left size=6.8
line 89.0 103.6 114.0 109.6 thin
dot 89.0 103.6
text 117.0 107 "compensating leads" left size=6.8
line 92.0 35.6 114.0 29.6 thin
dot 92.0 35.6
text 117.0 27 "silica tube" left size=6.8
text 100.0 7 "thermometer" center bold size=7
line 274.0 77.6 292.6 92.2 navy
pline 292.6 92.2 292.6 98.6 301.9 93.2 298.9 103.5 308.2 98.1 305.2 108.5 311.4 107 navy
line 311.4 107 330.0 121.6 navy
text 288.0 106 "P" center bold size=7.4
line 330.0 121.6 348.6 107 navy
pline 348.6 107 354.8 108.5 351.8 98.1 361.1 103.5 358.1 93.2 367.4 98.6 367.4 92.2 navy
line 367.4 92.2 386.0 77.6 navy
text 372.0 106 "Q" center bold size=7.4
line 274.0 77.6 292.6 63 navy
pline 292.6 63 298.8 64.5 295.8 54.1 305.1 59.5 302.1 49.2 311.4 54.6 311.4 48.2 navy
line 311.4 48.2 330.0 33.6 navy
text 288.0 44 "S" center bold size=7.4
line 330.0 33.6 348.6 48.2 navy
pline 348.6 48.2 348.6 54.6 357.9 49.2 354.9 59.5 364.2 54.1 361.2 64.5 367.4 63 navy
line 367.4 63 386.0 77.6 navy
text 372.0 44 "R_{t}" center bold size=7.4
line 330.0 121.6 330.0 85.6 navy
line 330.0 33.6 330.0 69.6 navy
circle 330.0 77.6 8.0 thin fill=cream
text 330.0 75 "G" center bold size=7.2
pline 274.0 77.6 254.0 77.6 254.0 15.6 324.0 15.6 navy
pline 386.0 77.6 406.0 77.6 406.0 15.6 332.0 15.6 navy
line 324.0 21.6 324.0 9.6 thick
line 332.0 18.6 332.0 12.6 thick
text 414.0 111 "P = Q" left size=7
:::

**Construction:** a thin, pure platinum wire is wound without inductance on a **mica** frame. It sits in a closed tube of silica or glass. Thick leads connect it to the bridge. A pair of **compensating leads** with the same resistance lies in the opposite arm of the bridge, so changes of the lead resistance have no effect.

**Working:** the wire is one arm of a **Callendar-Griffiths bridge** (a Wheatstone bridge) with P = Q. At balance the resistance of the wire is R_{t} = S + 2lρ (l = way of the sliding contact, ρ = resistance per cm of the bridge wire).

**Advantages:** exact (0.01 K and better), stable, wide range (about 14 K to 1200 K). **Limits:** slow because of its heat capacity; below 14 K the resistance is nearly constant, so germanium or carbon resistors are used.

:::note Example 6 (platinum thermometer)
A thermometer has 5.00 Ω at 0 °C and 6.93 Ω at 100 °C. In a cold bath it shows 3.45 Ω. Find the temperature on the platinum scale.
t_{p} = (3.45 − 5.00)/(6.93 − 5.00) × 100 = −1.55/1.93 × 100 = **−80.3 °C**.
:::

# 4.10 Applications of Cryogenics

## 4.10.1 Aerospace

- **Rocket fuel:** liquid hydrogen (20 K) with liquid oxygen (90 K) has the highest specific impulse of the common fuels (about 450 s). ISRO uses cryogenic upper stages in GSLV and LVM3.
- Liquids need much less space than the gases: 1 litre of liquid oxygen gives about 860 litres of gas.
- **Cooling of infrared detectors** in satellites and telescopes (James Webb: below 7 K for the MIRI instrument).
- Tests of parts in space simulation chambers; breathing oxygen; pressure gas for tanks.

**Problems:** boil-off, brittle metals at low temperature, thermal stress, leaks, danger of explosion.

## 4.10.2 Dewar flask

A **Dewar flask** (James Dewar, 1892) keeps liquid gases for a long time.

:::fig Dewar flask
type: draw
size: 460 131
poly 86 107 86 17 94 7 146 7 154 17 154 107 132 115 132 125 108 125 108 115 thin fill=grey
poly 90 105 90 19 96 11 144 11 150 19 150 105 129 113 129 121 111 121 111 113 thin fill=white
poly 96 101 96 23 101 17 139 17 144 23 144 101 127 109 127 125 113 125 113 109 thin fill=grey
poly 99 99 99 24 103 20 137 20 141 24 141 99 125 107 125 125 115 125 115 107 thin fill=white
poly 99 79 99 24 103 20 137 20 141 24 141 79 thin fill=blue
line 130 45 172 41 thin
dot 130.0 45
text 175 38.4 "liquid gas" left size=6.8
line 147 65 172 65 thin
dot 147.0 65
text 175 62.4 "vacuum" left size=6.8
line 152 87 172 89 thin
dot 152.0 87
text 175 86.4 "silvered double wall" left size=6.8
line 123 117 172 113 thin
dot 123.0 117
text 175 110.4 "narrow neck, loose stopper" left size=6.8
poly 306 9 394 9 394 107 306 107 thin fill=grey
poly 311 14 389 14 389 107 311 107 thin fill=pink
poly 326 25 374 25 374 107 326 107 thin fill=grey
poly 331 30 369 30 369 107 331 107 thin fill=white
poly 331 30 369 30 369 73 331 73 thin fill=blue
poly 302 107 398 107 398 113 302 113 thin fill=grey
text 350 48.4 "He" center bold size=7.4
text 350 38.4 "4.2 K" center size=6.6
text 318.5 52.4 "N_{2}" center size=6.6
text 381.5 52.4 "N_{2}" center size=6.6
text 350 118.4 "for liquid helium" center bold size=7
line 383 35 404 31 thin
dot 383.0 35
text 407 28.4 "77 K" left size=6.8
:::

| Way of heat flow | How it is reduced |
|---|---|
| Conduction | **Vacuum** between the walls, thin long neck of glass or steel |
| Convection | Vacuum |
| Radiation | **Silvered walls**, many layers of foil (superinsulation) |

The neck is open or has a safety valve, so that the vapour can leave. A tightly closed vessel would explode. For liquid helium a second flask with **liquid nitrogen** stands around the first one: the radiation then comes from 77 K instead of 300 K, which is (300/77)^{4} = 230 times weaker.

:::note Example 7 (boil-off of liquid nitrogen)
Heat of 5.0 W flows into a Dewar flask with liquid nitrogen (heat of evaporation 199 kJ/kg, density 807 kg/m^{3}). How much evaporates per day?
m = 5.0 × 86 400/199 000 = 2.17 kg per day. Volume = 2.17/807 = 2.69 × 10^{−3} m^{3} = **2.7 litres per day**.
:::

## 4.10.3 Other applications

- **Medicine:** cryosurgery, storage of blood, cells and vaccines, cooling of MRI magnets.
- **Food:** quick freezing with liquid nitrogen.
- **Industry:** oxygen for steel making, shrink fitting, cryogenic treatment of tool steel, grinding of plastics.
- **Science:** superconductors, particle accelerators, quantum computers.

# 4.11 Practice (with answers)

:::panel
1. Below which temperature do we speak of cryogenics? (**about 123 K**)
2. Find the Carnot efficiency between 400 K and 300 K. (**25 %**)
3. Which quantity is constant in the porous plug experiment? (**enthalpy**)
4. What happens to a gas above its inversion temperature? (**it is heated**)
5. T_{B} of a gas is 330 K. Find T_{i}. (**660 K**)
6. What is μ for an ideal gas? (**0**)
7. Which three gases are used in the cascade process? (**methyl chloride, ethylene, oxygen**)
8. Why is CO_{2} removed in the Linde process? (**it would freeze and block the nozzle**)
9. At which temperature does helium become superfluid? (**2.17 K**)
10. A Pt100 shows 107.7 Ω. Find the temperature. (**20 °C**)
:::

# 4.12 Quick Revision

:::panel
**Carnot:** η = 1 − T_{2}/T_{1}; no engine is better than a reversible one; COP = T_{2}/(T_{1} − T_{2}).
**Joule-Thomson:** H constant; δT = [(P_{1} − P_{2})/C_{p}](2a/(RT) − b); T_{i} = 2a/(Rb).
**μ** = (1/C_{p})[T(∂V/∂T)_{P} − V]: > 0 cooling, 0 at T_{i}, < 0 heating.
**Cascade:** CH_{3}Cl → C_{2}H_{4} → O_{2}. **Linde:** Joule-Thomson + regenerative cooling.
**Helium:** 4.2 K, λ point 2.17 K, superfluid: no viscosity, film creep, fountain effect.
**PRT:** R_{t} = R_{0}(1 + αt + βt^{2}). **Dewar:** vacuum, silvered walls.
:::

# 4.13 Important Exam Questions

:::panel
1. State the laws of thermodynamics. What is cryogenics?
2. Explain the Carnot cycle and derive its efficiency. State Carnot's principle.
3. What is the Joule-Thomson effect? Derive the expression for the change of temperature and discuss the three cases.
4. Describe the porous plug experiment with theory and results.
5. Give the thermodynamical analysis of the Joule-Thomson effect.
6. Describe the liquefaction of oxygen by the cascade process.
7. Describe Linde's air liquefier with a neat diagram.
8. Explain the liquefaction of helium and its properties. What is superfluidity?
9. Describe the construction and working of a platinum resistance thermometer.
10. Explain the applications of cryogenics in aerospace. Describe the Dewar flask.
11. Numericals: Carnot efficiency, inversion temperature, Joule-Thomson cooling, platinum temperature.
:::
