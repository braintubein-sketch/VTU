---
code: 1BCHES102
subject: Applied Chemistry for Smart Systems
scheme: VTU 2025 Scheme
module: 1
title: Functional Materials for Memory and Display Systems
syllabus: Memory devices: introduction, organic semiconductors, types of organic semiconductors used in memory devices, p-type semiconductor pentacene and n-type semiconductor perfluoropentacene; differences between organic and inorganic memory devices; construction, working and advantages of pentacene semiconductor chip. Resistive RAM (ReRAM) materials: introduction, synthesis of TiO2-RAM nanomaterial by sol-gel method, properties and applications. Display systems: introduction, liquid crystals - classification, properties and applications; construction, working principle and applications of LEDs, OLEDs, AMOLEDs and QLEDs. (Text: Suba Ramesh et al., Engineering Chemistry, Wiley; Gadag and Shetty, A Textbook of Engineering Chemistry)
---

# 1.1 Memory Devices

## 1.1.1 Introduction

A **memory device** stores information as two (or more) clearly distinguishable physical states that represent the binary digits **0 and 1**, and lets the information be written, read and (for most devices) erased. The physical state may be:

- **Stored charge**: DRAM capacitors, flash memory (charge trapped on a floating gate).
- **Resistance**: resistive RAM (ReRAM), phase-change memory.
- **Magnetisation**: hard disks, MRAM.

Memories are **volatile** (data lost when power is switched off, e.g. DRAM, SRAM) or **non-volatile** (data retained without power, e.g. flash, ReRAM). Conventional memories are made from **inorganic** semiconductors (silicon) and metal oxides. New devices use **organic semiconductors** (for flexible, low-cost electronics) and **oxide nanomaterials** (for ReRAM).

## 1.1.2 Organic semiconductors

**Organic semiconductors** are carbon-based molecules or polymers with a **π-conjugated** system: alternating single and double bonds, so that the p-orbitals of neighbouring carbon atoms overlap and the **π-electrons are delocalised** over the molecule.

- The highest occupied molecular orbital (**HOMO**) and the lowest unoccupied molecular orbital (**LUMO**) play the roles of the valence band and conduction band. The HOMO-LUMO gap is typically **1.5 to 3 eV**.
- Charge moves **within** a molecule along the conjugated system, and **between** molecules by **hopping** (helped by close π-π stacking in a crystal or thin film). Mobilities are lower than in silicon (about 10^{−3} to 10 cm^{2}/(V s)).
- They can be deposited at **low temperature** by vacuum evaporation or from **solution** (printing, spin-coating) onto **flexible plastic** substrates.

**Types of organic semiconductors used in memory devices:**

| Basis | Type | Examples |
|---|---|---|
| Molecular size | Small molecules | Pentacene, rubrene, fullerene C_{60}, copper phthalocyanine |
| Molecular size | Conjugated polymers | Poly(3-hexylthiophene) (P3HT), PEDOT:PSS, polyfluorenes |
| Majority carriers | **p-type** (hole-transporting): HOMO close to the work function of gold | **Pentacene**, P3HT, rubrene |
| Majority carriers | **n-type** (electron-transporting): low-lying LUMO | **Perfluoropentacene**, C_{60}, PCBM, perylene diimides |

## 1.1.3 p-type semiconductor: pentacene

**Pentacene (C_{22}H_{14})** is a polycyclic aromatic hydrocarbon made of **five benzene rings fused in a straight line**.

- It is a **p-type** organic semiconductor: holes are the main charge carriers. Its molecules pack in a herringbone arrangement with strong π-π overlap, giving one of the **highest hole mobilities** among organic thin films (about 1 cm^{2}/(V s), higher in single crystals).
- HOMO about −5.0 eV, which matches the work function of **gold** electrodes, so holes are injected easily.
- It is a deep-blue/violet crystalline solid, almost insoluble, so it is deposited by **vacuum thermal evaporation**.
- **Limitation:** it is sensitive to light and air (it is oxidised to pentacenequinone), so devices need encapsulation.

## 1.1.4 n-type semiconductor: perfluoropentacene

**Perfluoropentacene (C_{22}F_{14})** is pentacene in which **all 14 hydrogen atoms are replaced by fluorine atoms**.

- Fluorine is strongly **electron-withdrawing**, which lowers the energies of both HOMO and LUMO. The low-lying LUMO makes it easy to **inject and transport electrons**: perfluoropentacene is an **n-type** semiconductor (electron mobility about 0.1 cm^{2}/(V s)).
- It keeps the same flat, five-ring shape and packs in a similar way to pentacene, so it is **structurally compatible** with it.
- Combining p-type pentacene and n-type perfluoropentacene allows **complementary (CMOS-like) organic circuits** and **ambipolar** transistors and memories with lower power consumption.

:::fig From pentacene to perfluoropentacene
type: flow
Pentacene C22H14 | five fused benzene rings; p-type (holes) | blue
Replace all H by F | strongly electron-withdrawing fluorine | cream
Perfluoropentacene C22F14 | lower LUMO; n-type (electrons) | green
Together | complementary organic circuits and memories | pink
:::

## 1.1.5 Differences between organic and inorganic memory devices

| Feature | Organic memory devices | Inorganic memory devices |
|---|---|---|
| Active material | Carbon-based molecules or polymers (pentacene, P3HT) | Silicon, metal oxides (HfO_{2}, TiO_{2}), chalcogenides |
| Processing | Low temperature (below 150 °C); solution printing or evaporation | High temperature (often above 800 °C), vacuum deposition, photolithography |
| Substrate | Flexible plastic, paper, glass | Rigid silicon wafers |
| Cost | Low; large-area, roll-to-roll printing possible | High fabrication cost |
| Charge mobility | Low (10^{−3} to 10 cm^{2}/(V s)) | High (about 1400 cm^{2}/(V s) for electrons in Si) |
| Speed and density | Slower, lower density | Very fast, very high density |
| Stability | Sensitive to oxygen, moisture, light, heat; shorter life | Very stable and reliable |
| Mechanical property | Flexible, bendable, lightweight | Brittle |
| Tunability | Properties tuned by chemical design of molecules | Tuned by doping and device engineering |
| Typical applications | Flexible and wearable electronics, RFID tags, smart labels, e-skin | Computers, phones, servers (DRAM, flash, SSDs) |

