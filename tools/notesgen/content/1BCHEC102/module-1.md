---
code: 1BCHEC102
subject: Applied Chemistry for Sustainable Structures and Material Design
scheme: VTU 2025 Scheme
module: 1
title: Energy Systems and Green Fuels
syllabus: Electrochemistry: introduction, electrode potential, overview of the Nernst equation, concentration cell, numerical problems on concentration cells. Energy systems: introduction, classification of batteries, characteristics of a battery: capacity, power density, cell balancing and cycle life. Construction, working and applications of the lithium-ion battery. Fuel cell: definition, difference between battery and fuel cell, construction, working and applications of the solid oxide fuel cell, silicon solar cell. Green fuels: introduction, production of green hydrogen by photocatalytic water splitting by TiO2 catalyst and its advantages.
---

# 1.1 Electrode Potential

When a metal is dipped into a solution of its ions, a **potential difference** is formed at the boundary: the **electrode potential**. If the metal goes into solution, M → M^{n+} + ne^{−}, it becomes negative. If ions are deposited, it becomes positive.

**Standard electrode potential E°:** potential at 1 M ion concentration, 298 K and 1 bar, measured against the standard hydrogen electrode (E° = 0 V).

| Electrode | E° (V) | Meaning |
|---|---|---|
| Li^{+}/Li | −3.04 | Gives electrons very easily: anode of batteries |
| Mg^{2+}/Mg | −2.37 | Sacrificial anode |
| Al^{3+}/Al | −1.66 | Protected by its oxide |
| Zn^{2+}/Zn | −0.76 | Protects iron |
| Fe^{2+}/Fe | −0.44 | Rusts |
| H^{+}/H_{2} | 0.00 | Reference |
| Cu^{2+}/Cu | +0.34 | Noble |
| Ag^{+}/Ag | +0.80 | Very noble |

**Electrochemical cells:** in a **galvanic cell** a chemical reaction gives electricity (battery); in an **electrolytic cell** electricity causes a reaction (plating). **E_{cell} = E_{cathode} − E_{anode}**.

# 1.2 Nernst Equation

The **electrode potential depends on the concentration** of the ions and on temperature. For a reduction half-reaction **M^{n+} + ne^{−} → M**, the **Nernst equation** is

**E = E° + (2.303RT/nF) log[M^{n+}]**

where E° is the **standard electrode potential** (at 1 M, 298 K), R = 8.314 J/(mol K), F = 96,485 C/mol and n = number of electrons transferred. At **298 K**, 2.303RT/F = 0.0591 V, so

**E = E° + (0.0591/n) log[M^{n+}]**

For a whole cell reaction with reaction quotient Q: **E_{cell} = E°_{cell} − (0.0591/n) log Q** at 298 K. The Nernst equation shows that the potential **increases with the concentration of the metal ion** and lets us calculate cell voltages at non-standard concentrations.

:::note Example 1
Calculate the potential of a zinc electrode dipped in 0.01 M ZnSO_{4} at 298 K (E°(Zn^{2+}/Zn) = −0.76 V).
E = −0.76 + (0.0591/2) log(0.01) = −0.76 + (0.02955)(−2) = **−0.819 V**
:::

:::note Example 2
Find the emf of the Daniell cell Zn | Zn^{2+}(0.1 M) || Cu^{2+}(0.01 M) | Cu at 298 K. E°(Zn) = −0.76 V, E°(Cu) = +0.34 V.
E°_{cell} = 0.34 − (−0.76) = 1.10 V.  Cell reaction: Zn + Cu^{2+} → Zn^{2+} + Cu,  Q = [Zn^{2+}]/[Cu^{2+}] = 10
E_{cell} = 1.10 − (0.0591/2) log 10 = 1.10 − 0.0296 = **1.070 V**
:::


**Derivation in short:** the work of the cell is the free energy: ΔG = −nFE and ΔG° = −nFE°. With ΔG = ΔG° + RT ln Q: −nFE = −nFE° + RT ln([M]/[M^{n+}]). Divide by −nF, and [M] = 1: **E = E° + (RT/nF) ln[M^{n+}]**.

# 1.3 Concentration Cell

