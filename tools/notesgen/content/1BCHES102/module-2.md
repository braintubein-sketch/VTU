---
code: 1BCHES102
subject: Applied Chemistry for Smart Systems
scheme: VTU 2025 Scheme
module: 2
title: Quantum Materials and Polymers
syllabus: Quantum dots: introduction, size-dependent properties - quantum confinement effect, surface-to-volume ratio and band gap; synthesis of CdSe quantum dots by wet chemical method and applications; construction, working principle and applications of quantum dot sensitized solar cells (QDSSCs). Polymers: introduction, number average and weight average molecular weight and numerical problems; structure-property relationship (crystallinity, strength, elasticity, chemical resistivity); synthesis and properties of nylon-6,6 and its advantages in 3D printing; synthesis and properties of CPVC and PMMA and their uses in device applications. Conducting polymers: introduction, synthesis of polyaniline, conduction mechanism and engineering applications. (Text: Suba Ramesh et al.; Gadag and Shetty; Jain and Jain)
---

# 2.1 Quantum Dots

## 2.1.1 Introduction

**Quantum dots (QDs)** are **semiconductor nanocrystals**, typically **2 to 10 nm** in diameter (a few hundred to a few thousand atoms), such as CdSe, CdS, PbS, InP and perovskite (CsPbBr_{3}) nanocrystals. They are so small that their electrons are **confined in all three dimensions**, and their optical and electronic properties depend on their **size** rather than only on the material. Because their colour can be tuned simply by changing their size, they are often called **"artificial atoms"**.

## 2.1.2 Size-dependent properties

**(a) Quantum confinement effect.** In a bulk semiconductor, the energy levels form continuous **bands**. When the crystal becomes smaller than about the **exciton Bohr radius** (the natural size of an electron-hole pair, about 5.6 nm for CdSe), the electrons and holes are squeezed into a tiny space. Like a particle in a box (Physics Module 1), their energy levels become **discrete** and **move apart** as the size decreases.

**(b) Band gap.** As a result, the **band gap increases as the size decreases**. The effective band gap of a dot of radius R is approximately (Brus equation):

**E_{g}(dot) ≈ E_{g}(bulk) + (h^{2}/8R^{2})(1/m_{e}* + 1/m_{h}*) − 1.8e^{2}/(4πε_{0}εR)**

The second term (confinement) varies as 1/R^{2} and dominates for small dots. So smaller dots absorb and emit **shorter wavelengths**: CdSe dots of about 2 nm emit **blue**, about 3 nm green, about 4-5 nm yellow-orange and about 6 nm **red** light, although bulk CdSe (E_{g} = 1.74 eV) emits in the near infrared.

:::fig Size of CdSe quantum dots and their emission colour
type: cards
cols: 4
About 2 nm | largest band gap; blue emission | blue
About 3 nm | green emission | green
About 4-5 nm | yellow to orange emission | cream
About 6 nm | smallest band gap; red emission | pink
:::

**(c) Surface-to-volume ratio.** For a spherical particle of radius r, **surface area / volume = 4πr^{2}/((4/3)πr^{3}) = 3/r**. As the particle gets smaller, a much larger fraction of its atoms lie on the **surface**: in a 2 nm dot roughly half the atoms are surface atoms. Consequences:

- Much higher **chemical reactivity** and catalytic activity.
- **Surface defects (dangling bonds)** trap electrons and holes and reduce light emission, so dots are coated with a shell of a wider-gap material (**core-shell CdSe/ZnS**) and with organic **ligands** (oleic acid, TOPO), which also keep them dispersed.
- Lower melting point than the bulk solid.

:::note Example 1 (surface-to-volume ratio)
Compare the surface-to-volume ratio of spherical particles of diameter 2 nm and 20 nm.
S/V = 3/r = 6/d.  d = 2 nm: S/V = **3 nm^{−1}**;  d = 20 nm: S/V = **0.3 nm^{−1}**.
The smaller particle has **10 times** more surface per unit volume.
:::