## 1.1.6 Pentacene semiconductor chip: construction, working and advantages

A pentacene memory chip is built from **organic field-effect transistors (OFETs)** whose threshold voltage can be shifted and held, so each transistor stores one bit.

:::fig Pentacene transistor as a memory cell: section and curve
type: draw
size: 460 108
poly 30 21.6 180 21.6 180 37.6 30 37.6 thin fill=blue
poly 30 37.6 180 37.6 180 49.6 30 49.6 thin fill=green
poly 30 49.6 180 49.6 180 59.6 30 59.6 thin fill=pink
poly 30 59.6 180 59.6 180 75.6 30 75.6 thin fill=cream
poly 40 75.6 80 75.6 80 85.6 40 85.6 thin fill=grey
poly 130 75.6 170 75.6 170 85.6 130 85.6 thin fill=grey
text 84 61.5 "+" center bold size=7.4
text 92.5 61.5 "+" center bold size=7.4
text 101 61.5 "+" center bold size=7.4
text 109.5 61.5 "+" center bold size=7.4
text 118 61.5 "+" center bold size=7.4
text 126.5 61.5 "+" center bold size=7.4
circle 42.0 54.6 2.2 thin fill=grey
circle 58.0 54.6 2.2 thin fill=grey
circle 74.0 54.6 2.2 thin fill=grey
circle 90.0 54.6 2.2 thin fill=grey
circle 106.0 54.6 2.2 thin fill=grey
circle 122.0 54.6 2.2 thin fill=grey
circle 138.0 54.6 2.2 thin fill=grey
circle 154.0 54.6 2.2 thin fill=grey
circle 170.0 54.6 2.2 thin fill=grey
arrow 86 70.6 126 70.6 red
text 60 91 "source (Au)" center size=6.6
text 150 91 "drain (Au)" center size=6.6
line 174 67.6 194 79.6 thin
dot 174.0 67.6
text 197 77 "pentacene" left size=6.8
line 174 54.6 194 59.6 thin
dot 174.0 54.6
text 197 57 "stored charge" left size=6.8
line 174 43.6 194 41.6 thin
dot 174.0 43.6
text 197 39 "dielectric" left size=6.8
line 174 29.6 194 23.6 thin
dot 174.0 29.6
text 197 21 "gate" left size=6.8
text 105 7 "holes form the channel" center size=6.6
arrow 300 29.6 430 29.6 navy
arrow 300 29.6 300 91.6 navy
text 365 18 "gate voltage (V)" center size=6.8
text 300 96 "current" center size=6.8
pline 310.0 81.6 334.0 75.6 352.0 51.6 364.0 35.6 420.0 33.6 red
pline 310.0 79.6 320.0 73.6 330.0 51.6 338.0 35.6 364.0 33.6 blue
arrow 354 59.6 336 59.6 gold
text 372 61 "charge stored:" left size=6.4
text 372 51 "curve moves (0 or 1)" left size=6.4
:::

**Construction (bottom-gate, top-contact OFET memory cell):**

:::fig Layers of a pentacene OFET memory cell (bottom to top)
type: layers
labelw: 140
Source and drain electrodes | gold, evaporated on top; channel length a few μm | lav
Pentacene active layer | about 50 nm, vacuum evaporated; p-type channel | cream
Charge-storage layer | floating gate (metal nanoparticles) or polymer electret | pink
Gate dielectric | SiO2 or polymer (PMMA, PVA) | green
Gate electrode and substrate | doped Si, or metal on a flexible plastic film | blue
:::

- **Substrate and gate electrode:** a heavily doped silicon wafer, or a metal (Al, Au) gate on glass or flexible plastic (PET, polyimide).
- **Gate dielectric:** an insulating layer (SiO_{2} or a polymer such as PMMA or PVA).
- **Charge-storage layer:** a **floating gate** (a thin metal or nanoparticle layer) or a **polymer electret** that can trap charge.
- **Active layer:** a thin film of **pentacene** deposited by vacuum evaporation.
- **Source and drain electrodes:** gold contacts on top of the pentacene, separated by a narrow channel.
- **Encapsulation:** a protective layer against air and moisture.

**Working:**

- **Transistor action:** when a **negative gate voltage** is applied, holes accumulate in the pentacene at the dielectric interface and form a conducting **channel**; a current flows between source and drain (ON state). With zero or positive gate voltage there is almost no channel (OFF state).
- **Programming (write):** a large gate voltage pulse injects charges into the storage layer, where they remain **trapped**. The trapped charge shifts the **threshold voltage** of the transistor.
- **Reading:** a small read voltage is applied to the gate. A cell with a shifted threshold gives a **high** drain current (**1**) and an unshifted cell a **low** current (**0**). Reading does not disturb the stored charge.
- **Erasing:** a gate pulse of the opposite polarity removes the trapped charge and restores the original threshold.
- Since the trapped charge stays without power, the memory is **non-volatile**.

**Advantages:** low-temperature, low-cost fabrication; compatible with **flexible** and large-area substrates and with printing; lightweight; molecules can be chemically tuned; suitable for flexible displays, RFID tags, smart cards, wearable sensors and disposable electronics.

## 1.1.7 Comparison of memory technologies

| Technology | Storage mechanism | Volatile? | Speed | Typical use |
|---|---|---|---|---|
| DRAM | Charge on a tiny capacitor (refreshed every few ms) | Yes | Very fast (ns) | Main memory of computers |
| SRAM | State of a 6-transistor flip-flop | Yes | Fastest | CPU cache |
| Flash (NAND) | Charge trapped on a floating gate | No | Fast read, slower write | SSDs, pen drives, phones |
| ReRAM | Resistance of an oxide layer (filament) | No | Very fast (ns), low power | Embedded memory, neuromorphic chips |
| Organic (OFET) memory | Charge trapped in an organic transistor | No | Slow (ms to μs) | Flexible electronics, RFID tags, e-labels |