:::fig Copper concentration cell
type: draw
size: 460 146
poly 61 22.6 145 22.6 145 69.6 61 69.6 thin fill=cream
pline 57.0 89.6 60.0 87.6 60.0 21.6 146.0 21.6 146.0 87.6 149.0 89.6 navy
poly 85.5 31.6 94.5 31.6 94.5 105.6 85.5 105.6 thin fill=pink
text 103 7 "C_{1}: dilute" center bold size=6.8
text 72 55 "Cu^{2+}" center size=6.8
poly 231 22.6 315 22.6 315 69.6 231 69.6 thin fill=blue
pline 227.0 89.6 230.0 87.6 230.0 21.6 316.0 21.6 316.0 87.6 319.0 89.6 navy
poly 281.5 31.6 290.5 31.6 290.5 105.6 281.5 105.6 thin fill=pink
text 273 7 "C_{2}: concentrated" center bold size=6.8
text 302 55 "Cu^{2+}" center size=6.8
poly 112 45.6 112 85.6 264 85.6 264 45.6 254 45.6 254 76.6 122 76.6 122 45.6 thin fill=cream
text 188 78.5 "salt bridge" center size=6.4
pline 90.0 105.6 90.0 123.6 172.0 123.6 navy
pline 204.0 123.6 286.0 123.6 286.0 105.6 navy
circle 188.0 123.6 13.0 thin fill=cream
text 188 121 "V" center bold size=7.4
arrow 112 129.6 146 129.6 red
text 129 134 "electrons" center size=6.4
text 60 95 "anode (−)" right size=6.8
text 318 95 "cathode (+)" left size=6.8
text 346 71 "anode: Cu loses 2e^{−}" left size=6.8
text 346 59 "C_{1} increases" left size=6.8
text 346 43 "cathode: Cu^{2+} takes 2e^{−}" left size=6.8
text 346 31 "C_{2} decreases" left size=6.8
:::

A **concentration cell** has **two identical electrodes** dipped in solutions of the **same electrolyte at different concentrations**. The emf arises only from the difference in concentration. For example, two copper rods in CuSO_{4} solutions of concentrations C_{1} and C_{2} (C_{2} > C_{1}), connected by a salt bridge:

**Cu | Cu^{2+}(C_{1}) || Cu^{2+}(C_{2}) | Cu**

- **Anode (left, lower concentration C_{1}):** copper dissolves, Cu → Cu^{2+} + 2e^{−}, increasing C_{1}.
- **Cathode (right, higher concentration C_{2}):** copper deposits, Cu^{2+} + 2e^{−} → Cu, decreasing C_{2}.
- Electrons flow from the dilute side to the concentrated side through the external wire. The cell works until the two concentrations become **equal**, and then the emf becomes zero.

**EMF of a concentration cell:** applying the Nernst equation to both electrodes,

E_{cell} = E_{right} − E_{left} = [E° + (0.0591/n) log C_{2}] − [E° + (0.0591/n) log C_{1}]

**E_{cell} = (0.0591/n) log(C_{2}/C_{1})**   (at 298 K)

The emf is positive only if C_{2} > C_{1}: the electrode in the **more concentrated** solution is the **cathode**. E° does not appear, since both electrodes are the same.

**Applications of concentration cells:** pH measurement (glass electrode), corrosion due to differential aeration, oxygen sensors (lambda sensors in cars) and ion-selective electrodes.

:::note Example 3
Calculate the emf of Cu | CuSO_{4}(0.01 M) || CuSO_{4}(0.1 M) | Cu at 298 K.
E = (0.0591/2) log(0.1/0.01) = 0.02955 × 1 = **0.0296 V**
:::

:::note Example 4
The emf of the cell Ag | AgNO_{3}(0.0025 M) || AgNO_{3}(x M) | Ag is 0.10 V at 298 K. Find x.
0.10 = (0.0591/1) log(x/0.0025) ⇒ log(x/0.0025) = 1.692 ⇒ x/0.0025 = 49.2 ⇒ **x = 0.123 M**
:::

:::note Example 5
Calculate the emf of the concentration cell Zn | ZnSO_{4}(0.005 M) || ZnSO_{4}(0.5 M) | Zn at 25 °C. Which electrode is the anode?
E = (0.0591/2) log(0.5/0.005) = 0.02955 × log 100 = 0.02955 × 2 = **0.0591 V**. The electrode in **0.005 M** (dilute) solution is the anode.
:::

# 1.4 Batteries: Classification and Characteristics

A **battery** consists of one or more electrochemical cells. It stores **chemical energy** and gives it back as **electrical energy**.

| Type | Description | Examples |
|---|---|---|
| **Primary** | Reaction cannot be reversed; used once | Zn-MnO_{2} dry cell, alkaline cell, Li-MnO_{2} coin cell |
| **Secondary** | Reaction is **reversible**: can be charged again (storage battery) | Lead-acid, Ni-MH, **Li-ion**, Na-ion |
| **Reserve** | One part (often the electrolyte) is kept separate and added before use: very long storage | Mg-AgCl (activated by sea water), Zn-Ag_{2}O; missiles, emergency lamps |

## 1.4.1 Characteristics

| Characteristic | Meaning |
|---|---|
| **Capacity** | Charge that the battery gives: **C = It** (A h). It depends on the mass of the active material: **C = wnF/(3600 M)** |
| **Power density** | Power per mass: **P = EI/m** (W/kg). Important for acceleration |
| **Energy density** | Energy per mass: E × C/m (W h/kg). Important for the range |
| **Shelf life** | Time that a battery can be stored without losing its capacity (self-discharge, corrosion) |
| **Cycle life** | Number of charge and discharge cycles until the capacity falls to **80 %** |

