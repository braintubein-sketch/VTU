---
code: 1BCHEE102
subject: Applied Chemistry for Emerging Electronics and Futuristic Devices
scheme: VTU 2025 Scheme
module: 4
title: Electrode System and Electrochemical Sensors
syllabus: Electrode system: introduction, types of electrodes, overview of Nernst equation, reference electrode: construction, working and applications of calomel electrode. Ion selective electrode: definition, construction and working of glass electrode, determination of pH. Construction and working of concentration cell and numericals. Sensing methods: colorimetric sensors and estimation of copper in PCBs, potentiometric sensors and estimation of iron in steel, conductometric sensors and estimation of acid mixture.
---

# 4.1 Electrode System and Types of Electrodes

When a metal is dipped into a solution of its ions, a **potential difference** is formed at the boundary: the **electrode potential**. If the metal goes into solution, M → M^{n+} + ne^{−}, it becomes negative. If ions are deposited, it becomes positive. At equilibrium the potential is constant.

**Standard electrode potential E°:** potential at 1 M ion concentration, 298 K and 1 bar, measured against the **standard hydrogen electrode** (E° = 0 V). A single electrode cannot be measured alone, so a second electrode is always needed: **E_{cell} = E_{cathode} − E_{anode}**.

| Type | Construction and reaction | Example |
|---|---|---|
| **Metal-metal ion** | Metal in the solution of its ions: M^{n+} + ne^{−} ⇌ M | Zn/Zn^{2+}, Cu/Cu^{2+} |
| **Metal-metal insoluble salt** | Metal with its insoluble salt, in a solution with the same anion | **Calomel** Hg/Hg_{2}Cl_{2}/Cl^{−}, Ag/AgCl/Cl^{−} |
| **Gas electrode** | Gas flows over Pt in the solution of its ions | Hydrogen electrode Pt/H_{2}/H^{+} |
| **Redox electrode** | Pt in a solution with two oxidation states | Pt/Fe^{2+}, Fe^{3+} |
| **Ion selective electrode** | Membrane that reacts only to one kind of ion | **Glass electrode** (H^{+}), fluoride electrode |
| **Amalgam electrode** | Metal dissolved in mercury | Lead amalgam/Pb^{2+} |

A second classification: **reference electrodes** (constant, known potential) and **indicator electrodes** (potential depends on the ion that is measured).

# 4.2 Nernst Equation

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

# 4.3 Reference Electrode: Calomel Electrode

A **reference electrode** has a **constant and known potential**. Other potentials are measured against it. The hydrogen electrode (primary reference) is difficult to use (pure H_{2} gas, clean Pt), so **secondary reference electrodes** are used: calomel and Ag/AgCl.

:::fig Calomel electrode and its potential
type: draw
size: 460 127.6
poly 70 25.6 104 25.6 104 89.6 70 89.6 thin fill=blue
poly 70 25.6 104 25.6 104 37.6 70 37.6 thin fill=grey
poly 70 37.6 104 37.6 104 47.6 70 47.6 thin fill=cream
pline 70.0 109.6 70.0 25.6 104.0 25.6 104.0 109.6 navy
line 87 29.6 87 121.6 thick
poly 104 63.6 136 63.6 136 31.6 144 31.6 144 71.6 104 71.6 thin fill=blue
poly 135 25.6 145 25.6 145 32.6 135 32.6 thin fill=grey
line 76 31.6 56 25.6 thin
dot 76.0 31.6
text 53 23 "mercury" right size=6.8
line 76 42.6 56 45.6 thin
dot 76.0 42.6
text 53 43 "Hg + Hg_{2}Cl_{2} paste" right size=6.8
line 76 75.6 56 75.6 thin
dot 76.0 75.6
text 53 73 "KCl solution" right size=6.8
line 87 115.6 56 113.6 thin
dot 87.0 115.6
text 53 111 "platinum wire" right size=6.8
line 140 27.6 160 21.6 thin
dot 140.0 27.6
text 163 19 "porous plug" left size=6.8
line 140 57.6 160 61.6 thin
dot 140.0 57.6
text 163 59 "side tube with KCl" left size=6.8
text 100 7 "calomel electrode" center bold size=7
arrow 290 31.6 430 31.6 navy
arrow 290 31.6 290 107.6 navy
text 360 20 "log [Cl^{−}]" center size=6.8
text 290 112 "E (V)" center size=6.8
line 302 97.6 416 47.6 red
circle 302.0 97.6 2.6 thin fill=pink
text 308 101 "0.334 (0.1 M)" left size=6.4
circle 359.0 72.6 2.6 thin fill=pink
text 365 76 "0.281 (1 M)" left size=6.4
circle 408.0 51.1 2.6 thin fill=pink
text 414 54.5 "0.242 (saturated)" left size=6.4
:::