# 1.2 Resistive RAM (ReRAM) Materials

## 1.2.1 Introduction

**ReRAM (resistive random-access memory)** stores data as the **electrical resistance** of a thin insulating layer. A ReRAM cell has a simple **metal-insulator-metal (MIM)** structure, for example **Pt / TiO_{2} / Pt**:

- In the **high-resistance state (HRS)** the cell represents **0**; in the **low-resistance state (LRS)** it represents **1**.
- **SET:** applying a suitable voltage moves **oxygen vacancies** (or metal ions) in the oxide, forming a thin **conducting filament** between the electrodes: the cell switches to LRS.
- **RESET:** a voltage of opposite polarity (or a larger current) **ruptures** the filament: the cell returns to HRS.
- The state remains without power (non-volatile) and is read with a small voltage that does not change it.

ReRAM is **fast** (switching in nanoseconds), **low-power**, **highly scalable** (cells of a few nanometres), can be stacked in dense **crossbar arrays**, and can store intermediate resistance values, which makes it attractive for **neuromorphic (brain-like) computing** as artificial synapses (memristors).

:::fig Switching of a TiO_{2} ReRAM cell
type: draw
size: 460 121
poly 24 89.6 124 89.6 124 101.6 24 101.6 thin fill=grey
poly 24 43.6 124 43.6 124 89.6 24 89.6 thin fill=cream
poly 24 31.6 124 31.6 124 43.6 24 43.6 thin fill=grey
circle 36.0 53.6 2.6 thin fill=pink
circle 52.0 75.6 2.6 thin fill=pink
circle 64.0 59.6 2.6 thin fill=pink
circle 80.0 79.6 2.6 thin fill=pink
circle 90.0 51.6 2.6 thin fill=pink
circle 104.0 69.6 2.6 thin fill=pink
circle 114.0 55.6 2.6 thin fill=pink
circle 44.0 65.6 2.6 thin fill=pink
circle 98.0 81.6 2.6 thin fill=pink
text 74 91 "Pt" center size=6.6
text 74 33 "Pt" center size=6.6
text 74 17 "high resistance: 0" center bold size=6.8
text 74 7 "vacancies spread out" center size=6.2
arrow 130 66.6 166 66.6 red
text 148 71 "SET" center size=6.4
poly 172 89.6 272 89.6 272 101.6 172 101.6 thin fill=grey
poly 172 43.6 272 43.6 272 89.6 172 89.6 thin fill=cream
poly 172 31.6 272 31.6 272 43.6 172 43.6 thin fill=grey
circle 222.0 47.1 2.6 thin fill=pink
circle 222.0 52.1 2.6 thin fill=pink
circle 222.0 57.1 2.6 thin fill=pink
circle 222.0 62.1 2.6 thin fill=pink
circle 222.0 67.1 2.6 thin fill=pink
circle 222.0 72.1 2.6 thin fill=pink
circle 222.0 77.1 2.6 thin fill=pink
circle 222.0 82.1 2.6 thin fill=pink
circle 222.0 87.1 2.6 thin fill=pink
circle 190.0 65.6 2.6 thin fill=pink
circle 254.0 57.6 2.6 thin fill=pink
text 222 91 "Pt" center size=6.6
text 222 33 "Pt" center size=6.6
text 222 17 "SET: low resistance: 1" center bold size=6.8
text 222 7 "filament joins the electrodes" center size=6.2
arrow 278 66.6 314 66.6 red
text 296 71 "RESET" center size=6.4
poly 320 89.6 420 89.6 420 101.6 320 101.6 thin fill=grey
poly 320 43.6 420 43.6 420 89.6 320 89.6 thin fill=cream
poly 320 31.6 420 31.6 420 43.6 320 43.6 thin fill=grey
circle 370.0 47.1 2.6 thin fill=pink
circle 370.0 52.1 2.6 thin fill=pink
circle 370.0 57.1 2.6 thin fill=pink
circle 370.0 62.1 2.6 thin fill=pink
circle 370.0 67.1 2.6 thin fill=pink
circle 354.0 79.6 2.6 thin fill=pink
circle 386.0 77.6 2.6 thin fill=pink
circle 338.0 65.6 2.6 thin fill=pink
circle 402.0 57.6 2.6 thin fill=pink
text 370 91 "Pt" center size=6.6
text 370 33 "Pt" center size=6.6
text 370 17 "RESET: 0 again" center bold size=6.8
text 370 7 "filament is broken" center size=6.2
line 52 75.6 62 111.6 thin
dot 52.0 75.6
text 65 109 "oxygen vacancy" left size=6.8
text 172 109 "TiO_{2} between two Pt electrodes" left size=6.8
:::

## 1.2.2 Synthesis of TiO2 nanomaterial by the sol-gel method

The **sol-gel method** builds an oxide network from molecular precursors in solution, at low temperature:

1. **Precursor solution:** titanium(IV) isopropoxide (TTIP), Ti(OCH(CH_{3})_{2})_{4}, is dissolved in an alcohol (ethanol or isopropanol). A small amount of acid (HNO_{3} or HCl) is added to control the reaction rate.
2. **Hydrolysis:** water (mixed with alcohol) is added **drop by drop** with constant stirring. The alkoxide groups are replaced by OH groups:
   Ti(OR)_{4} + 4H_{2}O → Ti(OH)_{4} + 4ROH   (R = isopropyl)
3. **Condensation (polymerisation):** the hydroxide units link through Ti-O-Ti bridges, releasing water, and a colloidal **sol** forms:
   Ti(OH)_{4} → TiO_{2} + 2H_{2}O