:::note Example 6 (theoretical capacity of graphite)
In a Li-ion cell graphite takes one Li for six C atoms (LiC_{6}). Find the capacity per gram of carbon.
M = 6 × 12 = 72 g/mol, n = 1. C = 1 × 1 × 96 485/(3600 × 72) = 0.372 A h/g = **372 mA h/g**.
:::

:::note Example 7 (power and energy density)
A cell of 45 g has 3.7 V and 2.5 A h. It gives a current of 5.0 A. Find the power density, the energy density and the time.
P/m = 3.7 × 5.0/0.045 = **411 W/kg**. E/m = 3.7 × 2.5/0.045 = **206 W h/kg**. t = 2.5/5.0 = **0.5 h**.
:::

# 1.5 Cell Balancing

A battery pack has many cells in series. The cells are never exactly equal: capacity, temperature and self-discharge differ a little. The weakest cell is **full first and empty first**. It limits the whole pack and can be overcharged (heat, fire).

**Cell balancing** brings all cells to the **same state of charge**. It is done by the **battery management system (BMS)**.

:::fig Cells of a pack before and after balancing
type: draw
size: 460 102
poly 18 25.6 40 25.6 40 79.6 18 79.6 thin fill=white
poly 18 25.6 40 25.6 40 55.6 18 55.6 thin fill=pink
poly 25 79.6 33 79.6 33 83.6 25 83.6 thin fill=grey
poly 48 25.6 70 25.6 70 79.6 48 79.6 thin fill=white
poly 48 25.6 70 25.6 70 71.6 48 71.6 thin fill=pink
poly 55 79.6 63 79.6 63 83.6 55 83.6 thin fill=grey
poly 78 25.6 100 25.6 100 79.6 78 79.6 thin fill=white
poly 78 25.6 100 25.6 100 63.6 78 63.6 thin fill=green
poly 85 79.6 93 79.6 93 83.6 85 83.6 thin fill=grey
poly 108 25.6 130 25.6 130 79.6 108 79.6 thin fill=white
poly 108 25.6 130 25.6 130 65.6 108 65.6 thin fill=green
poly 115 79.6 123 79.6 123 83.6 115 83.6 thin fill=grey
text 74 9 "before" center bold size=6.8
text 29 90 "weak" center size=6.4
text 59 90 "full" center size=6.4
arrow 144 53.6 164 53.6 red
poly 168 25.6 190 25.6 190 79.6 168 79.6 thin fill=white
poly 168 25.6 190 25.6 190 63.6 168 63.6 thin fill=green
poly 175 79.6 183 79.6 183 83.6 175 83.6 thin fill=grey
poly 198 25.6 220 25.6 220 79.6 198 79.6 thin fill=white
poly 198 25.6 220 25.6 220 63.6 198 63.6 thin fill=green
poly 205 79.6 213 79.6 213 83.6 205 83.6 thin fill=grey
poly 228 25.6 250 25.6 250 79.6 228 79.6 thin fill=white
poly 228 25.6 250 25.6 250 63.6 228 63.6 thin fill=green
poly 235 79.6 243 79.6 243 83.6 235 83.6 thin fill=grey
poly 258 25.6 280 25.6 280 79.6 258 79.6 thin fill=white
poly 258 25.6 280 25.6 280 63.6 258 63.6 thin fill=green
poly 265 79.6 273 79.6 273 83.6 265 83.6 thin fill=grey
text 224 9 "after balancing" center bold size=6.8
poly 322 23.6 356 23.6 356 47.6 322 47.6 thin fill=green
text 339 33 "cell 2" center size=6.6
poly 322 57.6 356 57.6 356 81.6 322 81.6 thin fill=green
text 339 67 "cell 1" center size=6.6
line 339 47.6 339 57.6 navy
pline 356.0 43.6 376.0 43.6 376.0 40.6 navy
poly 372 30.6 380 30.6 380 40.6 372 40.6 thin fill=pink
pline 376.0 30.6 376.0 27.6 356.0 27.6 navy
pline 356.0 77.6 376.0 77.6 376.0 74.6 navy
poly 372 64.6 380 64.6 380 74.6 372 74.6 thin fill=pink
pline 376.0 64.6 376.0 61.6 356.0 61.6 navy
line 376 69.6 390 87.6 thin
dot 376.0 69.6
text 393 85 "resistor" left size=6.8
poly 402 35.6 446 35.6 446 65.6 402 65.6 thin fill=blue
text 424 51 "BMS" center bold size=7
text 424 41 "control" center size=6.4
arrow 402 49.6 382 35.6 red
arrow 402 53.6 382 67.6 red
text 382 7 "passive balancing" center bold size=6.8
:::

| | Passive balancing | Active balancing |
|---|---|---|
| **Method** | The extra charge of the fuller cells is burnt in a resistor | The charge is moved to weaker cells with capacitors or coils |
| **Loss** | Heat | Small |
| **Price** | Low, simple | High, complicated |
| **Use** | E-bikes, phones, many cars | Large packs, solar storage |

**Advantages of balancing:** more usable capacity, longer cycle life, safety.