| Property | Bulk semiconductor | Quantum dot |
|---|---|---|
| Size | Much larger than the exciton Bohr radius | 2-10 nm, comparable to or smaller than the exciton Bohr radius |
| Energy levels | Continuous bands | Discrete, atom-like levels |
| Band gap | Fixed for the material | Increases as size decreases (tunable) |
| Emission colour | Fixed by the material | Tuned by size (same material, many colours) |
| Fraction of surface atoms | Negligible | Very large; surface chemistry dominates |
| Melting point | Bulk value | Lower |

## 2.1.3 Synthesis of CdSe quantum dots by the wet chemical (hot-injection) method

The most common wet chemical route is the **hot-injection method**, which separates the **nucleation** and **growth** of the crystals to give dots of uniform size:

1. **Cadmium precursor:** cadmium oxide (CdO) is heated with **oleic acid** in a high-boiling solvent, **1-octadecene**, under nitrogen at about 250-300 °C. CdO dissolves forming a clear solution of cadmium oleate:
   CdO + 2 RCOOH → Cd(RCOO)_{2} + H_{2}O   (RCOOH = oleic acid)
2. **Selenium precursor:** selenium powder is dissolved in **trioctylphosphine (TOP)** to give TOP-Se (TOP=Se).
3. **Injection and nucleation:** the TOP-Se solution is **rapidly injected** into the hot cadmium solution. The sudden supersaturation causes a **burst of nucleation**: many tiny CdSe nuclei form at once.
   Cd(RCOO)_{2} + TOP=Se → CdSe + by-products
4. **Growth:** the temperature is lowered slightly (about 220-250 °C) and the nuclei **grow**. Samples taken at intervals change colour from **yellow-green to orange to red** as the dots grow larger; growth time controls the size.
5. **Quenching:** the reaction is stopped by cooling quickly to room temperature.
6. **Purification:** the dots are precipitated by adding methanol or acetone, separated by **centrifugation**, and re-dispersed in a non-polar solvent such as toluene or hexane. The oleate/TOP molecules remain bound to the surface as **capping ligands**.

:::fig Hot-injection synthesis of CdSe quantum dots
type: steps
cols: 3
Cd precursor | CdO + oleic acid in octadecene, 250-300 °C, N2 | blue
Se precursor | Se dissolved in trioctylphosphine | cream
Fast injection | burst of nucleation of CdSe | green
Growth | 220-250 °C; colour shifts green to red | pink
Quench | cool rapidly to stop growth | lav
Purify | precipitate, centrifuge, redisperse | grey
:::

**Applications of quantum dots:** QLED and QD-enhanced displays (pure colours), **quantum dot solar cells**, LEDs and lasers, photodetectors and infrared cameras, **biological imaging and labelling** (bright, stable fluorescent tags), sensors, and anti-counterfeiting inks.

## 2.1.4 Quantum dot sensitised solar cells (QDSSCs)

**Construction:**

- **Photoanode:** a transparent conducting glass (**FTO**, fluorine-doped tin oxide) coated with a **mesoporous TiO_{2}** film (TiO_{2} nanoparticles with a very large surface area). The TiO_{2} is **sensitised** by growing or attaching **quantum dots (CdS, CdSe, PbS)** on its surface.
- **Electrolyte:** a **polysulfide redox couple** (S^{2−}/S_{n}^{2−}) in water/methanol fills the pores.
- **Counter electrode:** a catalytic electrode such as **Cu_{2}S** (or Pt, carbon) on glass.

**Working principle:**

1. **Light absorption:** sunlight is absorbed by the quantum dots; electrons are excited from the valence band to the conduction band of the QDs (QD + hν → QD(e^{−} + h^{+})).
2. **Electron injection:** the excited electrons are injected into the **conduction band of TiO_{2}**, which lies at a lower energy.
3. **Transport:** the electrons move through the TiO_{2} network to the FTO and flow through the **external circuit** (doing work in the load) to the counter electrode.
4. **Reduction at the counter electrode:** the electrons reduce the oxidised polysulfide: S_{n}^{2−} + 2e^{−} → S_{n−1}^{2−} + S^{2−}.
5. **Regeneration of the QD:** the holes left in the QDs are filled by oxidising sulfide ions: S^{2−} + 2h^{+} → S, which joins polysulfide. The QDs are regenerated and the cycle repeats.