4. **Gelation and ageing:** on standing, the sol particles join into a three-dimensional network: a **gel**. Ageing for some hours strengthens the network.
5. **Drying:** the gel is dried at about 100 °C to remove solvent, giving a **xerogel**.
6. **Calcination:** heating at about **400-500 °C** removes organic residues and crystallises the oxide into **anatase TiO_{2} nanoparticles** (higher temperatures give the rutile phase).

For a ReRAM device, the TiO_{2} sol is **spin-coated** as a thin film onto the bottom electrode, annealed, and covered with the top electrode.

:::fig Sol-gel synthesis of TiO2
type: steps
cols: 3
Precursor | TTIP in alcohol with acid | blue
Hydrolysis | add water dropwise; Ti(OH)4 | cream
Condensation | Ti-O-Ti links form a sol | green
Gel | 3D network; ageing | pink
Drying | about 100 °C; xerogel | lav
Calcination | 400-500 °C; anatase TiO2 nanoparticles | grey
:::

**Advantages of sol-gel:** low temperature, high purity and homogeneity, control of particle size and composition, easy coating of large areas, inexpensive equipment.

## 1.2.3 Properties and applications of TiO2 for ReRAM

**Properties:** wide band gap (anatase about 3.2 eV, rutile about 3.0 eV), high dielectric constant, good chemical and thermal stability, non-toxic and inexpensive, and — essential for ReRAM — **mobile oxygen vacancies** whose arrangement can be changed by an electric field, giving a large **ON/OFF resistance ratio**, good endurance and retention.

**Applications:** non-volatile ReRAM memory chips, **memristors** for neuromorphic and in-memory computing, embedded memory in microcontrollers and IoT devices, and (outside memory) photocatalysis, gas sensors, dye-sensitised solar cells and self-cleaning coatings.

# 1.3 Display Systems

## 1.3.1 Introduction

A **display** converts electrical signals into a visible image. Displays are:

- **Non-emissive:** they do not produce light themselves but control light from a backlight, e.g. **liquid crystal displays (LCDs)**.
- **Emissive:** each pixel produces its own light, e.g. **LED, OLED, AMOLED, QLED** displays.

Each pixel is usually made of red, green and blue **sub-pixels** whose brightness is controlled to produce any colour.

## 1.3.2 Liquid crystals

**Liquid crystals (LCs)** are substances that exist in a state **between the crystalline solid and the isotropic liquid**: they **flow** like a liquid but their molecules keep some **orientational order** like a crystal. This intermediate state is called a **mesophase**. LC molecules are usually **rod-shaped** (calamitic) or **disc-shaped** (discotic), e.g. 4-cyano-4'-pentylbiphenyl (5CB), cholesteryl benzoate.