:::note Example 8 (passive balancing)
One cell of a pack (50 A h, 3.7 V) has 2 % more charge than the others. The balancing current is 0.10 A. How long does it take, and how much energy is lost?
Extra charge = 0.02 × 50 = 1.0 A h. t = 1.0/0.10 = **10 h**. Energy = 1.0 × 3.7 = **3.7 W h**.
:::

# 1.6 Lithium-Ion Battery

:::fig Lithium-ion battery during discharge
type: draw
size: 460 140
poly 60 21.6 300 21.6 300 97.6 60 97.6 thin fill=blue
line 76 31.6 118 31.6 thick
circle 90.0 38.6 3.0 thin fill=pink
line 76 45.6 118 45.6 thick
circle 104.0 52.6 3.0 thin fill=pink
line 76 59.6 118 59.6 thick
circle 90.0 66.6 3.0 thin fill=pink
line 76 73.6 118 73.6 thick
circle 104.0 80.6 3.0 thin fill=pink
line 76 87.6 118 87.6 thick
poly 242 27.6 284 27.6 284 34.6 242 34.6 thin fill=lav
circle 256.0 38.2 3.0 thin fill=pink
poly 242 41.6 284 41.6 284 48.6 242 48.6 thin fill=lav
circle 268.0 52.2 3.0 thin fill=pink
poly 242 55.6 284 55.6 284 62.6 242 62.6 thin fill=lav
circle 256.0 66.2 3.0 thin fill=pink
poly 242 69.6 284 69.6 284 76.6 242 76.6 thin fill=lav
circle 268.0 80.2 3.0 thin fill=pink
poly 242 83.6 284 83.6 284 90.6 242 90.6 thin fill=lav
poly 62 25.6 70 25.6 70 93.6 62 93.6 thin fill=cream
poly 290 25.6 298 25.6 298 93.6 290 93.6 thin fill=grey
line 180 23.6 180 95.6 dash
line 184 23.6 184 95.6 dash
circle 140.0 45.6 4.4 thin fill=pink
text 140 43 "+" center bold size=6
arrow 147 45.6 172 45.6 red
arrow 190 45.6 222 45.6 red
circle 140.0 73.6 4.4 thin fill=pink
text 140 71 "+" center bold size=6
arrow 147 73.6 172 73.6 red
arrow 190 73.6 222 73.6 red
text 206 81 "Li^{+}" center bold size=7
pline 66.0 93.6 66.0 117.6 166.0 117.6 navy
pline 198.0 117.6 294.0 117.6 294.0 93.6 navy
poly 166 110.6 198 110.6 198 124.6 166 124.6 thin fill=cream
text 182 115 "load" center size=6.8
arrow 96 123.6 130 123.6 red
text 113 128 "electrons" center size=6.6
text 97 7 "anode: graphite" center bold size=6.8
text 263 7 "cathode: LiCoO_{2}" center bold size=6.8
text 182 7 "separator" center size=6.6
line 64 61.6 40 61.6 thin
dot 64.0 61.6
text 37 59 "Cu foil" right size=6.8
line 296 61.6 322 61.6 thin
dot 296.0 61.6
text 325 59 "Al foil" left size=6.8
line 210 31.6 322 31.6 thin
dot 210.0 31.6
text 325 29 "LiPF_{6} in organic solvent" left size=6.8
text 322 95 "Discharge: Li^{+} goes" left size=6.6
text 322 85 "from anode to cathode" left size=6.6
text 322 75 "Charge: back again" left size=6.6
:::

**Construction:**

- **Anode (negative):** **graphite** coated on a copper foil current collector; lithium atoms are stored (intercalated) between graphite layers as Li_{x}C_{6}.
- **Cathode (positive):** a lithium metal oxide, typically **lithium cobalt oxide LiCoO_{2}** (also LiFePO_{4}, LiMn_{2}O_{4} or NMC), coated on an aluminium foil current collector.
- **Electrolyte:** a lithium salt such as **LiPF_{6}** dissolved in organic carbonates (ethylene carbonate + dimethyl carbonate).
- **Separator:** a thin **microporous polyethylene/polypropylene** film that keeps the electrodes apart but lets Li^{+} ions pass.

**Working ("rocking-chair" battery):** Li^{+} ions shuttle between the two electrodes, while electrons flow through the external circuit.

**During discharge:**

- Anode: **Li_{x}C_{6} → x Li^{+} + x e^{−} + 6C**
- Cathode: **Li_{1−x}CoO_{2} + x Li^{+} + x e^{−} → LiCoO_{2}**
- Overall: **Li_{x}C_{6} + Li_{1−x}CoO_{2} → 6C + LiCoO_{2}**   (cell voltage about 3.7 V)

During **charging**, an external source drives the reactions in reverse: Li^{+} leaves LiCoO_{2} and is intercalated back into graphite.

**Advantages:** high voltage (3.6-3.7 V), **high energy density** (150-270 W h/kg), lightweight, no memory effect, low self-discharge, long cycle life. **Disadvantages:** cost, safety risk (overheating, **thermal runaway**) if overcharged or damaged, needs a battery management system, uses limited resources (lithium, cobalt). **Applications:** mobile phones, laptops, cameras, wearables, **electric vehicles**, e-bikes, power tools, grid energy storage.

