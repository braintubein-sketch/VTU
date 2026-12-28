---
code: 1BCHES102
subject: Applied Chemistry for Smart Systems
scheme: VTU 2025 Scheme
module: 3
title: Sustainable Energy Systems
syllabus: Energy systems: introduction, basic overview of Nernst equation, construction and working of concentration cell and numerical problems. Batteries: classification, construction, working and applications of Li-ion battery. Next-generation energy devices: construction and working of sodium-ion battery for EV applications; construction and working of ultra-small asymmetric supercapacitor and its applications in IoT/wearable devices. Sustainable energy devices: fuel cells, difference between fuel cell and battery; construction, working principle, applications and limitations of solid-oxide fuel cell (SOFC) and solar photovoltaic cell; production of green hydrogen by photocatalytic water splitting by TiO2 catalyst and its advantages. (Text: Suba Ramesh et al.; Gadag and Shetty; Jain and Jain)
---

# 3.1 Energy Systems: Introduction

Modern smart systems (phones, wearables, IoT sensors, electric vehicles, data centres) need energy that is **portable, storable, efficient and clean**. Electrochemical devices convert chemical energy directly into electrical energy:

- **Galvanic (voltaic) cells and batteries** store chemical energy and release it as electricity.
- **Supercapacitors** store charge at electrode surfaces for fast charge and discharge.
- **Fuel cells** convert the chemical energy of a continuously supplied fuel into electricity.
- **Solar cells** convert sunlight directly into electricity, and **photocatalysts** use sunlight to produce fuels such as hydrogen.

In a galvanic cell, **oxidation** occurs at the **anode** (negative terminal) and **reduction** at the **cathode** (positive terminal); electrons flow through the external circuit from anode to cathode, and ions move through the electrolyte (and salt bridge) to keep the solutions neutral. The cell voltage is E_{cell} = E_{cathode} − E_{anode}.

# 3.2 Nernst Equation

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

# 3.3 Concentration Cells

## 3.3.1 Construction and working

A **concentration cell** has **two identical electrodes** dipped in solutions of the **same electrolyte at different concentrations**. The emf arises only from the difference in concentration. For example, two copper rods in CuSO_{4} solutions of concentrations C_{1} and C_{2} (C_{2} > C_{1}), connected by a salt bridge:

**Cu | Cu^{2+}(C_{1}) || Cu^{2+}(C_{2}) | Cu**

- **Anode (left, lower concentration C_{1}):** copper dissolves, Cu → Cu^{2+} + 2e^{−}, increasing C_{1}.
- **Cathode (right, higher concentration C_{2}):** copper deposits, Cu^{2+} + 2e^{−} → Cu, decreasing C_{2}.
- Electrons flow from the dilute side to the concentrated side through the external wire. The cell works until the two concentrations become **equal**, and then the emf becomes zero.

**EMF of a concentration cell:** applying the Nernst equation to both electrodes,

E_{cell} = E_{right} − E_{left} = [E° + (0.0591/n) log C_{2}] − [E° + (0.0591/n) log C_{1}]

**E_{cell} = (0.0591/n) log(C_{2}/C_{1})**   (at 298 K)

The emf is positive only if C_{2} > C_{1}: the electrode in the **more concentrated** solution is the **cathode**. E° does not appear, since both electrodes are the same.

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

**Applications of concentration cells:** pH measurement (glass electrode), corrosion due to differential aeration (Module 4), oxygen sensors (lambda sensors in cars) and ion-selective electrodes.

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

# 3.4 Batteries

## 3.4.1 Classification of batteries

A **battery** is a combination of two or more electrochemical cells connected in series or parallel, which stores chemical energy and delivers it as electrical energy.