**Construction:** a glass tube has a little **mercury** at the bottom, above it a paste of **mercury and calomel (Hg_{2}Cl_{2})**, and then a **KCl solution** (saturated with calomel). A **platinum wire** gives the contact. A side tube or a porous plug joins it to the other solution. Short form: **Hg | Hg_{2}Cl_{2}(s) | Cl^{−}**.

**Working:** it can be anode or cathode.

- As anode: 2Hg + 2Cl^{−} → Hg_{2}Cl_{2} + 2e^{−}
- As cathode: **Hg_{2}Cl_{2} + 2e^{−} → 2Hg + 2Cl^{−}**

**E = E° − 0.0591 log[Cl^{−}]** (298 K): the potential depends only on the **chloride concentration**, which stays constant.

| KCl solution | 0.1 M | 1 M | Saturated |
|---|---|---|---|
| Potential at 298 K | 0.334 V | 0.281 V | **0.242 V** |

**Applications:** reference for pH measurement, potentiometric titrations, measurement of single electrode potentials, corrosion tests. **Advantages:** simple, potential is constant for a long time and hardly changes with small currents. **Limits:** only up to about 50 °C, mercury is toxic.

:::note Example 3 (single electrode potential)
A zinc electrode and a saturated calomel electrode give a cell of 1.003 V; zinc is negative. Find the potential of the zinc electrode.
E_{cell} = E_{cal} − E_{Zn}, so E_{Zn} = 0.242 − 1.003 = **−0.761 V**.
:::

# 4.4 Ion Selective Electrode: Glass Electrode and pH

An **ion selective electrode (ISE)** has a **membrane** that reacts with only **one kind of ion**. Its potential depends on the concentration of this ion. Types: glass membrane (H^{+}, Na^{+}), crystal membrane (F^{−}: LaF_{3}), polymer membrane (K^{+}, Ca^{2+}), gas sensing (NH_{3}, CO_{2}).

:::fig Glass electrode, cell for the pH and ion exchange
type: draw
size: 460 139.6
poly 50 41.6 70 41.6 70 91.6 50 91.6 thin fill=blue
circle 60.0 37.6 13.0 thin fill=blue
pline 50.0 49.6 50.0 123.6 70.0 123.6 70.0 49.6 navy
line 60 35.6 60 129.6 thick
circle 60.0 33.6 3.0 thin fill=grey
line 71 31.6 90 21.6 thin
dot 71.0 31.6
text 93 19 "thin glass membrane" left size=6.8
line 65 67.6 90 67.6 thin
dot 65.0 67.6
text 93 65 "0.1 M HCl" left size=6.8
line 60 103.6 90 103.6 thin
dot 60.0 103.6
text 93 101 "Ag wire with AgCl" left size=6.8
text 94 7 "glass electrode" center bold size=7
poly 211 32.6 313 32.6 313 73.6 211 73.6 thin fill=cream
pline 207.0 97.6 210.0 95.6 210.0 31.6 314.0 31.6 314.0 95.6 317.0 97.6 navy
poly 232 53.6 244 53.6 244 119.6 232 119.6 thin fill=blue
circle 238.0 49.6 8.0 thin fill=blue
line 238 47.6 238 127.6 thick
poly 278 41.6 292 41.6 292 119.6 278 119.6 thin fill=white
poly 278 41.6 292 41.6 292 53.6 278 53.6 thin fill=grey
line 285 47.6 285 127.6 thick
pline 238.0 127.6 238.0 133.6 330.0 133.6 330.0 107.6 navy
pline 285.0 127.6 346.0 127.6 346.0 107.6 navy
poly 322 81.6 362 81.6 362 107.6 322 107.6 thin fill=green
text 342 95 "pH meter" center size=6.4
text 342 85 "6.50" center bold size=7
text 262 13 "cell for the pH" center bold size=7
text 262 35 "solution" center size=6.4
text 230 107 "glass" right size=6.4
text 296 111 "calomel" left size=6.4
poly 408 31.6 428 31.6 428 119.6 408 119.6 thin fill=lav
text 396 41 "H^{+}" center bold size=7
text 418 41 "H^{+}" center size=6.6
text 440 41 "H^{+}" center size=6.6
text 396 62 "H^{+}" center bold size=7
text 418 62 "Na^{+}" center size=6.6
text 440 62 "H^{+}" center size=6.6
text 396 83 "H^{+}" center bold size=7
text 418 83 "H^{+}" center size=6.6
text 440 83 "H^{+}" center size=6.6
text 396 104 "H^{+}" center bold size=7
text 418 104 "Na^{+}" center size=6.6
text 440 104 "Cl^{−}" center size=6.6
text 396 123 "solution" center size=6.2
text 444 123 "inside" center size=6.2
text 418 13 "membrane" center bold size=7
:::