# 1.7 Fuel Cell and Battery Compared

A **fuel cell** is an electrochemical device that **continuously converts the chemical energy of a fuel** (H_{2}, CH_{4}, methanol) and an **oxidant** (O_{2} or air) **directly into electricity**, as long as fuel and oxidant are supplied. For a hydrogen fuel cell:

**Anode: 2H_{2} → 4H^{+} + 4e^{−}   Cathode: O_{2} + 4H^{+} + 4e^{−} → 2H_{2}O   Overall: 2H_{2} + O_{2} → 2H_{2}O**

Fuel cells are efficient (they are not limited by the Carnot efficiency of heat engines) and the only product of a hydrogen fuel cell is water.

| Feature | Fuel cell | Battery |
|---|---|---|
| Source of reactants | Fuel and oxidant supplied **continuously from outside** | Reactants **stored inside** the cell |
| Operation | Works as long as fuel is supplied; never "runs down" | Delivers energy until reactants are used up |
| Recharging | Not recharged; refuelled | Secondary batteries are recharged electrically; primary ones discarded |
| Energy storage | Energy is stored in the fuel tank, separately from the device | Energy stored within the electrodes |
| Products | Water (H_{2}-O_{2}), CO_{2} for carbon fuels | Products remain inside the cell |
| Examples | H_{2}-O_{2}, SOFC, PEMFC, methanol fuel cell | Li-ion, lead-acid, Na-ion |

# 1.8 Solid Oxide Fuel Cell (SOFC)

:::fig Solid oxide fuel cell
type: draw
size: 460 137.6
poly 96 32.6 140 32.6 140 102.6 96 102.6 thin fill=pink
poly 140 32.6 180 32.6 180 102.6 140 102.6 thin fill=cream
poly 180 32.6 224 32.6 224 102.6 180 102.6 thin fill=blue
circle 104.0 40.6 3.2 thin fill=white
circle 188.0 40.6 3.2 thin fill=white
circle 118.0 40.6 3.2 thin fill=white
circle 202.0 40.6 3.2 thin fill=white
circle 132.0 40.6 3.2 thin fill=white
circle 216.0 40.6 3.2 thin fill=white
circle 104.0 57.6 3.2 thin fill=white
circle 188.0 57.6 3.2 thin fill=white
circle 118.0 57.6 3.2 thin fill=white
circle 202.0 57.6 3.2 thin fill=white
circle 132.0 57.6 3.2 thin fill=white
circle 216.0 57.6 3.2 thin fill=white
circle 104.0 74.6 3.2 thin fill=white
circle 188.0 74.6 3.2 thin fill=white
circle 118.0 74.6 3.2 thin fill=white
circle 202.0 74.6 3.2 thin fill=white
circle 132.0 74.6 3.2 thin fill=white
circle 216.0 74.6 3.2 thin fill=white
circle 104.0 91.6 3.2 thin fill=white
circle 188.0 91.6 3.2 thin fill=white
circle 118.0 91.6 3.2 thin fill=white
circle 202.0 91.6 3.2 thin fill=white
circle 132.0 91.6 3.2 thin fill=white
circle 216.0 91.6 3.2 thin fill=white
arrow 178 56.6 142 56.6 red
arrow 178 78.6 142 78.6 red
text 160 61 "O^{2−}" center bold size=7.2
text 160 83 "O^{2−}" center bold size=7.2
arrow 52 88.6 92 88.6 red
text 72 93 "H_{2}, CO" center size=6.8
arrow 92 46.6 52 46.6 navy
text 70 36 "H_{2}O, CO_{2}" center size=6.6
arrow 268 88.6 228 88.6 blue
text 250 93 "air (O_{2})" center size=6.8
pline 118.0 102.6 118.0 124.6 142.0 124.6 navy
pline 178.0 124.6 202.0 124.6 202.0 102.6 navy
poly 142 117.6 178 117.6 178 131.6 142 131.6 thin fill=green
text 160 122 "load" center size=6.6
arrow 122 110.6 140 110.6 red
text 148 108 "e^{−}" left size=6.8
text 118 18 "anode" center bold size=6.8
text 160 18 "electrolyte" center bold size=6.8
text 202 18 "cathode" center bold size=6.8
text 118 7 "Ni-YSZ" center size=6.4
text 160 7 "YSZ" center size=6.4
text 202 7 "LSM" center size=6.4
text 300 96 "cathode:" left bold size=6.8
text 300 86 "O_{2} + 4e^{−} gives 2O^{2−}" left size=7
text 300 68 "anode:" left bold size=6.8
text 300 58 "2H_{2} + 2O^{2−} gives 2H_{2}O + 4e^{−}" left size=7
text 300 38 "600 to 1000 °C" left size=7
:::

**Construction:**