| Type | Description | Examples |
|---|---|---|
| **Primary** (non-rechargeable) | Cell reactions are irreversible; discarded after use | Zinc-carbon (Leclanché) dry cell, alkaline Zn-MnO_{2}, lithium-MnO_{2} coin cells |
| **Secondary** (rechargeable) | Cell reactions are reversible; recharged by passing current in the reverse direction | Lead-acid, Ni-Cd, Ni-MH, **Li-ion**, **Na-ion** |
| **Reserve** | A key component (usually the electrolyte) is kept separate and added just before use, giving very long storage life | Mg-AgCl seawater-activated batteries, thermal batteries (used in missiles, emergency equipment) |

**Important characteristics:** voltage, **capacity** (A h), **energy density** (W h/kg), **power density** (W/kg), cycle life, shelf life, efficiency and safety.

:::note Example 6 (battery energy)
A phone battery is rated 3.85 V and 4500 mAh, and a cell of an EV pack 3.7 V and 50 Ah. Find the energy stored in each.
Energy = voltage × capacity.  Phone: 3.85 V × 4.5 Ah = **17.3 Wh**.  EV cell: 3.7 V × 50 Ah = **185 Wh**
An EV pack of 60 kWh therefore needs about 60,000/185 ≈ 324 such cells.
:::

## 3.4.2 Lithium-ion battery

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

**Advantages:** high voltage (3.6-3.7 V), **high energy density** (150-270 W h/kg), lightweight, no memory effect, low self-discharge, long cycle life. **Disadvantages:** cost, safety risk (overheating, **thermal runaway**) if overcharged or damaged, needs a battery management system, uses limited resources (lithium, cobalt). **Applications:** mobile phones, laptops, cameras, wearables, **electric vehicles**, e-bikes, power tools, grid energy storage.

# 3.5 Next-Generation Energy Devices

## 3.5.1 Sodium-ion battery for EV applications

**Sodium-ion batteries (SIBs)** work on the same rocking-chair principle as Li-ion batteries but use **Na^{+}** ions, made from **abundant, cheap sodium** (from common salt).

**Construction:**

- **Anode:** **hard carbon** (disordered carbon with large spaces to store the larger Na^{+} ions; graphite does not work well for sodium).
- **Cathode:** a sodium host such as a **layered oxide Na_{x}MO_{2}** (M = Ni, Fe, Mn), **Prussian white** Na_{2}Fe[Fe(CN)_{6}], or a polyanion compound such as Na_{3}V_{2}(PO_{4})_{3}.
- **Electrolyte:** **NaPF_{6}** (or NaClO_{4}) in organic carbonates.
- **Separator:** porous polymer or glass-fibre membrane.
- **Current collectors:** **aluminium foil for both electrodes** (sodium does not alloy with aluminium), which is cheaper and lighter than copper.

**Working (discharge):**

- Anode: **Na_{x}C → x Na^{+} + x e^{−} + C**
- Cathode: **Na_{1−x}MO_{2} + x Na^{+} + x e^{−} → NaMO_{2}**

Na^{+} ions travel through the electrolyte from the hard carbon to the cathode while electrons flow through the motor or device; charging reverses the process. Cell voltage is about **3.0-3.2 V**.

**Why sodium-ion for EVs:** low cost and abundant raw materials (no lithium or cobalt); **better safety** (can be stored and shipped at 0 V, lower fire risk); **excellent performance at low temperatures** and fast charging; good cycle life. Their **lower energy density** (about 100-160 W h/kg) makes them suitable for **city cars, two- and three-wheelers, buses** and stationary storage, and in **hybrid packs** combined with Li-ion cells. Several manufacturers began fitting sodium-ion packs to small EVs from 2023.

| Feature | Li-ion battery | Na-ion battery |
|---|---|---|
| Charge carrier | Li^{+} (small, light) | Na^{+} (larger, heavier) |
| Anode | Graphite | Hard carbon |
| Anode current collector | Copper | Aluminium |
| Cell voltage | About 3.7 V | About 3.0-3.2 V |
| Energy density | Higher (150-270 W h/kg) | Lower (100-160 W h/kg) |
| Raw materials and cost | Lithium and cobalt: limited, costly | Sodium: abundant, cheap |
| Safety and cold performance | Good | Better (0 V storage, good below 0 °C) |