:::fig Working of a quantum dot sensitised solar cell
type: flow
Sunlight on QD | electron-hole pair formed | cream
Electron into TiO2 | travels to FTO and external load | blue
Counter electrode | reduces polysulfide | green
QD regenerated | sulfide fills the hole; cycle repeats | pink
:::

**Advantages:** band gap (and hence absorbed light) **tunable by dot size**; very high light absorption; possibility of **multiple exciton generation** (one high-energy photon creating more than one electron-hole pair), which raises the theoretical efficiency limit; low-cost solution processing. Laboratory efficiencies above 15% have been reported. **Limitations:** stability of the electrolyte and QDs, toxicity of cadmium and lead. **Applications:** low-cost and flexible photovoltaics, building-integrated PV, power for portable electronics and sensors.

# 2.2 Polymers

## 2.2.1 Introduction

A **polymer** is a giant molecule (**macromolecule**) formed by the repeated linking of many small molecules called **monomers**. The number of repeating units in a chain is the **degree of polymerisation (n)**, and the molecular weight of the chain is n × (mass of the repeat unit). For example, ethylene CH_{2}=CH_{2} polymerises to polyethylene −(CH_{2}−CH_{2})_{n}−.

Polymerisation is of two main kinds: **addition (chain-growth)** polymerisation, where monomers with double bonds add on without losing any atoms (polyethylene, PVC, PMMA), and **condensation (step-growth)** polymerisation, where monomers with two functional groups join with the loss of a small molecule such as water (nylon-6,6, polyesters).

## 2.2.2 Number-average and weight-average molecular weight

A polymer sample contains chains of **different lengths**, so its molecular weight is an **average**.

**Number-average molecular weight** (each molecule counts equally; measured by osmometry and end-group analysis):

**M_{n} = Σ n_{i}M_{i} / Σ n_{i}**

**Weight-average molecular weight** (heavier molecules count more; measured by light scattering):

**M_{w} = Σ n_{i}M_{i}^{2} / Σ n_{i}M_{i} = Σ w_{i}M_{i} / Σ w_{i}**

where n_{i} is the number of molecules (or moles) of molecular weight M_{i} and w_{i} = n_{i}M_{i} their weight. Always **M_{w} ≥ M_{n}**. The ratio **PDI = M_{w}/M_{n}** (polydispersity index) measures the spread of chain lengths: PDI = 1 for a perfectly uniform polymer, about 1.5-2 or more for typical commercial polymers.

:::note Example 2
A polymer sample contains 100 molecules of molecular weight 10^{3}, 200 molecules of 10^{4} and 200 molecules of 10^{5}. Find M_{n}, M_{w} and PDI.
Σn_{i} = 500;  Σn_{i}M_{i} = 100(10^{3}) + 200(10^{4}) + 200(10^{5}) = 10^{5} + 2 × 10^{6} + 2 × 10^{7} = 2.21 × 10^{7}
M_{n} = 2.21 × 10^{7}/500 = **44,200**
Σn_{i}M_{i}^{2} = 100(10^{6}) + 200(10^{8}) + 200(10^{10}) = 10^{8} + 2 × 10^{10} + 2 × 10^{12} = 2.0201 × 10^{12}
M_{w} = 2.0201 × 10^{12}/2.21 × 10^{7} = **91,400**;  PDI = 91,400/44,200 = **2.07**
:::

:::note Example 3 (mole fractions)
In a sample, 20% of the molecules have molecular weight 15,000, 35% have 25,000 and 45% have 20,000. Find M_{n} and M_{w}.
M_{n} = Σx_{i}M_{i} = 0.20(15,000) + 0.35(25,000) + 0.45(20,000) = 3,000 + 8,750 + 9,000 = **20,750**
Σx_{i}M_{i}^{2} = 0.20(2.25 × 10^{8}) + 0.35(6.25 × 10^{8}) + 0.45(4 × 10^{8}) = 4.4375 × 10^{8}
M_{w} = 4.4375 × 10^{8}/20,750 = **21,386**;  PDI = 1.03 (nearly uniform)
:::