- **Electrolyte:** a dense **solid ceramic oxide**, usually **yttria-stabilised zirconia (YSZ, ZrO_{2} with Y_{2}O_{3})**, which conducts **oxide ions (O^{2−})** at high temperature (about **600-1000 °C**).
- **Cathode (air electrode):** a porous perovskite such as **lanthanum strontium manganite (LSM)**.
- **Anode (fuel electrode):** a porous **nickel-YSZ cermet**.
- Cells are stacked with **interconnects** (ceramic or stainless steel) in planar or tubular designs.

**Working principle:**

- At the **cathode**, oxygen from air is reduced: **O_{2} + 4e^{−} → 2O^{2−}**
- The **O^{2−} ions move through the solid electrolyte** to the anode.
- At the **anode**, the fuel is oxidised: **2H_{2} + 2O^{2−} → 2H_{2}O + 4e^{−}** (with carbon monoxide: CO + O^{2−} → CO_{2} + 2e^{−})
- **Overall:** **2H_{2} + O_{2} → 2H_{2}O**. Electrons flow from the anode through the external load to the cathode.

**Applications:** stationary power generation for buildings, hospitals and **data centres**; **combined heat and power (CHP)** systems (the hot exhaust is reused, raising total efficiency to 80% or more); auxiliary power units in vehicles and ships; military and remote power. Because of the high temperature, SOFCs can use **natural gas, biogas, CO and other hydrocarbons** directly (internal reforming) and do not need expensive platinum catalysts.

**Limitations:** **high operating temperature** causes slow start-up and makes them unsuitable for frequent on-off use (portable devices, cars); thermal-expansion mismatch causes **cracking**; sealing problems; expensive heat-resistant materials; gradual degradation of electrodes.


:::note Example 9 (voltage and hydrogen of a fuel cell)
a) For H_{2} + ½O_{2} → H_{2}O, ΔG = −237 kJ/mol (25 °C). Find the voltage. b) A cell gives 100 A. How much hydrogen does it need per hour?
a) E = 237 000/(2 × 96 485) = **1.23 V**. b) n = 100 × 3600/(2 × 96 485) = 1.87 mol, mass = 1.87 × 2.016 = **3.8 g**.
:::

# 1.9 Solar Photovoltaic Cell

:::fig Silicon solar cell
type: draw
size: 460 129
poly 70 17.6 250 17.6 250 25.6 70 25.6 thin fill=grey
poly 70 25.6 250 25.6 250 61.6 70 61.6 thin fill=pink
poly 70 61.6 250 61.6 250 75.6 70 75.6 thin fill=blue
poly 70 75.6 250 75.6 250 79.6 70 79.6 thin fill=lav
poly 84 79.6 92 79.6 92 86.6 84 86.6 thin fill=grey
poly 120 79.6 128 79.6 128 86.6 120 86.6 thin fill=grey
poly 156 79.6 164 79.6 164 86.6 156 86.6 thin fill=grey
poly 192 79.6 200 79.6 200 86.6 192 86.6 thin fill=grey
poly 228 79.6 236 79.6 236 86.6 228 86.6 thin fill=grey
line 70 61.6 250 61.6 dash
arrow 100 113.6 112 83.6 gold
arrow 136 113.6 148 83.6 gold
arrow 172 113.6 184 83.6 gold
arrow 208 113.6 220 83.6 gold
text 160 117 "sunlight" center size=6.8
circle 130.0 57.6 3.2 thin fill=blue
text 130 55 "−" center bold size=5.6
arrow 130 61.6 130 73.6 red
circle 146.0 57.6 3.0 thin fill=white
text 146 55 "+" center bold size=5.6
arrow 146 53.6 146 31.6 red
text 180 41 "p-type silicon" center size=6.8
text 190 66 "n-type silicon" center size=6.8
text 160 7 "back contact (Al)" center size=6.6
text 66 83 "metal grid" right size=6.6
text 66 73 "anti-reflection" right size=6.6
text 66 61 "junction" right size=6.6
pline 236.0 86.6 236.0 97.6 296.0 97.6 296.0 73.6 navy
poly 286 41.6 306 41.6 306 73.6 286 73.6 thin fill=cream
text 296 55 "load" center size=6.6
pline 296.0 41.6 296.0 21.6 250.0 21.6 navy
arrow 260 104.6 284 104.6 red
text 272 109 "electrons" center size=6.4
poly 356 79.6 444 79.6 444 95.6 356 95.6 thin fill=blue
poly 356 21.6 444 21.6 444 37.6 356 37.6 thin fill=pink
text 400 85 "conduction band" center size=6.4
text 400 27 "valence band" center size=6.4
arrow 386 37.6 386 79.6 red
text 392 56 "hν > E_{g} = 1.12 eV" left size=6.4
:::

**Construction (crystalline silicon cell):**

- A thin **n-type** silicon layer (phosphorus-doped emitter) on top of a thicker **p-type** silicon base (boron-doped), forming a **p-n junction** close to the surface.
- An **anti-reflection coating** (silicon nitride) and a textured surface to reduce reflection.
- A **front metal grid** (thin silver fingers) to collect current while letting light in, and a **back contact** (aluminium) covering the rear.
- Cells are connected in series and encapsulated (glass, EVA) to form **modules/panels**.