## 3.5.2 Ultra-small asymmetric supercapacitor

A **supercapacitor** stores energy by accumulating ions at the electrode-electrolyte interface:

:::fig Ultra-small asymmetric supercapacitor: comb electrodes and storage of ions
type: draw
size: 460 119
poly 24 17.6 200 17.6 200 101.6 24 101.6 thin fill=white
poly 24 17.6 200 17.6 200 27.6 24 27.6 thin fill=pink
poly 24 91.6 200 91.6 200 101.6 24 101.6 thin fill=blue
poly 36 27.6 48 27.6 48 79.6 36 79.6 thin fill=pink
poly 57 39.6 69 39.6 69 91.6 57 91.6 thin fill=blue
poly 78 27.6 90 27.6 90 79.6 78 79.6 thin fill=pink
poly 99 39.6 111 39.6 111 91.6 99 91.6 thin fill=blue
poly 120 27.6 132 27.6 132 79.6 120 79.6 thin fill=pink
poly 141 39.6 153 39.6 153 91.6 141 91.6 thin fill=blue
poly 162 27.6 174 27.6 174 79.6 162 79.6 thin fill=pink
poly 183 39.6 195 39.6 195 91.6 183 91.6 thin fill=blue
text 112 7 "MnO_{2} fingers (+): surface reaction" center size=6.6
text 112 107 "carbon fingers (−): double layer" center size=6.6
line 196 33.6 214 33.6 thin
dot 196.0 33.6
text 217 31 "gel electrolyte" left size=6.8
poly 300 23.6 316 23.6 316 95.6 300 95.6 thin fill=pink
poly 404 23.6 420 23.6 420 95.6 404 95.6 thin fill=blue
poly 316 23.6 404 23.6 404 95.6 316 95.6 thin fill=cream
line 360 25.6 360 93.6 dash
text 308 29 "+" center bold size=7
circle 323.0 31.6 3.4 thin fill=white
text 323 29 "−" center bold size=5.6
text 412 29 "−" center bold size=7
circle 397.0 31.6 3.4 thin fill=white
text 397 29 "+" center bold size=5.6
text 308 43 "+" center bold size=7
circle 323.0 45.6 3.4 thin fill=white
text 323 43 "−" center bold size=5.6
text 412 43 "−" center bold size=7
circle 397.0 45.6 3.4 thin fill=white
text 397 43 "+" center bold size=5.6
text 308 57 "+" center bold size=7
circle 323.0 59.6 3.4 thin fill=white
text 323 57 "−" center bold size=5.6
text 412 57 "−" center bold size=7
circle 397.0 59.6 3.4 thin fill=white
text 397 57 "+" center bold size=5.6
text 308 71 "+" center bold size=7
circle 323.0 73.6 3.4 thin fill=white
text 323 71 "−" center bold size=5.6
text 412 71 "−" center bold size=7
circle 397.0 73.6 3.4 thin fill=white
text 397 71 "+" center bold size=5.6
text 308 85 "+" center bold size=7
circle 323.0 87.6 3.4 thin fill=white
text 323 85 "−" center bold size=5.6
text 412 85 "−" center bold size=7
circle 397.0 87.6 3.4 thin fill=white
text 397 85 "+" center bold size=5.6
text 360 103 "double layer of ions" center size=6.6
text 360 11 "E = ½CV^{2}" center bold size=7.4
arrow 350 45.6 330 45.6 red
arrow 370 73.6 390 73.6 red
:::

- **Electric double-layer capacitance (EDLC):** ions form a double layer on high-surface-area **carbon** (activated carbon, graphene, CNTs); no chemical reaction, very fast.
- **Pseudocapacitance:** fast, reversible **surface redox reactions** on metal oxides (MnO_{2}, RuO_{2}) or conducting polymers store more charge.