:::fig Order of the molecules in crystals, liquid crystals and liquids
type: draw
size: 460 108.6
poly 12 34.6 88 34.6 88 102.6 12 102.6 thin fill=white
text 50 19 "crystal" center bold size=6.8
line 18 37.6 18 49.6 navy
line 18 54.2 18 66.2 navy
line 18 70.8 18 82.8 navy
line 18 87.4 18 99.4 navy
line 26 37.6 26 49.6 navy
line 26 54.2 26 66.2 navy
line 26 70.8 26 82.8 navy
line 26 87.4 26 99.4 navy
line 34 37.6 34 49.6 navy
line 34 54.2 34 66.2 navy
line 34 70.8 34 82.8 navy
line 34 87.4 34 99.4 navy
line 42 37.6 42 49.6 navy
line 42 54.2 42 66.2 navy
line 42 70.8 42 82.8 navy
line 42 87.4 42 99.4 navy
line 50 37.6 50 49.6 navy
line 50 54.2 50 66.2 navy
line 50 70.8 50 82.8 navy
line 50 87.4 50 99.4 navy
line 58 37.6 58 49.6 navy
line 58 54.2 58 66.2 navy
line 58 70.8 58 82.8 navy
line 58 87.4 58 99.4 navy
line 66 37.6 66 49.6 navy
line 66 54.2 66 66.2 navy
line 66 70.8 66 82.8 navy
line 66 87.4 66 99.4 navy
line 74 37.6 74 49.6 navy
line 74 54.2 74 66.2 navy
line 74 70.8 74 82.8 navy
line 74 87.4 74 99.4 navy
line 82 37.6 82 49.6 navy
line 82 54.2 82 66.2 navy
line 82 70.8 82 82.8 navy
line 82 87.4 82 99.4 navy
poly 101 34.6 177 34.6 177 102.6 101 102.6 thin fill=white
text 139 19 "smectic" center bold size=6.8
line 106.7 37.6 105.7 49.6 navy
line 107.1 54.2 106.3 66.2 navy
line 105.8 70.8 105.6 82.8 navy
line 107.9 87.4 108.6 99.4 navy
line 116.1 37.6 115.4 49.6 navy
line 115.4 54.2 114.8 66.2 navy
line 114.5 70.8 113.5 82.8 navy
line 113.6 87.4 114.7 99.4 navy
line 123.6 37.6 124.4 49.6 navy
line 124.3 54.2 123.5 66.2 navy
line 122.3 70.8 122.6 82.8 navy
line 123.3 87.4 124.1 99.4 navy
line 132.7 37.6 131.6 49.6 navy
line 131.1 54.2 131.5 66.2 navy
line 131.4 70.8 130.6 82.8 navy
line 131.4 87.4 130.4 99.4 navy
line 139.8 37.6 140.8 49.6 navy
line 139.4 54.2 138.9 66.2 navy
line 140.1 70.8 140.3 82.8 navy
line 139.7 87.4 140.6 99.4 navy
line 147.1 37.6 146.9 49.6 navy
line 147.4 54.2 147.2 66.2 navy
line 146.2 70.8 145.7 82.8 navy
line 148.5 87.4 147.4 99.4 navy
line 153.5 37.6 153.8 49.6 navy
line 154.3 54.2 154.4 66.2 navy
line 155.1 70.8 154.7 82.8 navy
line 156.9 87.4 156.1 99.4 navy
line 163.1 37.6 162.4 49.6 navy
line 163.7 54.2 163.1 66.2 navy
line 162.3 70.8 162.9 82.8 navy
line 162.4 87.4 162.5 99.4 navy
line 172.7 37.6 171.7 49.6 navy
line 170 54.2 169.3 66.2 navy
line 171.7 70.8 171.9 82.8 navy
line 170.4 87.4 170 99.4 navy
poly 190 34.6 266 34.6 266 102.6 190 102.6 thin fill=white
text 228 19 "nematic" center bold size=6.8
line 197.5 40.6 197.2 52.6 navy
line 196.5 55.1 197.7 67.1 navy
line 197.5 69.7 200.1 81.5 navy
line 197.1 84.3 199.8 95.9 navy
line 206.3 46.6 205 58.6 navy
line 206.7 61.2 208.3 73 navy
line 205.1 75.7 207.7 87.5 navy
line 205.9 90.2 207.8 102 navy
line 215.7 40.7 213.9 52.5 navy
line 216.1 55.2 214 67 navy
line 213.6 69.8 216.3 81.4 navy
line 216.3 84.3 213.4 95.9 navy
line 223.9 46.7 221.9 58.5 navy
line 224.8 61.1 224 73.1 navy
line 224.6 75.7 222.2 87.5 navy
line 225 90.1 224.5 102.1 navy
line 233.1 40.7 230.5 52.5 navy
line 232.5 55.2 230.5 67 navy
line 233.8 69.7 231.7 81.5 navy
line 231.5 84.1 231.5 96.1 navy
line 239.1 46.8 241.9 58.4 navy
line 240.2 61.1 240.3 73.1 navy
line 241.8 75.6 241.3 87.6 navy
line 242 90.1 241.9 102.1 navy
line 249.3 40.6 248.8 52.6 navy
line 248.9 55.1 248.4 67.1 navy
line 248 69.7 250.2 81.5 navy
line 250.3 84.1 250.3 96.1 navy
line 258 46.6 256.5 58.6 navy
line 258.5 61.2 256.8 73 navy
line 256.6 75.7 258.7 87.5 navy
line 258.8 90.2 256.2 102 navy
poly 279 34.6 355 34.6 355 102.6 279 102.6 thin fill=white
text 317 19 "cholesteric" center bold size=6.8
line 282.8 44.6 299.2 44.6 navy
line 299.8 44.6 316.2 44.6 navy
line 316.8 44.6 333.2 44.6 navy
line 333.8 44.6 350.2 44.6 navy
line 284.9 56.6 297.1 56.6 navy
line 301.9 56.6 314.1 56.6 navy
line 318.9 56.6 331.1 56.6 navy
line 335.9 56.6 348.1 56.6 navy
line 289.8 68.6 292.2 68.6 navy
line 306.8 68.6 309.2 68.6 navy
line 323.8 68.6 326.2 68.6 navy
line 340.8 68.6 343.2 68.6 navy
line 284.9 80.6 297.1 80.6 navy
line 301.9 80.6 314.1 80.6 navy
line 318.9 80.6 331.1 80.6 navy
line 335.9 80.6 348.1 80.6 navy
line 282.8 92.6 299.2 92.6 navy
line 299.8 92.6 316.2 92.6 navy
line 316.8 92.6 333.2 92.6 navy
line 333.8 92.6 350.2 92.6 navy
poly 368 34.6 444 34.6 444 102.6 368 102.6 thin fill=white
text 406 19 "liquid" center bold size=6.8
line 375.9 49.5 378.1 39.7 navy
line 372.1 61.6 381.9 59.6 navy
line 376.9 81.6 377.1 71.6 navy
line 372.2 91.1 381.8 94.1 navy
line 385.1 49.4 388.1 39.8 navy
line 382.2 62.9 391 58.3 navy
line 383.5 80.6 389.7 72.6 navy
line 383 96.1 390.2 89.1 navy
line 391.2 44.5 401.2 44.7 navy
line 394.8 55.8 397.6 65.4 navy
line 393.1 72.7 399.3 80.5 navy
line 394.3 97.2 398.1 88 navy
line 404.3 49.4 407.3 39.8 navy
line 404.6 65.5 407 55.7 navy
line 401.4 74.1 410.2 79.1 navy
line 401.4 95 410.2 90.2 navy
line 412.5 48.6 418.3 40.6 navy
line 410.9 62.8 419.9 58.4 navy
line 412.7 80.8 418.1 72.4 navy
line 410.4 93 420.4 92.2 navy
line 420.6 46.9 429.4 42.3 navy
line 420.8 63.4 429.2 57.8 navy
line 421.3 73.3 428.7 79.9 navy
line 423.8 97.5 426.2 87.7 navy
line 433.9 49.6 435.3 39.6 navy
line 433.4 55.7 435.8 65.5 navy
line 434.1 81.6 435.1 71.6 navy
line 434 97.6 435.2 87.6 navy
text 50 7 "order in place and direction" center size=6
text 139 7 "layers" center size=6
text 228 7 "same direction" center size=6
text 317 7 "direction turns" center size=6
text 406 7 "no order" center size=6
:::

**Classification:**

| Class | Description | Examples |
|---|---|---|
| **Thermotropic** | The mesophase appears in a **temperature** range on heating the pure compound | Used in displays and thermometers |
| ↳ Nematic | Molecules point roughly in the same direction (orientational order only), positions random | 5CB, MBBA (used in LCDs) |
| ↳ Smectic | Molecules are parallel **and** arranged in **layers** | Smectic A and C phases |
| ↳ Cholesteric (chiral nematic) | Nematic layers whose direction **twists** in a helix; reflects colour depending on pitch and temperature | Cholesteryl benzoate (LC thermometers, mood rings) |
| **Lyotropic** | The mesophase appears when the compound is dissolved in a solvent, depending on **concentration** | Soap-water, surfactants, cell membranes (phospholipids) |

**Properties:**