**Working principle:**

1. Photons with energy greater than the band gap of silicon (**1.12 eV**, i.e. λ < about 1100 nm) are absorbed and create **electron-hole pairs**.
2. The **built-in electric field** of the p-n junction separates them: electrons move to the n-side and holes to the p-side.
3. This charge separation produces a **photovoltage** (about 0.6 V per silicon cell); when an external load is connected, a **current** flows from the cell through the load.

**Applications:** rooftop and grid-scale solar power, solar water pumps, street lights, calculators and watches, satellites and space stations, and powering **remote IoT sensors**. **Limitations:** output depends on sunlight (night, clouds) so storage is needed; efficiency limited (commercial silicon about 20-24%; theoretical single-junction limit about 33%); efficiency falls at high temperature; large area needed; energy-intensive manufacture and end-of-life recycling.

:::note Example 10 (PV output)
A solar panel of area 1.6 m^{2} and efficiency 20% receives sunlight of intensity 1000 W/m^{2}. Find its power output and the energy produced in 5 hours of such sunlight.
Power = 0.20 × 1000 × 1.6 = **320 W**;  Energy = 320 W × 5 h = **1.6 kWh**
:::


**Advantages:** no fuel, no noise, no moving parts, no pollution during use; small and large systems are possible; life of 25 years and more.

# 1.10 Green Hydrogen by Photocatalytic Water Splitting

:::fig Photocatalytic water splitting with TiO_{2}
type: draw
size: 460 110
poly 188 61.6 187.4 67.1 185.5 72.5 182.5 77.7 178.4 82.6 173.1 87.2 166.9 91.3 159.8 94.9 152 98 143.6 100.4 134.6 102.2 125.4 103.2 116 103.6 106.6 103.2 97.4 102.2 88.4 100.4 80 98 72.2 94.9 65.1 91.3 58.9 87.2 53.6 82.6 49.5 77.7 46.5 72.5 44.6 67.1 44 61.6 44.6 56.1 46.5 50.7 49.5 45.5 53.6 40.6 58.9 36 65.1 31.9 72.2 28.3 80 25.2 88.4 22.8 97.4 21 106.6 20 116 19.6 125.4 20 134.6 21 143.6 22.8 152 25.2 159.8 28.3 166.9 31.9 173.1 36 178.4 40.6 182.5 45.5 185.5 50.7 187.4 56.1 thin fill=cream
poly 74 79.6 158 79.6 158 85.6 74 85.6 thin fill=blue
poly 74 35.6 158 35.6 158 41.6 74 41.6 thin fill=pink
text 116 91 "conduction band" center size=6.4
text 116 26 "valence band" center size=6.4
arrow 110 41.6 110 78.6 red
text 116 58 "3.2 eV" left size=6.8
circle 110.0 82.6 3.0 thin fill=white
circle 110.0 38.6 3.0 thin fill=white
text 122 80 "e^{−}" center size=6.6
text 122 36 "h^{+}" center size=6.6
arrow 16 93.6 56 73.6 gold
text 22 98 "UV light" center size=6.8
circle 188.0 75.6 8.0 thin fill=grey
text 188 73 "Pt" center size=6.2
pline 197.0 81.6 212.0 93.6 navy
text 216 95 "4H^{+} + 4e^{−}: 2H_{2}" left bold size=7
pline 184.0 47.6 212.0 35.6 navy
text 216 29 "2H_{2}O + 4h^{+}: O_{2} + 4H^{+}" left bold size=7
text 116 7 "TiO_{2} particle in water" center bold size=7
poly 362 83.6 398 83.6 398 89.6 362 89.6 thin fill=blue
poly 362 23.6 398 23.6 398 29.6 362 29.6 thin fill=pink
line 406 77.6 446 77.6 dash
line 406 47.6 446 47.6 dash
text 426 81 "H^{+}/H_{2} 0 V" center size=6.4
text 426 38 "O_{2}/H_{2}O 1.23 V" center size=6.4
text 380 94 "CB" center size=6.4
text 380 13 "VB" center size=6.4
dim 380.0 29.6 380.0 83.6 ""
:::

**Green hydrogen** is hydrogen produced from water using **renewable energy**, without CO_{2} emission. In **photocatalytic water splitting** (first shown by Fujishima and Honda in 1972 with TiO_{2}), a semiconductor uses sunlight to split water directly:

1. **Light absorption:** TiO_{2} (band gap about **3.2 eV**) absorbs **ultraviolet light** (λ < about 387 nm), exciting electrons from the valence band to the conduction band and leaving holes: TiO_{2} + hν → e^{−} + h^{+}.
2. **Oxidation by holes** (at the TiO_{2} surface): **2H_{2}O + 4h^{+} → O_{2} + 4H^{+}**
3. **Reduction by electrons** (usually on a **Pt co-catalyst** deposited on TiO_{2}): **4H^{+} + 4e^{−} → 2H_{2}**
4. **Overall:** **2H_{2}O → 2H_{2} + O_{2}** (requires at least 1.23 eV per electron; the free-energy change is +237 kJ per mole of water).