An **asymmetric supercapacitor** uses **two different electrodes**: for example a pseudocapacitive **MnO_{2} positive electrode** and a carbon EDLC **negative electrode**. Each electrode works in its own potential range, so the **operating voltage window is wider** (about 2 V even in aqueous electrolyte instead of about 1 V). Since the stored energy is **E = (1/2)CV^{2}**, a wider voltage greatly increases the energy density.

**Construction of an ultra-small (micro) asymmetric supercapacitor:**

- **Substrate:** silicon chip or a **flexible** polymer film (polyimide, PET).
- **Interdigitated electrodes:** comb-like, finger-shaped electrodes (tens of micrometres wide) patterned by lithography, laser scribing or printing; one set coated with **MnO_{2}** (positive), the other with **graphene/activated carbon** (negative); thin gold or carbon current collectors.
- **Electrolyte:** a **gel or solid polymer electrolyte** (PVA-LiCl or PVA-H_{3}PO_{4}), so there is no leakage and the device can bend.
- **Encapsulation:** thin protective packaging; the whole device occupies only a few square millimetres.

**Working:** when a voltage is applied, cations move to the negative carbon fingers (forming a double layer) and the MnO_{2} fingers are oxidised/charged with anions; on discharge, the ions return and the stored charge flows through the load. Because the ions travel only micrometres between the interdigitated fingers, charge and discharge are **extremely fast**.

**Applications in IoT and wearable devices:** storing energy harvested from **solar, thermal, motion or RF** sources to power wireless **sensor nodes**; providing **burst power** for radio transmission; backup power for real-time clocks and memory; **flexible, skin-mounted health monitors**, smart textiles, smart cards and **RFID tags**; on-chip power for micro-robots. Advantages: very high power density, charging in seconds, **very long cycle life (more than 10,000-100,000 cycles)**, safe, flexible and integrable on chips. Limitation: lower energy density than batteries.

:::note Example 7 (energy stored)
A micro-supercapacitor of capacitance 10 mF is charged to 2.0 V. Find the energy stored. How long can it supply a 1 mW sensor if half of this energy is usable?
E = (1/2)CV^{2} = 0.5 × 10 × 10^{−3} × 2.0^{2} = **0.02 J**
Usable energy 0.01 J ⇒ time = 0.01 J/10^{−3} W = **10 s** (enough for many short sensor readings and radio bursts)
:::

| Feature | Battery (e.g. Li-ion) | Supercapacitor |
|---|---|---|
| Storage mechanism | Bulk redox reactions (intercalation) inside electrodes | Ions at electrode surfaces (double layer, fast surface redox) |
| Energy density | High (100-270 W h/kg) | Low (about 5-10 W h/kg) |
| Power density | Moderate | Very high |
| Charge time | Tens of minutes to hours | Seconds |
| Cycle life | About 500-3000 cycles | 10^{5} cycles or more |
| Best for | Long running time | Bursts of power, fast charging, energy harvesting buffers |

# 3.6 Sustainable Energy Devices

## 3.6.1 Fuel cells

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

## 3.6.2 Solid-oxide fuel cell (SOFC)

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

**Applications:** stationary power generation for buildings, hospitals and **data centres**; **combined heat and power (CHP)** systems (the hot exhaust is reused, raising total efficiency to 80% or more); auxiliary power units in vehicles and ships; military and remote power. Because of the high temperature, SOFCs can use **natural gas, biogas, CO and other hydrocarbons** directly (internal reforming) and do not need expensive platinum catalysts.

**Limitations:** **high operating temperature** causes slow start-up and makes them unsuitable for frequent on-off use (portable devices, cars); thermal-expansion mismatch causes **cracking**; sealing problems; expensive heat-resistant materials; gradual degradation of electrodes.

## 3.6.3 Solar photovoltaic (PV) cell

**Construction (crystalline silicon cell):**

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