**Construction of the glass electrode:** a tube ends in a thin bulb of special glass (about 72 % SiO_{2}, 22 % Na_{2}O, 6 % CaO; 0.05 to 0.1 mm thick). Inside is **0.1 M HCl** and an **Ag/AgCl** wire as inner reference. Short form: **Ag | AgCl | 0.1 M HCl | glass**.

**Working:** the glass surface takes up water, and its Na^{+} ions change places with H^{+} ions of the solution: **H^{+} + Na^{+}Gl^{−} ⇌ Na^{+} + H^{+}Gl^{−}**. Inside and outside have different H^{+} concentrations C_{2} and C_{1}, so a **boundary potential** is formed: E_{b} = 0.0591 log(C_{1}/C_{2}). C_{2} is constant, therefore

:::panel
**E_{G} = E°_{G} + 0.0591 log[H^{+}] = E°_{G} − 0.0591 pH** (298 K)
:::

**Determination of pH:** the glass electrode is joined with a calomel electrode in the solution:

**Hg | Hg_{2}Cl_{2} | Cl^{−} || solution of unknown pH | glass | 0.1 M HCl | AgCl | Ag**

E_{cell} = E_{G} − E_{cal} = E°_{G} − 0.0591 pH − 0.242

:::panel
**pH = (E°_{G} − E_{cell} − 0.242)/0.0591**
:::

E°_{G} is different for each electrode, so the pH meter is first set with **buffer solutions** (pH 4, 7, 9.2).

**Advantages:** quick, exact, for coloured, oxidising and reducing solutions, small samples. **Limits:** thin glass breaks easily, high resistance (special meter is needed), wrong values above pH 10 (sodium error), must be kept wet.

:::note Example 4 (pH from two readings)
A glass-calomel cell gives 0.210 V in a buffer of pH 4.00 and 0.062 V in an unknown solution at 298 K. Find the pH.
The voltage falls by 0.0591 V for each pH unit: ΔpH = (0.210 − 0.062)/0.0591 = 2.50. pH = **6.50**.
:::

# 4.5 Concentration Cell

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

:::note Example 5
Calculate the emf of Cu | CuSO_{4}(0.01 M) || CuSO_{4}(0.1 M) | Cu at 298 K.
E = (0.0591/2) log(0.1/0.01) = 0.02955 × 1 = **0.0296 V**
:::

:::note Example 6
The emf of the cell Ag | AgNO_{3}(0.0025 M) || AgNO_{3}(x M) | Ag is 0.10 V at 298 K. Find x.
0.10 = (0.0591/1) log(x/0.0025) ⇒ log(x/0.0025) = 1.692 ⇒ x/0.0025 = 49.2 ⇒ **x = 0.123 M**
:::

:::note Example 7
Calculate the emf of the concentration cell Zn | ZnSO_{4}(0.005 M) || ZnSO_{4}(0.5 M) | Zn at 25 °C. Which electrode is the anode?
E = (0.0591/2) log(0.5/0.005) = 0.02955 × log 100 = 0.02955 × 2 = **0.0591 V**. The electrode in **0.005 M** (dilute) solution is the anode.
:::