TiO_{2} works because its **conduction band** is more negative than the H^{+}/H_{2} level and its **valence band** is more positive than the O_{2}/H_{2}O level, so its electrons can reduce H^{+} and its holes can oxidise water.

**Advantages:** uses only **sunlight and water**, producing a clean fuel whose combustion or fuel-cell use gives only water; **no CO_{2} emission**; TiO_{2} is **cheap, abundant, non-toxic and very stable** (does not corrode in water); simple process at room temperature; hydrogen can store solar energy for later use. **Challenges:** TiO_{2} absorbs only UV light (about 4-5% of sunlight), so efficiency is low; electron-hole **recombination** wastes energy. Research uses **doping** (N, C), dye or quantum-dot sensitisation and **co-catalysts** to extend absorption into visible light and separate charges.

:::note Example 11
Calculate the longest wavelength of light that can excite TiO_{2} (E_{g} = 3.2 eV) and the minimum photon energy for water splitting expressed as a wavelength.
λ_{max} = 1240/3.2 = **387.5 nm** (ultraviolet).  For 1.23 eV: λ = 1240/1.23 = **1008 nm**. TiO_{2} is limited by its large band gap, not by the thermodynamics of water splitting.
:::

# 1.11 Practice (with answers)

:::panel
1. E° of zinc is −0.76 V and of copper +0.34 V. Find the emf of the Daniell cell. (**1.10 V**)
2. Write the Nernst equation at 298 K. (**E = E° + (0.0591/n) log[M^{n+}]**)
3. Which electrode of a concentration cell is the anode? (**the one in the dilute solution**)
4. Find the emf of Ag | Ag^{+}(0.01 M) || Ag^{+}(1 M) | Ag. (**0.118 V**)
5. A battery gives 2 A for 5 h. Find the capacity. (**10 A h**)
6. Which battery type is activated just before use? (**reserve battery**)
7. Why do cells of a pack need balancing? (**the weakest cell limits the pack and can be overcharged**)
8. Which ion moves in a Li-ion battery? (**Li^{+}**)
9. What is the voltage of a Li-ion cell? (**about 3.7 V**)
10. Why does a fuel cell not need charging? (**fuel and oxygen are supplied from outside all the time**)
11. Which ion moves through the electrolyte of an SOFC? (**O^{2−}**)
12. What is the electrolyte of an SOFC? (**yttria-stabilised zirconia (YSZ)**)
13. What is the voltage of one silicon solar cell? (**about 0.6 V**)
14. What is the band gap of TiO_{2}? (**3.2 eV**)
:::

# 1.12 Quick Revision

:::panel
**Electrode potential:** measured against the hydrogen electrode; E_{cell} = E_{cathode} − E_{anode}.
**Nernst:** E = E° + (0.0591/n) log[M^{n+}] at 298 K; E_{cell} = E°_{cell} − (0.0591/n) log Q.
**Concentration cell:** E = (0.0591/n) log(C_{2}/C_{1}); dilute side = anode.
**Batteries:** primary, secondary, reserve. Capacity C = It = wnF/3600M, power density W/kg, shelf life, cycle life (to 80 %).
**Cell balancing:** same state of charge in all cells; passive (resistor), active (charge is moved).
**Li-ion:** graphite anode, LiCoO_{2} cathode, LiPF_{6}; Li_{x}C_{6} + Li_{1−x}CoO_{2} → 6C + LiCoO_{2}; 3.7 V.
**Fuel cell:** reactants from outside; **battery:** reactants inside.
**SOFC:** Ni-YSZ | YSZ | LSM, 600 to 1000 °C; O_{2} + 4e^{−} → 2O^{2−}; 2H_{2} + 2O^{2−} → 2H_{2}O + 4e^{−}.
**PV cell:** p-n junction, metal grid, anti-reflection layer, Al back contact; light → pair → field separates → 0.6 V.
**Green H_{2}:** TiO_{2} + UV light: holes 2H_{2}O + 4h^{+} → O_{2} + 4H^{+}; electrons 4H^{+} + 4e^{−} → 2H_{2}.
:::

# 1.13 Important Exam Questions

:::panel
1. Derive the Nernst equation for a single electrode potential.
2. What is a concentration cell? Explain its construction and working and derive its emf. Solve numericals.
3. Classify batteries. Explain capacity, power density, shelf life and cycle life.
4. Explain the construction and working of a lithium-ion battery with reactions. Give its advantages and applications.
5. What is a fuel cell? Give the differences between a fuel cell and a battery.
6. Explain the construction and working of a solid oxide fuel cell. Give its applications.
7. Explain the construction, working, advantages and limitations of a solar photovoltaic cell.
8. Explain the production of green hydrogen by photocatalytic water splitting and its advantages.
:::