- A thin **n-type** silicon layer (phosphorus-doped emitter) on top of a thicker **p-type** silicon base (boron-doped), forming a **p-n junction** close to the surface.
- An **anti-reflection coating** (silicon nitride) and a textured surface to reduce reflection.
- A **front metal grid** (thin silver fingers) to collect current while letting light in, and a **back contact** (aluminium) covering the rear.
- Cells are connected in series and encapsulated (glass, EVA) to form **modules/panels**.

**Working principle:**

1. Photons with energy greater than the band gap of silicon (**1.12 eV**, i.e. λ < about 1100 nm) are absorbed and create **electron-hole pairs**.
2. The **built-in electric field** of the p-n junction separates them: electrons move to the n-side and holes to the p-side.
3. This charge separation produces a **photovoltage** (about 0.6 V per silicon cell); when an external load is connected, a **current** flows from the cell through the load.

**Applications:** rooftop and grid-scale solar power, solar water pumps, street lights, calculators and watches, satellites and space stations, and powering **remote IoT sensors**. **Limitations:** output depends on sunlight (night, clouds) so storage is needed; efficiency limited (commercial silicon about 20-24%; theoretical single-junction limit about 33%); efficiency falls at high temperature; large area needed; energy-intensive manufacture and end-of-life recycling.

:::note Example 8 (PV output)
A solar panel of area 1.6 m^{2} and efficiency 20% receives sunlight of intensity 1000 W/m^{2}. Find its power output and the energy produced in 5 hours of such sunlight.
Power = 0.20 × 1000 × 1.6 = **320 W**;  Energy = 320 W × 5 h = **1.6 kWh**
:::

## 3.6.4 Green hydrogen by photocatalytic water splitting with TiO2

**Green hydrogen** is hydrogen produced from water using **renewable energy**, without CO_{2} emission. In **photocatalytic water splitting** (first shown by Fujishima and Honda in 1972 with TiO_{2}), a semiconductor uses sunlight to split water directly:

1. **Light absorption:** TiO_{2} (band gap about **3.2 eV**) absorbs **ultraviolet light** (λ < about 387 nm), exciting electrons from the valence band to the conduction band and leaving holes: TiO_{2} + hν → e^{−} + h^{+}.
2. **Oxidation by holes** (at the TiO_{2} surface): **2H_{2}O + 4h^{+} → O_{2} + 4H^{+}**
3. **Reduction by electrons** (usually on a **Pt co-catalyst** deposited on TiO_{2}): **4H^{+} + 4e^{−} → 2H_{2}**
4. **Overall:** **2H_{2}O → 2H_{2} + O_{2}** (requires at least 1.23 eV per electron; the free-energy change is +237 kJ per mole of water).

TiO_{2} works because its **conduction band** is more negative than the H^{+}/H_{2} level and its **valence band** is more positive than the O_{2}/H_{2}O level, so its electrons can reduce H^{+} and its holes can oxidise water.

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

**Advantages:** uses only **sunlight and water**, producing a clean fuel whose combustion or fuel-cell use gives only water; **no CO_{2} emission**; TiO_{2} is **cheap, abundant, non-toxic and very stable** (does not corrode in water); simple process at room temperature; hydrogen can store solar energy for later use. **Challenges:** TiO_{2} absorbs only UV light (about 4-5% of sunlight), so efficiency is low; electron-hole **recombination** wastes energy. Research uses **doping** (N, C), dye or quantum-dot sensitisation and **co-catalysts** to extend absorption into visible light and separate charges.

:::note Example 9
Calculate the longest wavelength of light that can excite TiO_{2} (E_{g} = 3.2 eV) and the minimum photon energy for water splitting expressed as a wavelength.
λ_{max} = 1240/3.2 = **387.5 nm** (ultraviolet).  For 1.23 eV: λ = 1240/1.23 = **1008 nm**. TiO_{2} is limited by its large band gap, not by the thermodynamics of water splitting.
:::

## 3.6.5 Practice problems (with answers)