# 4.6 Sensing Methods

A **chemical sensor** gives a signal that depends on the concentration of a substance. It has a **receptor** (reacts with the substance) and a **transducer** (changes the reaction into an electrical signal).

| Sensor | Measured quantity | Example |
|---|---|---|
| **Colorimetric (optical)** | Absorbed light | Copper in PCBs |
| **Potentiometric** | Voltage (no current) | Iron, pH |
| **Conductometric** | Conductance | Acid mixture |
| **Amperometric** | Current at a fixed voltage | Glucose, gases |

**Good sensors** are sensitive, selective, quick, stable and cheap.

# 4.7 Colorimetric Sensor: Estimation of Copper

:::fig Colorimeter and calibration line
type: draw
size: 460 109
poly 10 50.6 54 50.6 54 82.6 10 82.6 thin fill=cream
text 32 64 "lamp" center bold size=6.8
poly 76 50.6 116 50.6 116 82.6 76 82.6 thin fill=lav
text 96 64 "filter" center bold size=6.8
poly 138 50.6 172 50.6 172 82.6 138 82.6 thin fill=blue
text 155 64 "cell" center bold size=6.8
poly 194 50.6 242 50.6 242 82.6 194 82.6 thin fill=pink
text 218 64 "photocell" center bold size=6.8
poly 264 50.6 308 50.6 308 82.6 264 82.6 thin fill=green
text 286 64 "meter" center bold size=6.8
arrow 55 66.6 75 66.6 gold
arrow 117 66.6 137 66.6 gold
arrow 173 66.6 193 66.6 gold
arrow 243 66.6 263 66.6 navy
text 127 73 "I_{0}" center size=6.8
text 183 73 "I" center size=6.8
dim 138.0 42.6 172.0 42.6 ""
text 155 32 "l" center size=7
text 155 14 "A = log(I_{0}/I) = εcl" center bold size=7.4
arrow 346 18.6 450 18.6 navy
arrow 346 18.6 346 92.6 navy
text 398 7 "copper (mg)" center size=6.8
text 346 97 "absorbance A" center size=6.8
line 346 18.6 438 82.6 red
circle 363.0 30.4 2.2 thin fill=pink
circle 380.0 42.3 2.2 thin fill=pink
circle 397.0 54.1 2.2 thin fill=pink
circle 414.0 65.9 2.2 thin fill=pink
circle 431.0 77.7 2.2 thin fill=pink
pline 346.0 58.6 403.5 58.6 403.5 18.6 dash
text 408 50 "sample" left size=6.4
:::

## 4.7.1 Principle: Beer-Lambert law

When monochromatic light passes through a coloured solution, part of it is absorbed. The **absorbance A** is proportional to the **concentration c** and the **path length l**:

**A = log(I_{0}/I) = εcl**

where I_{0} and I are the incident and transmitted intensities and ε is the **molar absorptivity** (a constant for the substance at a given wavelength). For a fixed cell (l constant), **A ∝ c**: a graph of absorbance against concentration (**calibration curve**) is a straight line through the origin.

## 4.7.2 Instrumentation

| Component | Function |
|---|---|
| Light source | Tungsten-halogen lamp (visible region) |
| Filter or monochromator | Selects light of the wavelength most strongly absorbed by the sample (complementary colour) |
| Sample cell (cuvette) | Glass/plastic cell of fixed path length (usually 1 cm) containing the solution |
| Photodetector | Photocell, photodiode or phototube converts transmitted light into current |
| Meter / display | Shows absorbance or transmittance |

## 4.7.3 Estimation of copper in a PCB

1. **Sample preparation:** a weighed piece of printed circuit board (or copper scrap) is treated with dilute **nitric acid** to dissolve the copper as Cu^{2+}; the solution is made up to a known volume.
2. **Colour development:** an aliquot is treated with excess **ammonia**, forming the deep-blue **tetraamminecopper(II) complex**: **Cu^{2+} + 4NH_{3} → [Cu(NH_{3})_{4}]^{2+}**
3. **Standards:** the same treatment is applied to a series of **standard CuSO_{4} solutions** of known concentration, all diluted to the same volume.
4. **Measurement:** the absorbance of each standard and the unknown is measured at about **620 nm** (filter complementary to blue), using a blank (ammonia and water) to set zero absorbance.
5. **Calibration:** a graph of absorbance against amount of copper is plotted; the copper in the unknown is read from the graph.