:::note Example 4 (weight fractions)
A polymer contains 30% by weight of chains of molecular weight 20,000 and 70% by weight of chains of 40,000. Find M_{w} and M_{n}.
M_{w} = Σw_{i}M_{i} = 0.3(20,000) + 0.7(40,000) = **34,000**
M_{n} = 1/Σ(w_{i}/M_{i}) = 1/(0.3/20,000 + 0.7/40,000) = 1/(3.25 × 10^{−5}) = **30,769**
:::

:::note Example 5 (degree of polymerisation)
Find the degree of polymerisation of a polyethylene sample of number-average molecular weight 28,000, and of PVC of M_{n} = 62,500.
Repeat unit of polyethylene −CH_{2}−CH_{2}− = 28 g/mol ⇒ n = 28,000/28 = **1000**
Repeat unit of PVC −CH_{2}−CHCl− = 62.5 g/mol ⇒ n = 62,500/62.5 = **1000**
:::

:::note Example 6
A polymer sample contains equal numbers of molecules of molecular weights 10,000 and 30,000. Find M_{n}, M_{w} and PDI.
M_{n} = (10,000 + 30,000)/2 = **20,000**
M_{w} = (10,000^{2} + 30,000^{2})/(10,000 + 30,000) = (1 × 10^{8} + 9 × 10^{8})/40,000 = **25,000**;  PDI = **1.25**
:::

:::note Example 7 (from masses)
A polymer blend contains 10 g of chains of molecular weight 10,000 and 5 g of chains of molecular weight 100,000. Find M_{n}, M_{w} and PDI.
M_{w} = Σw_{i}M_{i}/Σw_{i} = (10 × 10,000 + 5 × 100,000)/15 = 6 × 10^{5}/15 = **40,000**
M_{n} = total mass/total moles = 15/(10/10,000 + 5/100,000) = 15/(1.05 × 10^{−3}) = **14,286**;  PDI = **2.8**
A small mass of very long chains raises M_{w} much more than M_{n}.
:::

| Feature | Addition (chain-growth) polymerisation | Condensation (step-growth) polymerisation |
|---|---|---|
| Monomers | Contain a double bond (C=C) | Contain two (or more) reactive functional groups |
| By-product | None: polymer has the same composition as the monomer | Small molecule (H_{2}O, HCl, CH_{3}OH) eliminated |
| Mechanism | Free-radical, cationic or anionic chain reaction | Stepwise reaction between functional groups |
| Molecular weight build-up | High polymer forms quickly | Molecular weight increases slowly; high only at high conversion |
| Examples | Polyethylene, PVC, PMMA, polystyrene | Nylon-6,6, polyesters (PET), Bakelite |

## 2.2.3 Structure-property relationship of polymers

| Property | Structural factors that increase it | Examples |
|---|---|---|
| **Crystallinity** | Linear, regular chains (no bulky side groups or branches), stereoregular (isotactic) structure, strong intermolecular forces (H-bonds), slow cooling | HDPE (linear) is more crystalline than LDPE (branched); nylon is crystalline due to H-bonding; atactic polystyrene and PMMA are amorphous and transparent |
| **Strength** | High molecular weight (more chain entanglement), strong intermolecular forces (H-bonds, dipoles), high crystallinity, cross-linking, rigid aromatic rings in the chain | Nylon-6,6 and Kevlar are very strong; cross-linked Bakelite is hard and rigid |
| **Elasticity** | Long, flexible, coiled chains; weak interchain forces; amorphous structure; use above the glass transition temperature; **light** cross-linking to prevent chains slipping | Natural rubber after vulcanisation (sulphur cross-links), elastomers, spandex |
| **Chemical resistance** | High crystallinity (solvents cannot penetrate), non-polar or inert chains, strong C-F bonds, cross-linking, absence of reactive groups; polar polymers resist non-polar solvents and vice versa ("like dissolves like") | PTFE (Teflon) resists almost all chemicals; polyethylene resists acids; polyesters are attacked by alkalis |