- **Optical anisotropy (birefringence):** the refractive index depends on the direction of light relative to the molecules, so LCs can rotate the plane of polarisation of light.
- **Dielectric anisotropy:** in an electric field the molecules **re-orient** along the field, changing the optical properties. This is the basis of LCDs.
- **Temperature sensitivity:** the helical pitch (and colour) of cholesterics changes with temperature.
- **Fluidity and low-voltage operation:** they respond to a few volts and very little power.

**Applications:** LCD screens (TVs, monitors, calculators, watches), LC thermometers and thermal mapping (medical, electronic hot-spot detection), optical switches and shutters, smart windows, sensors.

**Working of a twisted-nematic LCD pixel (in brief):** a nematic LC layer between two crossed polarisers is twisted by 90°. With no voltage, the twisted LC rotates the polarisation of light by 90° and the light passes (bright pixel). When a voltage is applied, the molecules align with the field, the twist disappears, the polarisation is not rotated and the second polariser blocks the light (dark pixel).

## 1.3.3 Light Emitting Diodes (LEDs)

**Principle:** an LED is a **p-n junction** of a **direct band-gap** semiconductor. In **forward bias**, electrons from the n-region and holes from the p-region recombine in the junction and release energy as **photons** (electroluminescence). The photon energy is about the band gap: **λ = hc/E_{g}** (λ in nm ≈ 1240/E_{g} in eV).

**Construction:** a small semiconductor chip (for example GaAsP, AlGaInP, InGaN) with p and n layers is mounted in a **reflector cup** on one lead, connected to the other lead by a fine gold wire, and enclosed in a transparent **epoxy lens** that directs the light. **White LEDs** use a **blue InGaN LED coated with a yellow phosphor** (cerium-doped YAG); blue + yellow appear white.

| Material | Band gap (eV) | Colour |
|---|---|---|
| GaAs | 1.43 | Infrared (remote controls) |
| AlGaInP / GaAsP | about 1.9-2.1 | Red, orange, yellow |
| InGaN (more In → smaller gap) | about 2.4-2.8 | Green, blue |
| GaN | 3.4 | Ultraviolet |

**Applications:** indicator lamps, general lighting (LED bulbs), traffic signals, vehicle lights, backlights for LCDs, large outdoor LED video walls, optical communication.

:::note Example 1
Find the colour of light from an LED made of a semiconductor with E_{g} = 2.7 eV, and the band gap needed for red light of 650 nm.
λ = 1240/2.7 = **459 nm** (blue).   E_{g} = 1240/650 = **1.91 eV** for red light.
:::

:::note Example 2
A white LED lamp uses a blue InGaN chip emitting at 450 nm. Find the band gap of the emitting layer. What would be the band gap for a GaAs infrared LED emitting at 870 nm?
E_{g} = 1240/450 = **2.76 eV**;  E_{g} = 1240/870 = **1.43 eV**
:::

## 1.3.4 Organic Light Emitting Diodes (OLEDs)

**Construction:** an OLED is a stack of thin organic layers (total about 100-200 nm) between two electrodes on a glass or flexible plastic substrate:

:::fig Layers of an OLED (light comes out through the transparent anode)
type: layers
labelw: 140
Cathode | low work-function metal: Al, Mg:Ag, LiF/Al | grey
Electron transport layer | e.g. Alq3, TPBi | lav
Emissive layer | Alq3 (green), doped hosts; colour set by molecule | pink
Hole transport layer | e.g. NPB | cream
Hole injection layer | PEDOT:PSS | green
Anode (transparent) | indium tin oxide (ITO) on glass or plastic | blue
:::

**Working principle:**

1. A voltage (a few volts) is applied: the anode (ITO) injects **holes** and the cathode injects **electrons**.
2. Holes move through the hole-transport layer and electrons through the electron-transport layer towards the **emissive layer**.
3. In the emissive layer an electron and a hole combine on a molecule to form an excited state called an **exciton**.
4. The exciton decays and emits a **photon**; the colour depends on the HOMO-LUMO gap of the emissive molecule. Light leaves through the transparent ITO anode.

**Advantages:** **self-emissive** (no backlight), so it can be very thin and **flexible/foldable**; **true black** and very high contrast; wide viewing angle; fast response; low power for dark images. **Disadvantages:** limited lifetime (especially of blue emitters), sensitivity to moisture and oxygen (needs encapsulation), possible **burn-in**.

**Applications:** smartphone and smartwatch screens, TVs, foldable devices, lighting panels, car dashboards.

| Feature | LCD | OLED |
|---|---|---|
| Light source | Separate backlight (LEDs); LC layer only controls light | Each pixel emits its own light |
| Thickness and flexibility | Thicker (backlight, two polarisers); rigid | Very thin; can be flexible or foldable |
| Black level and contrast | Backlight leaks through: greyish blacks | Pixels switched off: true black, very high contrast |
| Viewing angle | Narrower (colour shifts) | Wide |
| Response time | Milliseconds | Microseconds |
| Lifetime and cost | Long life, cheaper | Shorter life of blue emitters, costlier |

## 1.3.5 Active-Matrix OLED (AMOLED)

In an **AMOLED** display, every OLED pixel is driven by its own **thin-film transistor (TFT) circuit** (at least a switching TFT, a driving TFT and a storage capacitor) built on the substrate as an **active-matrix backplane**.