:::note Example 8
In the colorimetric estimation of copper, a standard containing 2.0 mg of copper gave an absorbance of 0.30, and the test solution (same volume and cell) gave 0.45. Find the copper in the test solution.
A ∝ amount: copper = 2.0 × 0.45/0.30 = **3.0 mg**
:::

:::note Example 9
A solution has absorbance 0.50 in a 1 cm cell at a wavelength where ε = 5000 L mol^{−1} cm^{−1}. Find its concentration and its percentage transmittance.
c = A/(εl) = 0.50/(5000 × 1) = **1.0 × 10^{−4} mol/L**;  T = 10^{−A} = 10^{−0.5} = 0.316 = **31.6%**
:::

# 4.8 Potentiometric Sensor: Estimation of Iron

## 4.8.1 Principle

The **voltage** between an **indicator electrode** and a **reference electrode** is measured without current. The potential of the indicator electrode depends on the concentration (**Nernst equation**). In a titration the voltage changes slowly at first and **jumps at the equivalence point**. No colour indicator is needed.

:::fig Potentiometric titration of iron
type: draw
size: 460 137.6
poly 41 22.6 131 22.6 131 59.6 41 59.6 thin fill=cream
pline 37.0 81.6 40.0 79.6 40.0 21.6 132.0 21.6 132.0 79.6 135.0 81.6 navy
poly 57.5 31.6 62.5 31.6 62.5 97.6 57.5 97.6 thin fill=grey
poly 104 29.6 116 29.6 116 97.6 104 97.6 thin fill=white
poly 104 29.6 116 29.6 116 41.6 104 41.6 thin fill=grey
poly 79.5 79.6 86.5 79.6 86.5 121.6 79.5 121.6 thin fill=pink
pline 79.5 131.6 79.5 79.6 81.6 75.6 81.6 67.6 navy
pline 86.5 131.6 86.5 79.6 84.4 75.6 84.4 67.6 navy
line 77 74.6 89 74.6 thick
pline 60.0 97.6 60.0 105.6 152.0 105.6 152.0 91.6 navy
pline 110.0 97.6 172.0 97.6 172.0 91.6 navy
poly 144 67.6 180 67.6 180 91.6 144 91.6 thin fill=green
text 162 77 "mV" center bold size=7
line 60 61.6 36 73.6 thin
dot 60.0 61.6
text 33 71 "Pt" right size=6.8
line 114 61.6 144 55.6 thin
dot 114.0 61.6
text 147 53 "calomel" left size=6.8
line 84 113.6 104 121.6 thin
dot 84.0 113.6
text 107 119 "K_{2}Cr_{2}O_{7}" left size=6.8
text 86 7 "Fe^{2+} solution with acid" center size=6.6
arrow 222 27.6 318 27.6 navy
arrow 222 27.6 222 109.6 navy
text 270 16 "volume (mL)" center size=6.8
text 222 114 "E (mV)" center size=6.8
pline 222.0 45.6 224.0 45.8 226.0 46.1 228.0 46.3 230.0 46.6 232.0 46.8 234.0 47 236.0 47.3 238.0 47.5 240.0 47.8 242.0 48 244.0 48.2 246.0 48.5 248.0 48.7 250.0 49 252.0 49.2 254.0 49.4 256.0 49.7 258.0 49.9 260.0 50.2 262.0 50.4 264.0 50.7 266.0 51.1 268.0 52 270.0 54.4 272.0 60.5 274.0 71.8 276.0 83.2 278.0 89.3 280.0 91.6 282.0 92.5 284.0 93 286.0 93.3 288.0 93.5 290.0 93.8 292.0 94 294.0 94.2 296.0 94.5 298.0 94.7 300.0 95 302.0 95.2 304.0 95.4 306.0 95.7 308.0 95.9 310.0 96.2 312.0 96.4 red
line 274 27.6 274 73.6 dash
text 278 33 "V" left bold size=7
arrow 352 27.6 448 27.6 navy
arrow 352 27.6 352 109.6 navy
text 400 16 "volume (mL)" center size=6.8
text 352 114 "ΔE/ΔV" center size=6.8
pline 352.0 30.6 353.0 30.6 354.0 30.6 355.0 30.6 356.0 30.6 357.0 30.6 358.0 30.6 359.0 30.6 360.0 30.6 361.0 30.6 362.0 30.6 363.0 30.6 364.0 30.6 365.0 30.6 366.0 30.6 367.0 30.6 368.0 30.6 369.0 30.6 370.0 30.6 371.0 30.6 372.0 30.6 373.0 30.6 374.0 30.6 375.0 30.6 376.0 30.6 377.0 30.6 378.0 30.6 379.0 30.6 380.0 30.6 381.0 30.6 382.0 30.6 383.0 30.6 384.0 30.6 385.0 30.6 386.0 30.6 387.0 30.6 388.0 30.6 389.0 30.6 390.0 30.6 391.0 30.7 392.0 30.8 393.0 31.2 394.0 31.9 395.0 33.3 396.0 36 397.0 40.5 398.0 47.2 399.0 56.4 400.0 67.5 401.0 79.4 402.0 90.3 403.0 97.9 404.0 100.6 405.0 97.9 406.0 90.3 407.0 79.4 408.0 67.5 409.0 56.4 410.0 47.2 411.0 40.5 412.0 36 413.0 33.3 414.0 31.9 415.0 31.2 416.0 30.8 417.0 30.7 418.0 30.6 419.0 30.6 420.0 30.6 421.0 30.6 422.0 30.6 423.0 30.6 424.0 30.6 425.0 30.6 426.0 30.6 427.0 30.6 428.0 30.6 429.0 30.6 430.0 30.6 431.0 30.6 432.0 30.6 433.0 30.6 434.0 30.6 435.0 30.6 436.0 30.6 437.0 30.6 438.0 30.6 439.0 30.6 440.0 30.6 441.0 30.6 442.0 30.6 navy
line 404 27.6 404 99.6 dash
text 410 91 "end point" left size=6.4
:::