**Glass transition temperature (T_{g}):** below T_{g} an amorphous polymer is hard and glassy; above T_{g} it is soft and rubbery. Rigid chains, bulky side groups and strong forces raise T_{g}; plasticisers lower it.

## 2.2.4 Nylon-6,6: synthesis, properties and 3D printing

**Synthesis:** nylon-6,6 is made by **condensation polymerisation** of **hexamethylenediamine** (6 carbon atoms) with **adipic acid** (6 carbon atoms). The two are first combined into a 1:1 salt (nylon salt), which is heated to about 270-280 °C under pressure; water is eliminated as amide bonds form:

**n H_{2}N−(CH_{2})_{6}−NH_{2} + n HOOC−(CH_{2})_{4}−COOH → [−NH−(CH_{2})_{6}−NH−CO−(CH_{2})_{4}−CO−]_{n} + 2n H_{2}O**

**Properties:** high tensile strength and toughness; excellent **abrasion resistance**; high melting point (about 265 °C); semi-crystalline due to **hydrogen bonding** between amide groups of neighbouring chains; good resistance to oils and many solvents; low friction; absorbs some moisture (which can change dimensions).

**Advantages in 3D printing:** nylon (polyamide) powders and filaments are used in **selective laser sintering (SLS)** and **fused deposition modelling (FDM)** to print **strong, tough, durable functional parts** — gears, hinges, snap-fits, brackets, drone and robot parts, enclosures and jigs — because of its strength, impact resistance, flexibility without cracking, wear and heat resistance, and good layer adhesion. Its main drawback in printing is moisture absorption, so filaments are kept dry.

## 2.2.5 Chlorinated polyvinyl chloride (CPVC)

**Synthesis:** CPVC is made by the **post-chlorination of PVC**. PVC resin, suspended in water, is treated with chlorine gas under **UV light** (free-radical chlorination); some hydrogen atoms in the chain are replaced by chlorine, raising the chlorine content from about 57% (PVC) to about **63-69%**:

**−(CH_{2}−CHCl)_{n}− + n Cl_{2} → −(CHCl−CHCl)_{n}− + n HCl**   (idealised)

**Properties:** higher glass transition temperature than PVC (about 110 °C vs about 80 °C), so it can be used with **hot water** up to about 90 °C; **flame retardant** and self-extinguishing; excellent resistance to acids, alkalis and salts; rigid, strong and a good electrical insulator; resistant to bacterial growth.

**Uses in device applications:** hot- and cold-water piping, cooling-water lines (including data-centre cooling), electrical **conduits** and cable trays, fire-safe enclosures and panels, sprinkler systems, and chemical-handling equipment in electronics manufacturing.

## 2.2.6 Polymethyl methacrylate (PMMA)

**Synthesis:** PMMA (acrylic, Plexiglas) is made by **free-radical addition polymerisation** of **methyl methacrylate** using an initiator such as benzoyl peroxide or AIBN at about 60-80 °C:

**n CH_{2}=C(CH_{3})COOCH_{3} → [−CH_{2}−C(CH_{3})(COOCH_{3})−]_{n}**

**Properties:** highly **transparent** (about 92% light transmission, better than glass), amorphous, lightweight (half the density of glass), shatter-resistant, good weather and UV resistance, T_{g} about 105 °C, good electrical insulator; scratches more easily than glass.

**Uses in device applications:** display covers and protective screens, **light-guide plates** in LCD backlights, lenses for LEDs and cameras, **plastic optical fibres**, touch-panel covers, instrument dials, and as a **resist** in electron-beam and photo-lithography for making microchips.

## 2.2.7 Polymers in smart devices (summary)

