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

:::fig Resistive switching in a TiO2 ReRAM cell
type: flow
High-resistance state | logic 0; no filament | blue
SET voltage | oxygen vacancies drift and line up | cream
Low-resistance state | logic 1; conducting filament | green
RESET voltage | filament ruptures; back to 0 | pink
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

- **Construction:** substrate → **TFT backplane** (low-temperature polysilicon or oxide TFTs) → OLED layers (anode, organic layers, cathode) on top of each pixel circuit → **thin-film encapsulation** → touch layer, polariser and cover glass.
- **Working:** row and column lines select a pixel; the switching TFT charges the storage capacitor to a voltage that sets the brightness; the **driving TFT** then supplies a **steady current** to the OLED for the whole frame, even while other rows are being addressed.
- In contrast, **passive-matrix OLEDs (PMOLED)** light each row only briefly during scanning, so they need high instantaneous currents and are limited to small, simple displays.

**Advantages of AMOLED:** high resolution and large size, fast refresh rates (90-120 Hz and more), lower power, deep blacks, thin and flexible. **Applications:** most premium smartphones, smartwatches, tablets, foldable phones, OLED TVs, VR headsets.

## 1.3.6 Quantum Light Emitting Diodes (QLEDs)

**Quantum dots (QDs)** (Module 2) are semiconductor nanocrystals (CdSe, InP, perovskite) that emit **very pure colours** whose wavelength depends on the **size** of the dot. "QLED" is used for two kinds of displays:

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