## 4.8.2 Instrumentation

**Platinum electrode** (indicator), **saturated calomel electrode** (reference), burette, stirrer and a **potentiometer** or digital voltmeter with high resistance.

## 4.8.3 Estimation of iron

1. The sample (steel dissolved in dilute H_{2}SO_{4}, or an effluent) contains Fe^{2+}. 25 mL of it is put into a beaker with dilute H_{2}SO_{4}.
2. The Pt and the calomel electrode are dipped in and joined to the meter.
3. Standard **K_{2}Cr_{2}O_{7}** solution is added in steps of 0.5 mL from the burette. The solution is stirred, and the voltage is noted: **Cr_{2}O_{7}^{2−} + 14H^{+} + 6Fe^{2+} → 2Cr^{3+} + 6Fe^{3+} + 7H_{2}O**
4. The potential of the Pt electrode is **E = E° + 0.0591 log([Fe^{3+}]/[Fe^{2+}])**. Before the end point the ratio changes slowly. At the equivalence point Fe^{2+} disappears and E jumps to the value of the chromium system.
5. **ΔE/ΔV** is plotted against the volume. The **peak** gives the equivalence volume V.

:::panel
**N_{Fe} = (N_{dichromate} × V)/V_{sample}**. Iron = N_{Fe} × 55.85 g/L
:::

**Advantages:** coloured and turbid solutions, very dilute solutions, exact, can be automatic.

:::note Example 10 (iron by potentiometry)
25 mL of a solution with Fe^{2+} needs 8.4 mL of 0.050 N K_{2}Cr_{2}O_{7}. Find the amount of iron in 1 litre and in the sample.
N = 0.050 × 8.4/25 = 0.0168 N. Iron = 0.0168 × 55.85 = **0.938 g/L**. In 25 mL: 0.938 × 0.025 = **23.5 mg**.
:::

# 4.9 Conductometric Sensor: Estimation of an Acid Mixture