| Polymer | Key property | Use in devices |
|---|---|---|
| Polyimide (Kapton) | Heat-resistant (above 300 °C), flexible, insulating | Flexible printed circuits, substrates for foldable displays |
| PET | Transparent, flexible, cheap | Substrates for flexible electronics and touch films |
| PDMS (silicone) | Stretchable, transparent, biocompatible | Wearable sensors, microfluidic chips, soft robotics |
| Epoxy resins | Strong adhesion, insulating, cross-linked | Encapsulation of chips, PCB laminates (FR-4) |
| PTFE | Chemically inert, low dielectric loss | High-frequency cable insulation, RF circuit boards |
| PMMA | Transparent | Light guides, lenses, lithography resist |
| Nylon-6,6 | Strong, tough, wear-resistant | Connectors, cable ties, 3D-printed parts |
| PEDOT:PSS, polyaniline | Electrically conducting | Transparent electrodes, anti-static coatings, sensors |

# 2.3 Conducting Polymers

## 2.3.1 Introduction

Most polymers are insulators, but polymers with a **conjugated backbone** (alternating single and double bonds) can be made **electrically conducting** by **doping**: partial oxidation (p-doping) or reduction (n-doping) of the chain. Shirakawa, MacDiarmid and Heeger showed that doped polyacetylene conducts almost like a metal (**Nobel Prize in Chemistry, 2000**). Important conducting polymers: **polyacetylene, polyaniline (PANI), polypyrrole, polythiophene and PEDOT:PSS**.

## 2.3.2 Synthesis of polyaniline

Polyaniline is prepared by **chemical oxidative polymerisation** of aniline:

1. Aniline is dissolved in **1 M hydrochloric acid** (which also acts as the dopant) and cooled to **0-5 °C** in an ice bath.
2. An oxidant, **ammonium persulfate (NH_{4})_{2}S_{2}O_{8}**, dissolved in 1 M HCl, is added slowly with stirring.
3. The solution turns blue and then **dark green** as polyaniline precipitates. Stirring continues for a few hours to complete polymerisation.
4. The green precipitate (**emeraldine salt**, the conducting form) is filtered, washed with dilute HCl and acetone, and dried.

Polyaniline can also be made **electrochemically** by oxidising aniline at an electrode in acid solution, giving a thin film directly on the electrode.

**Forms of polyaniline:** polyaniline exists in three oxidation states, which have different colours and conductivities:

| Form | Oxidation state | Colour | Conductivity |
|---|---|---|---|
| Leucoemeraldine | Fully reduced (all amine −NH−) | Colourless/pale yellow | Insulating |
| Emeraldine base / emeraldine salt | Half oxidised (equal amine and imine); salt when protonated | Blue (base) / **green (salt)** | Base insulating; **salt conducting** |
| Pernigraniline | Fully oxidised (all imine =N−) | Violet | Insulating |

## 2.3.3 Conduction mechanism

- The **emeraldine base** form of polyaniline (half oxidised, containing amine −NH− and imine =N− nitrogens) is an **insulator**.
- When treated with a **protonic acid** (HCl), the imine nitrogens are **protonated** (**protonic acid doping**). The positive charges rearrange to form **radical cations** called **polarons** delocalised over several rings of the chain; Cl^{−} ions act as counter-ions.
- **Polarons (and bipolarons)** are the **charge carriers**. They move along the conjugated chain and **hop** between neighbouring chains, giving conductivity up to about 1-100 S/cm.
- The process is **reversible**: treating with a base (NH_{3}) removes the protons and the polymer becomes insulating again. This acid-base switching is used in sensors.

:::fig Conduction in polyaniline
type: flow
Emeraldine base | insulating; imine and amine nitrogens | blue
Protonic acid doping (HCl) | imine nitrogens protonated | cream
Polarons formed | radical cations delocalised on the chain | green
Conduction | polarons move along and hop between chains | pink
:::

## 2.3.4 Engineering applications of conducting polymers

- **Anti-static coatings** and packaging for electronic components; **EMI shielding** of electronic housings.
- **Corrosion protection** coatings for metals (polyaniline passivates steel).
- **Sensors:** gas sensors (NH_{3}, HCl), pH and humidity sensors, biosensors (conductivity changes with the environment).
- **Energy storage:** electrodes for rechargeable batteries and **supercapacitors**.
- **Electrochromic devices** (smart windows, displays) since the colour changes with oxidation state.
- **Organic electronics:** hole-injection layers in OLEDs (PEDOT:PSS), transparent electrodes, flexible circuits, artificial muscles (actuators).