:::panel
1. Find the potential of a copper electrode in 0.001 M CuSO_{4} at 298 K (E° = +0.34 V). Answer: 0.34 + (0.0591/2)(−3) = 0.251 V.
2. Calculate the emf of Ag | Ag^{+}(0.001 M) || Ag^{+}(0.1 M) | Ag at 298 K. Answer: 0.0591 × 2 = 0.118 V.
3. In a concentration cell Cu | Cu^{2+}(C_{1}) || Cu^{2+}(0.5 M) | Cu the emf is 0.059 V. Find C_{1}. Answer: log(0.5/C_{1}) = 2 ⇒ C_{1} = 0.005 M.
4. Why is aluminium used as the current collector at both electrodes in Na-ion cells but not in Li-ion cells? Answer: lithium alloys with aluminium at low potentials, sodium does not.
5. A supercapacitor of 1 F is charged to 2.7 V. Find the stored energy. Answer: (1/2)(1)(2.7)^{2} = 3.6 J.
6. Why do SOFCs not need platinum catalysts? Answer: their high operating temperature (600-1000 °C) makes the electrode reactions fast on cheap Ni and oxide electrodes.
:::

# Quick Revision

:::panel
- Nernst: E = E° + (0.0591/n) log[M^{n+}] at 298 K; E_{cell} = E°_{cell} − (0.0591/n) log Q.
- Concentration cell: same electrodes, same electrolyte, different concentrations; E = (0.0591/n) log(C_{2}/C_{1}); dilute side is the anode; stops when C_{1} = C_{2}.
- Batteries: primary (non-rechargeable), secondary (rechargeable), reserve (activated before use).
- Li-ion: graphite anode, LiCoO_{2} cathode, LiPF_{6} in carbonates, PE/PP separator; Li_{x}C_{6} + Li_{1−x}CoO_{2} → 6C + LiCoO_{2}; 3.7 V; phones, EVs.
- Na-ion: hard carbon anode, layered oxide/Prussian white cathode, NaPF_{6}, Al collectors on both sides; 3.0-3.2 V; cheap, safe, good in cold; small EVs, storage.
- Asymmetric micro-supercapacitor: MnO_{2} (pseudocapacitive) + carbon (EDLC) interdigitated electrodes, gel electrolyte; wide voltage, E = (1/2)CV^{2}; IoT and wearables.
- Fuel cell vs battery: fuel supplied continuously vs stored inside. SOFC: YSZ O^{2−} conductor, LSM cathode, Ni-YSZ anode, 600-1000 °C; CHP, data centres; slow start, cracking, cost.
- PV cell: Si p-n junction, AR coating, Ag grid, Al back; photons > 1.12 eV make e-h pairs separated by junction field; about 0.6 V per cell.
- Green H_{2}: TiO_{2} + UV → e^{−}/h^{+}; holes oxidise water to O_{2}, electrons (on Pt) reduce H^{+} to H_{2}; clean, stable, cheap; low visible absorption.
:::

# 3.7 Important Exam Questions

:::panel
1. Derive the Nernst equation for an electrode potential and explain its significance.
2. What is a concentration cell? Explain its construction and working and derive the expression for its emf.
3. Calculate the emf of Cu | CuSO_{4}(0.01 M) || CuSO_{4}(0.1 M) | Cu at 298 K.
4. Classify batteries with examples.
5. Explain the construction, working and applications of a lithium-ion battery with reactions.
6. Explain the construction and working of a sodium-ion battery for EV applications. Compare it with a Li-ion battery.
7. Explain the construction and working of an ultra-small asymmetric supercapacitor and its applications in IoT and wearable devices.
8. What is a fuel cell? Differentiate between a fuel cell and a battery.
9. Explain the construction, working, applications and limitations of a solid-oxide fuel cell.
10. Explain the construction and working of a solar photovoltaic cell. Give its applications and limitations.
11. Explain the production of green hydrogen by photocatalytic water splitting using TiO_{2}. Give its advantages.
:::