:::fig Conductometric titration of an acid mixture
type: draw
size: 460 137.6
poly 41 22.6 131 22.6 131 59.6 41 59.6 thin fill=blue
pline 37.0 81.6 40.0 79.6 40.0 21.6 132.0 21.6 132.0 79.6 135.0 81.6 navy
poly 64.5 79.6 71.5 79.6 71.5 121.6 64.5 121.6 thin fill=pink
pline 64.5 131.6 64.5 79.6 66.6 75.6 66.6 67.6 navy
pline 71.5 131.6 71.5 79.6 69.4 75.6 69.4 67.6 navy
line 62 74.6 74 74.6 thick
poly 92 27.6 118 27.6 118 93.6 92 93.6 thin fill=white
poly 97 33.6 100 33.6 100 47.6 97 47.6 thin fill=grey
poly 110 33.6 113 33.6 113 47.6 110 47.6 thin fill=grey
line 98.5 47.6 98.5 105.6 navy
line 111.5 47.6 111.5 99.6 navy
pline 98.5 105.6 162.0 105.6 162.0 93.6 navy
pline 111.5 99.6 152.0 99.6 152.0 93.6 navy
poly 142 67.6 182 67.6 182 93.6 142 93.6 thin fill=green
text 162 78 "meter" center bold size=6.8
line 98 37.6 34 45.6 thin
dot 98.0 37.6
text 31 43 "Pt plates" right size=6.8
line 68 113.6 48 121.6 thin
dot 68.0 113.6
text 45 119 "NaOH" right size=6.8
text 86 7 "HCl + CH_{3}COOH" center size=6.6
arrow 250 27.6 446 27.6 navy
arrow 250 27.6 250 115.6 navy
text 348 16 "volume of NaOH (mL)" center size=6.8
text 250 120 "conductance" center size=6.8
line 258 103.6 320 53.6 red
line 320 53.6 378 63.6 navy
line 378 63.6 428 107.6 gold
line 320 27.6 320 53.6 dash
line 378 27.6 378 63.6 dash
text 324 32 "V_{1}" left bold size=7
text 382 32 "V_{2}" left bold size=7
text 298 87 "HCl" left size=6.8
text 348 67 "CH_{3}COOH" center size=6.8
text 396 91 "extra OH^{−}" right size=6.8
:::

## 4.9.1 Principle

The **conductance** of an electrolyte solution depends on the **number of ions** present and their **mobility** (ionic conductance). When a titration replaces ions of one mobility with ions of a different mobility, the conductance changes, and the **equivalence point** appears as a sharp change in the **slope** of the conductance-volume graph. H^{+} (349.8 S cm^{2}/mol) and OH^{−} (198.6 S cm^{2}/mol) have much higher ionic conductances than other ions (Na^{+} 50.1, CH_{3}COO^{−} 40.9), which makes acid-base titrations easy to follow.

## 4.9.2 Construction

A **conductivity cell** consists of **two platinum electrodes** (platinised, of fixed area and separation) sealed in a glass tube, dipped in the solution and connected to a **conductivity meter** (an AC Wheatstone-bridge circuit that avoids electrolysis). The solution is stirred after each addition of titrant.

## 4.9.3 Estimation of an acid mixture (HCl + CH_{3}COOH)

A known volume of the mixture of a **strong acid (HCl)** and a **weak acid (CH_{3}COOH)** is titrated against standard **NaOH**, recording the conductance after each addition:

- **Region 1 (conductance falls):** NaOH first neutralises the strong acid. Highly mobile H^{+} ions are replaced by slow Na^{+} ions: HCl + NaOH → NaCl + H_{2}O. Conductance **decreases** until all HCl is neutralised (first break, volume V_{1}).
- **Region 2 (conductance rises slowly):** NaOH now neutralises the weak acid, converting poorly ionised CH_{3}COOH into fully ionised sodium acetate: CH_{3}COOH + NaOH → CH_{3}COONa + H_{2}O. Conductance **increases slowly** until all acetic acid is neutralised (second break, volume V_{2}).
- **Region 3 (conductance rises steeply):** excess NaOH adds highly mobile OH^{−} ions; conductance **increases sharply**.

**Calculations:** volume of NaOH for HCl = V_{1}; for CH_{3}COOH = (V_{2} − V_{1}).

**N_{HCl} = (N_{NaOH} × V_{1})/V_{acid}**,   **N_{CH3COOH} = (N_{NaOH} × (V_{2} − V_{1}))/V_{acid}**