:::fig One AMOLED pixel: T1 switches, C keeps the voltage, T2 drives the OLED
type: draw
size: 460 117.6
line 40 99.6 210 99.6 navy
text 36 97 "scan" right size=6.8
line 54 19.6 54 111.6 navy
text 54 7 "data" center size=6.8
poly 66 65.6 102 65.6 102 83.6 66 83.6 thin fill=blue
text 84 72 "T1" center bold size=7
line 84 83.6 84 99.6 navy
line 54 74.6 66 74.6 navy
line 102 74.6 144 74.6 navy
poly 144 65.6 180 65.6 180 83.6 144 83.6 thin fill=green
text 162 72 "T2" center bold size=7
line 122 74.6 122 57.6 navy
line 114 57.6 130 57.6 navy
line 114 53.6 130 53.6 navy
line 122 53.6 122 37.6 navy
text 112 53 "C" right bold size=7
line 180 74.6 198 74.6 navy
line 198 74.6 198 57.6 navy
poly 188 57.6 208 57.6 198 43.6 thin fill=pink
line 188 43.6 208 43.6 navy
line 198 43.6 198 31.6 navy
text 198 21 "cathode" center size=6.4
arrow 210 53.6 224 61.6 gold
arrow 210 47.6 224 53.6 gold
text 228 47 "OLED" left bold size=7
text 122 27 "supply" center size=6.4
poly 300 25.6 450 25.6 450 40.6 300 40.6 thin fill=blue
text 375 30.5 "thin-film transistors on the substrate" center size=6.4
poly 300 42.6 450 42.6 450 57.6 300 57.6 thin fill=grey
text 375 47.5 "anode (ITO)" center size=6.4
poly 300 59.6 450 59.6 450 74.6 300 74.6 thin fill=pink
text 375 64.5 "organic layers (red, green, blue)" center size=6.4
poly 300 76.6 450 76.6 450 91.6 300 91.6 thin fill=grey
text 375 81.5 "cathode" center size=6.4
poly 300 93.6 450 93.6 450 108.6 300 108.6 thin fill=green
text 375 98.5 "encapsulation and touch glass" center size=6.4
text 375 9 "layers of an AMOLED" center bold size=6.8
:::

- **Construction:** substrate → **TFT backplane** (low-temperature polysilicon or oxide TFTs) → OLED layers (anode, organic layers, cathode) on top of each pixel circuit → **thin-film encapsulation** → touch layer, polariser and cover glass.
- **Working:** row and column lines select a pixel; the switching TFT charges the storage capacitor to a voltage that sets the brightness; the **driving TFT** then supplies a **steady current** to the OLED for the whole frame, even while other rows are being addressed.
- In contrast, **passive-matrix OLEDs (PMOLED)** light each row only briefly during scanning, so they need high instantaneous currents and are limited to small, simple displays.

**Advantages of AMOLED:** high resolution and large size, fast refresh rates (90-120 Hz and more), lower power, deep blacks, thin and flexible. **Applications:** most premium smartphones, smartwatches, tablets, foldable phones, OLED TVs, VR headsets.

## 1.3.6 Quantum Light Emitting Diodes (QLEDs)

**Quantum dots (QDs)** (Module 2) are semiconductor nanocrystals (CdSe, InP, perovskite) that emit **very pure colours** whose wavelength depends on the **size** of the dot. "QLED" is used for two kinds of displays:

:::fig Quantum dots in a QLED and in a backlight film
type: draw
size: 460 121
poly 30 33.6 150 33.6 150 42.6 30 42.6 thin fill=white
line 146 38.1 164 32.1 thin
dot 146.0 38.1
text 167 29.5 "glass" left size=6.8
poly 30 42.6 150 42.6 150 51.6 30 51.6 thin fill=cream
line 146 47.1 164 43.5 thin
dot 146.0 47.1
text 167 40.9 "ITO anode" left size=6.8
poly 30 51.6 150 51.6 150 63.6 30 63.6 thin fill=lav
line 146 57.6 164 56.4 thin
dot 146.0 57.6
text 167 53.8 "hole layer" left size=6.8
poly 30 63.6 150 63.6 150 79.6 30 79.6 thin fill=white
line 146 71.6 164 72.8 thin
dot 146.0 71.6
text 167 70.2 "quantum dots" left size=6.8
poly 30 79.6 150 79.6 150 91.6 30 91.6 thin fill=green
line 146 85.6 164 89.2 thin
dot 146.0 85.6
text 167 86.6 "ZnO electron layer" left size=6.8
poly 30 91.6 150 91.6 150 100.6 30 100.6 thin fill=grey
line 146 96.1 164 102.1 thin
dot 146.0 96.1
text 167 99.5 "Al cathode" left size=6.8
circle 38.0 71.6 5.4 thin fill=pink
circle 51.0 71.6 5.4 thin fill=pink
circle 64.0 71.6 5.4 thin fill=pink
circle 77.0 71.6 5.4 thin fill=pink
circle 90.0 71.6 5.4 thin fill=pink
circle 103.0 71.6 5.4 thin fill=pink
circle 116.0 71.6 5.4 thin fill=pink
circle 129.0 71.6 5.4 thin fill=pink
circle 142.0 71.6 5.4 thin fill=pink
arrow 54 31.6 54 15.6 red
arrow 90 31.6 90 15.6 red
arrow 126 31.6 126 15.6 red
text 90 7 "light" center size=6.6
text 90 109 "QLED" center bold size=7
poly 262 31.6 280 31.6 280 39.6 262 39.6 thin fill=blue
arrow 271 41.6 271 59.6 blue
poly 292 31.6 310 31.6 310 39.6 292 39.6 thin fill=blue
arrow 301 41.6 301 59.6 blue
poly 322 31.6 340 31.6 340 39.6 322 39.6 thin fill=blue
arrow 331 41.6 331 59.6 blue
poly 352 31.6 370 31.6 370 39.6 352 39.6 thin fill=blue
arrow 361 41.6 361 59.6 blue
poly 382 31.6 400 31.6 400 39.6 382 39.6 thin fill=blue
arrow 391 41.6 391 59.6 blue
poly 258 61.6 404 61.6 404 79.6 258 79.6 thin fill=white
circle 268.0 70.6 5.4 thin fill=pink
circle 282.5 70.6 3.0 thin fill=green
circle 297.0 70.6 5.4 thin fill=pink
circle 311.5 70.6 3.0 thin fill=green
circle 326.0 70.6 5.4 thin fill=pink
circle 340.5 70.6 3.0 thin fill=green
circle 355.0 70.6 5.4 thin fill=pink
circle 369.5 70.6 3.0 thin fill=green
circle 384.0 70.6 5.4 thin fill=pink
circle 398.5 70.6 3.0 thin fill=green
arrow 271 81.6 271 99.6 blue
arrow 301 81.6 301 99.6 navy
arrow 331 81.6 331 99.6 red
arrow 361 81.6 361 99.6 blue
arrow 391 81.6 391 99.6 red
text 410 33 "blue LEDs" left size=6.6
text 410 68 "dot film" left size=6.6
text 410 89 "white light" left size=6.6
text 330 109 "backlight film of a display" center bold size=7
text 330 15 "small dots: green, large dots: red" center size=6.6
:::