## 2.3.5 Practice problems (with answers)

:::panel
1. A polymer sample has 30% molecules of MW 20,000, 40% of 30,000 and 30% of 60,000 (by number). Find M_{n} and M_{w}. Answer: M_{n} = 36,000; M_{w} = 1.56 × 10^{9}/36,000 = 43,333.
2. A quantum dot emits at 520 nm. What is its effective band gap? Answer: 1240/520 = 2.38 eV.
3. Why do smaller quantum dots emit bluer light? Answer: stronger confinement raises the band gap (term ∝ 1/R^{2}), so the emitted photons have higher energy.
4. Find the surface-to-volume ratio of a 4 nm (diameter) quantum dot. Answer: 6/d = 1.5 nm^{−1}.
5. Why is nylon-6,6 stronger and higher melting than polyethylene? Answer: hydrogen bonds between amide groups of neighbouring chains and high crystallinity.
6. Why is CPVC preferred over PVC for hot-water lines? Answer: its higher chlorine content raises T_{g} (about 110 °C vs 80 °C), giving heat resistance and flame retardancy.
7. Why does polyaniline lose its conductivity when treated with ammonia? Answer: ammonia removes the protons (de-doping), converting the emeraldine salt back to the insulating emeraldine base.
:::

# Quick Revision

:::panel
- Quantum dots: 2-10 nm semiconductor nanocrystals; quantum confinement when size is below the exciton Bohr radius; discrete levels; band gap increases as size decreases (smaller = bluer).
- Surface-to-volume ratio = 3/r: large in QDs; high reactivity; surface defects passivated by shells (CdSe/ZnS) and ligands.
- CdSe hot-injection: CdO + oleic acid in octadecene (250-300 °C) + fast injection of TOP-Se → nucleation → growth (colour green to red) → quench → purify.
- QDSSC: FTO / mesoporous TiO_{2} + QDs / polysulfide electrolyte / Cu_{2}S counter electrode; QD absorbs light, electron to TiO_{2}, external circuit, polysulfide regenerates the QD.
- M_{n} = Σn_{i}M_{i}/Σn_{i}; M_{w} = Σn_{i}M_{i}^{2}/Σn_{i}M_{i}; PDI = M_{w}/M_{n} ≥ 1.
- Crystallinity (linear, regular, H-bonds), strength (high MW, forces, cross-links), elasticity (flexible chains, light cross-links), chemical resistance (crystallinity, inert groups).
- Nylon-6,6: hexamethylenediamine + adipic acid, condensation; strong, tough, H-bonded; 3D printing of functional parts (SLS, FDM).
- CPVC: chlorination of PVC under UV; heat- and flame-resistant; hot-water pipes, conduits. PMMA: free-radical polymerisation of MMA; transparent; light guides, lenses, optical fibres, resists.
- Conducting polymers: conjugated + doping. Polyaniline: aniline + (NH_{4})_{2}S_{2}O_{8} in 1 M HCl at 0-5 °C → green emeraldine salt; protonic acid doping → polarons; sensors, anti-static, corrosion protection, batteries, supercapacitors.
:::

# 2.4 Important Exam Questions

:::panel
1. What are quantum dots? Explain their size-dependent properties: quantum confinement, surface-to-volume ratio and band gap.
2. Describe the synthesis of CdSe quantum dots by the wet chemical (hot-injection) method. Give applications of quantum dots.
3. Explain the construction, working and applications of a quantum dot sensitised solar cell.
4. Define number-average and weight-average molecular weight. A sample has 100 molecules of MW 10^{3}, 200 of 10^{4} and 200 of 10^{5}: calculate M_{n}, M_{w} and PDI.
5. Explain the structure-property relationship of polymers with respect to crystallinity, strength, elasticity and chemical resistance.
6. Give the synthesis and properties of nylon-6,6 and explain its advantages in 3D printing.
7. Give the synthesis, properties and device applications of CPVC and PMMA.
8. What are conducting polymers? Explain the synthesis and conduction mechanism of polyaniline.
9. Give the engineering applications of conducting polymers.
:::