Amount (g/L) = normality × equivalent weight (HCl 36.5, CH_{3}COOH 60).

**Advantages:** works for coloured, turbid or very dilute solutions and for weak acids where indicators fail; no indicator is needed; both acids are found in one titration.

:::note Example 11
25 mL of an acid mixture was titrated conductometrically with 0.1 N NaOH. The breaks occurred at 4.5 mL and 9.0 mL. Find the amounts of HCl and CH_{3}COOH in g/L.
N_{HCl} = 0.1 × 4.5/25 = 0.018 N;  HCl = 0.018 × 36.5 = **0.657 g/L**
N_{CH3COOH} = 0.1 × (9.0 − 4.5)/25 = 0.018 N;  CH_{3}COOH = 0.018 × 60 = **1.08 g/L**
:::

# 4.10 Practice (with answers)

:::panel
1. What is the potential of the standard hydrogen electrode? (**0 V**)
2. Write the Nernst equation at 298 K. (**E = E° + (0.0591/n) log[M^{n+}]**)
3. What is the potential of the saturated calomel electrode? (**0.242 V**)
4. On which concentration does the potential of the calomel electrode depend? (**chloride**)
5. Which ions change places at the glass surface? (**H^{+} and Na^{+}**)
6. By how much does the potential change per pH unit? (**0.0591 V**)
7. Which electrode of a concentration cell is the anode? (**the one in the dilute solution**)
8. Find the emf of Ag | Ag^{+}(0.01 M) || Ag^{+}(1 M) | Ag. (**0.118 V**)
9. State the law of colorimetry. (**Beer-Lambert: A = εcl**)
10. Which electrode is the indicator electrode in the iron titration? (**platinum**)
11. Which curve shows the end point best? (**ΔE/ΔV against volume: peak**)
12. Why does the conductance fall at the beginning? (**fast H^{+} ions are replaced by slow Na^{+} ions**)
:::

# 4.11 Quick Revision

:::panel
**Electrodes:** metal-ion, metal-insoluble salt, gas, redox, ion selective, amalgam; reference and indicator.
**Nernst:** E = E° + (0.0591/n) log[M^{n+}] at 298 K; E_{cell} = E°_{cell} − (0.0591/n) log Q.
**Calomel:** Hg/Hg_{2}Cl_{2}/Cl^{−}; Hg_{2}Cl_{2} + 2e^{−} → 2Hg + 2Cl^{−}; 0.242 V (saturated KCl).
**Glass electrode:** Ag/AgCl/0.1 M HCl/glass; E_{G} = E°_{G} − 0.0591 pH; with calomel: pH = (E°_{G} − E_{cell} − 0.242)/0.0591.
**Concentration cell:** E = (0.0591/n) log(C_{2}/C_{1}); dilute side = anode.
**Sensors:** receptor + transducer; colorimetric, potentiometric, conductometric, amperometric.
**Colorimetry:** A = εcl; lamp, filter, cell, photocell; Cu^{2+} + 4NH_{3} → [Cu(NH_{3})_{4}]^{2+}, 620 nm, calibration line.
**Potentiometry:** Pt + calomel, Fe^{2+} with K_{2}Cr_{2}O_{7}; E = E° + 0.0591 log([Fe^{3+}]/[Fe^{2+}]); peak of ΔE/ΔV.
**Conductometry:** falls (HCl, to V_{1}), rises slowly (CH_{3}COOH, to V_{2}), rises steeply (OH^{−}).
:::

# 4.12 Important Exam Questions

:::panel
1. What is an electrode potential? Explain the types of electrodes.
2. Derive the Nernst equation for a single electrode potential.
3. What is a reference electrode? Explain the construction, working and applications of the calomel electrode.
4. What is an ion selective electrode? Explain the construction and working of the glass electrode. How is the pH determined?
5. What is a concentration cell? Explain its construction and working and derive its emf. Solve numericals.
6. Explain the principle and instrumentation of a colorimetric sensor and its use in the estimation of copper.
7. Explain the principle and instrumentation of potentiometric sensors and the estimation of iron.
8. Explain the principle of a conductometric sensor and the estimation of an acid mixture with the graph.
:::