- **QD-enhanced LCD (commercial "QLED" TVs):** a **blue LED backlight** shines on a **quantum-dot film** containing red- and green-emitting dots; the dots convert part of the blue light into pure red and green, giving a very wide colour range. The image is still formed by an LCD panel.
- **Electroluminescent QLED (true QD-LED):** quantum dots form the **emissive layer** of an OLED-like stack: anode (ITO) / hole-injection and hole-transport layers / **QD emissive layer** / electron-transport layer (ZnO nanoparticles) / cathode. Injected electrons and holes recombine **inside the quantum dots**, which emit light directly.

**Advantages:** very narrow emission (about 20-30 nm wide) and therefore highly saturated colours, high brightness, colour tuned by dot size, good stability of inorganic QDs, solution processing. **Applications:** high-end TVs and monitors, future printed and flexible displays, lighting.

| Feature | LED (display) | OLED | AMOLED | QLED |
|---|---|---|---|---|
| Light emitter | Inorganic p-n junction | Organic molecules/polymers | Organic emitters with TFT per pixel | Inorganic quantum dots |
| Backlight needed | No (LED walls) / yes (as LCD backlight) | No | No | Yes for QD-LCD; no for electroluminescent QLED |
| Flexibility | Rigid | Flexible | Flexible, foldable | Mostly rigid (flexible in research) |
| Colour purity | Good | Good | Good | **Excellent** (narrow emission) |
| Black level | Depends on design | True black | True black | Very good (QD-LCD limited by LCD) |
| Typical use | Video walls, lighting | Phones, lighting panels | Smartphones, watches, TVs | Large TVs, monitors |

## 1.3.7 Practice questions (with short answers)

:::panel
1. Why does fluorination turn pentacene into an n-type semiconductor? Answer: fluorine is strongly electron-withdrawing; it lowers the LUMO, so electrons are injected and transported easily.
2. What represents 0 and 1 in a ReRAM cell? Answer: high-resistance state (no filament) = 0; low-resistance state (filament) = 1.
3. Why is TiO_{2} calcined at 400-500 °C in the sol-gel process? Answer: to remove organic residues and crystallise the amorphous gel into anatase.
4. Which liquid crystal phase is used in LCDs and which in thermometers? Answer: nematic (twisted nematic) in LCDs; cholesteric in thermometers.
5. How is white light produced by an LED? Answer: a blue InGaN LED coated with a yellow phosphor; blue + yellow look white.
6. Why do AMOLED displays use less power and allow higher resolution than PMOLED? Answer: each pixel has its own TFT and capacitor and stays lit with a steady small current instead of being pulsed brightly during scanning.
7. Why are QLED colours purer than OLED colours? Answer: quantum dots emit in a very narrow band (about 20-30 nm) set by their size.
:::

# Quick Revision

:::panel
- Memory: two distinguishable states (charge, resistance, magnetisation); volatile vs non-volatile.
- Organic semiconductors: π-conjugated; HOMO/LUMO; hopping transport; low-temperature, flexible processing. Small molecules (pentacene, C_{60}) and polymers (P3HT).
- Pentacene C_{22}H_{14}: five linearly fused rings; p-type; hole mobility about 1 cm^{2}/(V s); air-sensitive. Perfluoropentacene C_{22}F_{14}: F lowers LUMO; n-type; used with pentacene for complementary circuits.
- Organic vs inorganic memory: low-cost, flexible, low mobility and stability vs fast, dense, stable, expensive.
- Pentacene OFET memory: gate / dielectric / charge-storage layer / pentacene / Au source-drain; trapped charge shifts threshold voltage; read current high (1) or low (0); non-volatile.
- ReRAM: MIM (Pt/TiO_{2}/Pt); SET forms oxygen-vacancy filament (LRS = 1), RESET breaks it (HRS = 0); fast, low power, scalable, memristor.
- Sol-gel TiO_{2}: TTIP in alcohol → hydrolysis → condensation (sol) → gel → dry (xerogel) → calcine 400-500 °C (anatase).
- Liquid crystals: mesophase; thermotropic (nematic, smectic, cholesteric) and lyotropic; birefringence, dielectric anisotropy, temperature sensitivity; LCDs, thermometers.
- LED: forward-biased p-n junction, λ = 1240/E_{g} nm; white = blue LED + yellow phosphor. OLED: ITO / HIL / HTL / EML / ETL / cathode; excitons emit light; self-emissive, flexible.
- AMOLED: TFT + capacitor per pixel, steady current; PMOLED scans rows. QLED: quantum dots, narrow pure colours (QD film on blue backlight, or QD emissive layer).
:::

# 1.4 Important Exam Questions

:::panel
1. What are organic semiconductors? Explain the types of organic semiconductors used in memory devices.
2. Explain pentacene as a p-type and perfluoropentacene as an n-type organic semiconductor.
3. Differentiate between organic and inorganic memory devices.
4. Explain the construction, working and advantages of a pentacene semiconductor (OFET memory) chip.
5. What is ReRAM? Explain its switching mechanism.
6. Describe the synthesis of TiO_{2} nanomaterial by the sol-gel method. Give its properties and applications in ReRAM.
7. What are liquid crystals? Classify them and give their properties and applications.
8. Explain the construction, working principle and applications of LEDs.
9. Explain the construction and working of an OLED with a neat diagram.
10. Explain AMOLED displays. How do they differ from PMOLED?
11. Write a note on QLED displays.
:::
