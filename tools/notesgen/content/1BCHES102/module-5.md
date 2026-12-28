---
code: 1BCHES102
subject: Applied Chemistry for Smart Systems
scheme: VTU 2025 Scheme
module: 5
title: Green Materials and E-Waste Management
syllabus: Green chemistry: introduction, properties and applications of green solvents for server heat management; synthesis and properties of glycerol trioleate ester and its uses in IT infrastructure; green synthesis of ZnO nanoparticles and uses in magnetic RFID and Internet of Nano Things (IoNT) systems. Biomaterials: introduction, synthesis and properties of polylactic acid (PLA) and polyethylene glycol (PEG) and uses in touch screen applications; synthesis and properties of alginate hydrogel and its uses in brain-computer interfaces (BCIs). E-waste: introduction, sources, composition, effects on environment and human health, artificial intelligence in e-waste management, extraction of gold from e-waste by bioleaching. (Text: Suba Ramesh et al.; Gadag and Shetty; Jain and Jain)
---

# 5.1 Green Chemistry

## 5.1.1 Introduction

**Green chemistry** is the design of chemical products and processes that **reduce or eliminate the use and generation of hazardous substances**. Instead of cleaning up pollution after it is made, green chemistry prevents it at the source. Its framework is the **12 principles of green chemistry** (Anastas and Warner, 1998):

| No. | Principle | Meaning in brief |
|---|---|---|
| 1 | Prevention | Better to prevent waste than to treat it afterwards |
| 2 | Atom economy | Incorporate as many reactant atoms as possible into the product |
| 3 | Less hazardous syntheses | Use and produce substances of low toxicity |
| 4 | Designing safer chemicals | Products should do their job with minimum toxicity |
| 5 | Safer solvents and auxiliaries | Avoid or use harmless solvents (water, supercritical CO_{2}, bio-based solvents) |
| 6 | Energy efficiency | Run reactions at room temperature and pressure where possible |
| 7 | Renewable feedstocks | Use raw materials from biomass rather than petroleum |
| 8 | Reduce derivatives | Avoid unnecessary protecting groups and extra steps |
| 9 | Catalysis | Prefer selective catalysts to stoichiometric reagents |
| 10 | Design for degradation | Products should break down into harmless substances after use |
| 11 | Real-time analysis | Monitor processes to prevent pollution as it forms |
| 12 | Inherently safer chemistry | Choose substances that minimise accidents (fires, explosions, releases) |

**Atom economy** = (molecular mass of desired product / total molecular mass of all reactants) × 100%. Addition reactions have 100% atom economy; reactions that release by-products have less.

:::note Example 1 (atom economy)
Calculate the atom economy for making glycerol trioleate (M = 885.4) from glycerol (M = 92.1) and three molecules of oleic acid (M = 282.5 each).
Total mass of reactants = 92.1 + 3 × 282.5 = 939.6
Atom economy = 885.4/939.6 × 100 = **94.2%** (the only by-product is water)
:::

**Green chemistry in the electronics industry:**

- **RoHS (Restriction of Hazardous Substances)** rules limit lead, mercury, cadmium, hexavalent chromium, polybrominated biphenyls (PBB), polybrominated diphenyl ethers (PBDE) and certain phthalate plasticisers in electrical and electronic equipment.
- **Lead-free solders:** tin-silver-copper (SAC) alloys replaced toxic tin-lead solder.
- **Halogen-free flame retardants** (phosphorus- and nitrogen-based) replace brominated compounds in PCBs and casings, so burning does not form dioxins.
- **Water-based and bio-based cleaning solvents** replace ozone-depleting chlorofluorocarbons and chlorinated solvents for cleaning circuit boards.
- **Design for recycling and repair:** modular devices, fewer mixed materials, labelled plastics.

| Feature | Conventional synthesis | Green synthesis |
|---|---|---|
| Reagents and solvents | Often toxic (hydrazine, NaBH_{4}, organic solvents) | Water, plant extracts, enzymes, bio-based solvents |
| Energy | High temperature and pressure | Mild conditions, room temperature where possible |
| Waste | Hazardous by-products | Little and harmless waste (high atom economy) |
| Feedstock | Petroleum-based | Renewable (biomass) |
| Product safety | May carry toxic residues | Biocompatible products |

## 5.1.2 Green solvents for server heat management

Data centres consume huge amounts of electricity, and a large part goes into **cooling** the servers. **Liquid immersion cooling**, in which servers are submerged in an electrically insulating liquid, removes heat far more efficiently than air. Increasingly, **green (bio-based) dielectric fluids** are used.

**Desirable properties of a green coolant / solvent:**

- **Dielectric:** high electrical resistivity and breakdown strength, so it can touch live electronics.
- **High heat capacity and thermal conductivity**, low viscosity for good flow and heat transfer.
- **High flash and fire points**, low volatility (little evaporation, fire safety).
- **Non-toxic and biodegradable**; made from **renewable** sources; low global-warming potential.
- **Chemically and thermally stable**, compatible with plastics, metals and seals in servers.

**Examples:** water (in closed cooling loops and cold plates), **natural and synthetic esters** (vegetable-oil based, e.g. glycerol trioleate), bio-based hydrocarbons, **supercritical CO_{2}**, ionic liquids and deep eutectic solvents. Green solvents are also used in electronics manufacturing for cleaning (ethyl lactate, 2-methyltetrahydrofuran) in place of chlorinated solvents.

**Applications in server heat management:** single-phase **immersion cooling** tanks for high-density servers and GPUs, direct-to-chip liquid cooling, cooling of transformers and power electronics in data centres; they reduce cooling energy (improving PUE, the power usage effectiveness), allow **waste-heat reuse** and reduce water use.

## 5.1.3 Glycerol trioleate: synthesis, properties and uses

**Glycerol trioleate (triolein, C_{57}H_{104}O_{6})** is a **triglyceride**: an ester of one molecule of glycerol with three molecules of **oleic acid** (an unsaturated C_{18} fatty acid, CH_{3}(CH_{2})_{7}CH=CH(CH_{2})_{7}COOH). It is the main component of olive oil and many vegetable oils.

**Synthesis (esterification):** glycerol is heated with oleic acid (slightly more than 3 moles) in the presence of an **acid catalyst** (p-toluenesulphonic acid or H_{2}SO_{4}) or an **enzyme catalyst (lipase)**, at about 180-220 °C (lower for enzymes), while the water formed is removed continuously (vacuum or Dean-Stark trap) to drive the reaction forward:

**C_{3}H_{5}(OH)_{3} + 3 C_{17}H_{33}COOH → C_{3}H_{5}(OOC·C_{17}H_{33})_{3} + 3 H_{2}O**

The product is washed, neutralised and purified. Using a lipase enzyme is greener (mild conditions, no acid waste, high selectivity).

**Properties:** pale-yellow, oily liquid at room temperature (melting point about 5 °C); insoluble in water, soluble in organic solvents; **high boiling and flash point** (low volatility, fire-safe); **good dielectric (insulating) properties**; good thermal stability and lubricity; **non-toxic and readily biodegradable**; made from **renewable** vegetable sources.

**Uses in IT infrastructure:**

- **Dielectric coolant** for immersion cooling of servers and for **natural-ester transformer fluids** in data-centre power systems (safer and greener than mineral oil).
- **Bio-lubricant** for fans, bearings and cooling pumps.
- **Heat-transfer fluid** in liquid-cooling loops; base material for green lubricants and plasticisers in cables.

## 5.1.4 Green synthesis of ZnO nanoparticles

**Green synthesis** uses natural materials (plant extracts, microorganisms) in place of toxic chemicals. **Plant-extract method for ZnO nanoparticles:**

1. **Extract:** fresh leaves (for example neem, *Aloe vera*, tulsi) are washed, boiled in water and filtered. The extract contains **polyphenols, flavonoids and proteins** that act as **reducing/complexing and capping (stabilising) agents**.
2. **Reaction:** the extract is added to a **zinc nitrate or zinc acetate** solution with stirring at about 60-80 °C; the pH is adjusted with NaOH. A white precipitate of zinc hydroxide forms, stabilised by the plant molecules:
   **Zn^{2+} + 2OH^{−} → Zn(OH)_{2}**
3. **Separation:** the precipitate is centrifuged, washed with water and ethanol, and dried.
4. **Calcination:** heating at about 400-500 °C converts it into crystalline **ZnO nanoparticles** (hexagonal wurtzite, typically 20-50 nm): **Zn(OH)_{2} → ZnO + H_{2}O**

**Advantages:** no toxic reducing agents or organic solvents, low energy, cheap, renewable materials, biocompatible products.

**Properties of ZnO nanoparticles:** wide band gap (**3.37 eV**) with large exciton binding energy (60 meV), **piezoelectric** (generates voltage under stress), semiconducting, UV-absorbing, antibacterial; its magnetic behaviour can be modified by doping with transition metals (Co, Mn), giving **dilute magnetic semiconductors**.

**Uses in RFID and Internet of Nano Things (IoNT):**

- **RFID (radio-frequency identification)** tags identify objects wirelessly. ZnO nanostructures are used as **sensing layers** in passive RFID sensor tags (gas, humidity and UV sensing: the sensing layer changes the tag's response), in printed **antennas and electronic components**, and, when doped with magnetic ions, in **magnetic/RF sensing elements**.
- **IoNT** connects **nanoscale devices** (nanosensors, nanomachines) to the Internet. ZnO **nanowires** act as nanosensors and as **piezoelectric nanogenerators** that convert tiny mechanical vibrations (body movement, airflow) into electricity, making **self-powered nanodevices** possible.

# 5.2 Biomaterials

## 5.2.1 Introduction

**Biomaterials** are natural or synthetic materials that are **biocompatible**: they can be in contact with living tissue without causing harmful reactions. Many are also **biodegradable** and made from **renewable** resources, which makes them attractive both for medical devices and for greener electronics. Examples: PLA, PEG, alginate, chitosan, collagen, silk fibroin, cellulose.

## 5.2.2 Polylactic acid (PLA)

**Synthesis:**

:::fig From the plant to PLA and 3D printing
type: draw
size: 460 113.6
poly 8 59.6 78 59.6 78 89.6 8 89.6 thin fill=green
text 43 77 "maize, sugar cane" center bold size=6.4
text 43 65.5 "starch, sugar" center size=6
arrow 79 74.6 89 74.6 red
poly 90 59.6 160 59.6 160 89.6 90 89.6 thin fill=cream
text 125 77 "lactic acid" center bold size=6.4
text 125 65.5 "fermentation" center size=6
arrow 161 74.6 171 74.6 red
poly 172 59.6 242 59.6 242 89.6 172 89.6 thin fill=lav
text 207 77 "lactide" center bold size=6.4
text 207 65.5 "ring, H_{2}O leaves" center size=6
arrow 243 74.6 253 74.6 red
poly 254 59.6 324 59.6 324 89.6 254 89.6 thin fill=pink
text 289 77 "PLA" center bold size=6.4
text 289 65.5 "tin octoate, 180 °C" center size=6
text 166 35 "[ − O − CH(CH_{3}) − CO − ]_{n}" center bold size=7.8
text 166 21 "repeating unit of PLA" center size=6.6
poly 348 19.6 448 19.6 448 25.6 348 25.6 thin fill=grey
poly 372 25.6 424 25.6 424 31.6 372 31.6 thin fill=cream
poly 372 31.6 424 31.6 424 37.6 372 37.6 thin fill=cream
poly 372 37.6 424 37.6 424 43.6 372 43.6 thin fill=cream
poly 372 43.6 424 43.6 424 49.6 372 49.6 thin fill=cream
poly 372 49.6 404 49.6 404 55.6 372 55.6 thin fill=cream
poly 398 67.6 410 67.6 406 57.6 402 57.6 thin fill=grey
poly 398 67.6 410 67.6 410 81.6 398 81.6 thin fill=pink
pline 404.0 81.6 404.0 99.6 428.0 107.6 gold
line 408 75.6 422 81.6 thin
dot 408.0 75.6
text 425 79 "nozzle" left size=6.8
line 426 106.6 432 98.6 thin
dot 426.0 106.6
text 435 96 "thread" left size=6.8
text 398 7 "layer by layer" center bold size=6.8
:::

1. **Lactic acid** (CH_{3}CH(OH)COOH) is produced by **fermentation** of sugars from corn starch, sugarcane or cassava.
2. **Route 1, direct polycondensation:** heating lactic acid removes water to give PLA, but only of **low molecular weight**.
3. **Route 2, ring-opening polymerisation (industrial):** lactic acid is first converted into its cyclic dimer, **lactide**. Lactide is then polymerised by **ring-opening polymerisation** using **tin(II) octoate (stannous octoate)** catalyst at about 140-180 °C, giving **high-molecular-weight PLA**: **n (lactide) → [−O−CH(CH_{3})−CO−]_{2n}**

**Properties:** **biodegradable and compostable** (hydrolyses to lactic acid), **biocompatible** (approved for implants and sutures), transparent, rigid with good tensile strength but brittle, T_{g} about 55-60 °C, melting point about 150-175 °C, easy to process (3D printing, film casting). Oriented poly-L-lactic acid (PLLA) films are **piezoelectric**.

**Uses in touch-screen applications:** transparent, biodegradable **substrate films** for flexible touch sensors and printed electronics; **piezoelectric PLLA films** used as pressure-sensitive touch panels (they produce a voltage when pressed, sensing force as well as position); eco-friendly casings and covers for devices.

## 5.2.3 Polyethylene glycol (PEG)

**Synthesis:** PEG is made by the **ring-opening polymerisation of ethylene oxide**, initiated by water or ethylene glycol in the presence of a basic catalyst (KOH or NaOH) under controlled temperature and pressure:

**n (CH_{2}CH_{2}O) + H_{2}O → HO−(CH_{2}−CH_{2}−O)_{n}−H**

The molecular weight is controlled by the ratio of ethylene oxide to initiator.

**Properties:** **water-soluble** and soluble in many organic solvents, **non-toxic, biocompatible** and of low immunogenicity, hydrophilic, flexible chain; low-MW PEG (below about 600) is a liquid, higher-MW PEG a waxy solid; good ion-solvating ability (PEG-based polymer electrolytes).

**Uses in touch-screen applications:** hydrophilic **anti-fog, anti-smudge and anti-fingerprint coatings** on screens; a component of **transparent, stretchable ionic-conductor hydrogels** used as soft touch panels and electronic skin; **solid polymer electrolytes** in flexible electronic devices; plasticiser and dispersant in printed conductive inks.

## 5.2.4 Alginate hydrogel

**Alginate** is a natural **polysaccharide** obtained from **brown seaweed**. It is a copolymer of **β-D-mannuronic acid (M)** and **α-L-guluronic acid (G)** units and is usually used as **sodium alginate**, which dissolves in water.

**Synthesis of alginate hydrogel (ionic cross-linking):**

1. A **1-2% sodium alginate** solution is prepared in water.
2. It is mixed with (or dropped into) a solution of a **divalent cation**, usually **calcium chloride (CaCl_{2})**.
3. **Ca^{2+} ions bind the G-blocks of neighbouring chains**, linking them like eggs in an egg box (**"egg-box model"**). A three-dimensional network forms instantly, trapping water: a **hydrogel**.
4. Stiffness is controlled by the alginate concentration, G/M ratio and Ca^{2+} concentration.

**Properties:** very **high water content** (above 90%), **soft and tissue-like**, **biocompatible and biodegradable**, gels under **mild conditions** (room temperature, no toxic chemicals), **ionically conductive**, transparent, tunable mechanical properties; the gel can be dissolved by removing Ca^{2+} (with chelators).

**Uses in brain-computer interfaces (BCIs):** a BCI records electrical signals from the brain (or stimulates it) and connects them to a computer. Hard metal or silicon electrodes damage soft brain tissue and cause inflammation and scarring. Alginate hydrogels are used as **soft coatings and interface layers** on neural electrodes and implants: they **match the softness of brain tissue**, conduct ions between tissue and electrode, reduce inflammation, can **release anti-inflammatory drugs** locally, and are used in **gel EEG electrodes** on the scalp for comfortable, low-impedance recording.

| Biomaterial | Source / synthesis | Key properties | Smart-device use |
|---|---|---|---|
| PLA | Lactic acid from fermented sugar → lactide → ring-opening polymerisation | Biodegradable, transparent, rigid, piezoelectric (PLLA) | Biodegradable touch-sensor films, pressure-sensing panels, casings |
| PEG | Ring-opening polymerisation of ethylene oxide | Water-soluble, biocompatible, hydrophilic, ion-conducting | Anti-smudge coatings, ionic hydrogel touch panels, polymer electrolytes |
| Alginate hydrogel | Sodium alginate (seaweed) cross-linked by Ca^{2+} | Soft, >90% water, biocompatible, ionically conductive | Neural interfaces and EEG electrodes for BCIs |

# 5.3 E-Waste Management

## 5.3.1 Introduction and sources

**E-waste (electronic waste)** is discarded electrical and electronic equipment and its parts: computers, phones, TVs, refrigerators, batteries, cables and so on. It is the **fastest-growing waste stream** in the world: about **62 million tonnes** were generated globally in 2022, of which less than a quarter was formally collected and recycled. India is one of the largest generators.

**Sources:**

- **Households:** mobile phones, computers, TVs, refrigerators, washing machines, small appliances, chargers.
- **IT and telecom companies, offices and banks:** servers, desktops, printers, networking equipment, UPS batteries.
- **Manufacturing industries:** rejected components, scrap PCBs.
- **Healthcare:** medical equipment and devices.
- **Government and educational institutions;** imports of second-hand equipment.

## 5.3.2 Composition of e-waste

| Component | Approximate share | Main materials |
|---|---|---|
| Metals | About 60% | Iron and steel, copper, aluminium; precious metals (gold, silver, palladium) in PCBs and connectors |
| Plastics | About 15-25% | ABS, polycarbonate, PVC, often with brominated flame retardants |
| Glass and ceramics | About 5-10% | CRT and LCD glass, ceramic capacitors |
| Hazardous substances | Small but dangerous | Lead (solder, CRT glass), mercury (switches, old backlights), cadmium (Ni-Cd batteries), hexavalent chromium, beryllium, arsenic, BFRs, PCBs (polychlorinated biphenyls) |

A tonne of discarded mobile-phone circuit boards contains **a few hundred grams of gold**, far more than a tonne of typical gold ore (a few grams). E-waste is therefore both a **hazard** and an **"urban mine"** of valuable materials.

## 5.3.3 Effects of e-waste on the environment and human health

| Substance | Source in e-waste | Effects |
|---|---|---|
| Lead | Solder, CRT glass, batteries | Damages nervous system, kidneys and blood; affects brain development in children |
| Mercury | Switches, old LCD backlights | Damages brain, nervous system and kidneys; bioaccumulates in fish |
| Cadmium | Ni-Cd batteries, old PCBs | Kidney damage, bone disease; carcinogenic |
| Hexavalent chromium | Anti-corrosion coatings | DNA damage, lung cancer, skin allergies |
| Brominated flame retardants (BFRs) | Plastic casings, PCBs | Hormone (endocrine) disruption; form toxic dioxins and furans when burnt |
| Beryllium | Connectors, motherboards | Lung disease (berylliosis), carcinogenic |

**Environmental effects:** informal recycling by **open burning** of cables and boards releases **dioxins, furans and heavy-metal fumes** into the air; **acid baths** used to recover metals pollute **soil, rivers and groundwater**; leaching from landfills contaminates water; plastics persist for centuries. Workers (often including children) in informal recycling suffer respiratory, skin and neurological problems.

## 5.3.4 Management of e-waste

**Strategy (the waste hierarchy):** **reduce** (longer-lasting, repairable designs), **reuse** and **refurbish** working devices, **recycle** materials, and only then **safe disposal** of residues. In India the **E-Waste (Management) Rules, 2022** (in force from April 2023) make producers responsible for collecting and recycling the products they sell (**extended producer responsibility, EPR**) through registered recyclers.

**Steps in formal recycling:**

1. **Collection** at authorised centres and take-back schemes.
2. **Manual dismantling and segregation:** removal of batteries, capacitors, mercury lamps and other hazardous parts; separation of PCBs, cables, plastics, metals and glass.
3. **Shredding** of the remaining material into small pieces.
4. **Physical separation:** magnets remove iron and steel; **eddy-current separators** remove aluminium and copper; air classification and density separation sort plastics and glass.
5. **Metal recovery** from PCBs and concentrates by metallurgical processes:

| Process | Principle | Merits | Demerits |
|---|---|---|---|
| Pyrometallurgy | Smelting at high temperature; metals collected in molten copper, then refined | Fast, handles mixed scrap | High energy; toxic fumes (dioxins) without good gas cleaning; plastics lost |
| Hydrometallurgy | Leaching with acids, cyanide or thiosulfate, then precipitation, solvent extraction or electrowinning | Selective, high purity, lower energy | Large volumes of chemicals and waste water |
| Biometallurgy (bioleaching) | Microorganisms dissolve metals | Eco-friendly, low cost and energy | Slow; needs controlled conditions |

## 5.3.5 Artificial intelligence in e-waste management

- **Automated identification and sorting:** cameras with **computer vision** and machine-learning models recognise devices and components (batteries, PCBs, plastics by type) on conveyor belts; **robotic arms** pick and sort them. Near-infrared and hyperspectral sensors with AI identify plastic types for recycling.
- **Robotic disassembly:** AI-guided robots dismantle phones and laptops and remove batteries and valuable parts safely (for example, robots designed to disassemble used smartphones).
- **Predicting e-waste generation:** ML models forecast how much e-waste will be produced in a city or region from sales and usage data, helping plan collection and recycling capacity.
- **Optimising collection logistics:** AI plans collection routes and schedules; **smart bins** with sensors report when they are full.
- **Estimating value and recovery:** AI estimates the precious-metal content of scrap and optimises recovery processes; it can also grade used devices for **reuse and refurbishment**.
- **Tracking and compliance:** AI with blockchain helps track e-waste from producer to recycler (extended producer responsibility).

## 5.3.6 Extraction of gold from e-waste by bioleaching

**Bioleaching** uses **microorganisms** to dissolve metals from solid waste. It is a low-energy, low-chemical, eco-friendly alternative to smelting and to leaching with concentrated acids or cyanide.

**Process:**

1. **Collection and pre-processing:** PCBs are separated, dismantled, **shredded and ground** into a fine powder to increase surface area.
2. **Removal of base metals (two-step process):** the powder is first treated with **acidophilic bacteria** such as *Acidithiobacillus ferrooxidans*, which oxidise Fe^{2+} to Fe^{3+}. The Fe^{3+} dissolves copper and other base metals that would otherwise consume the leaching agent:
   **Cu + 2Fe^{3+} → Cu^{2+} + 2Fe^{2+}**   (bacteria re-oxidise Fe^{2+} to Fe^{3+})
3. **Gold leaching by cyanogenic bacteria:** the residue is mixed with a culture of **cyanide-producing bacteria** such as *Chromobacterium violaceum* or *Pseudomonas* species (pH about 9-10, about 30 °C). The bacteria produce small amounts of **biogenic cyanide** (HCN/CN^{−}), which dissolves gold as a soluble complex:
   **4Au + 8CN^{−} + O_{2} + 2H_{2}O → 4[Au(CN)_{2}]^{−} + 4OH^{−}**
4. **Recovery of gold:** gold is recovered from the solution by **adsorption on activated carbon**, by **electrowinning**, or by **cementation with zinc**:
   **2[Au(CN)_{2}]^{−} + Zn → 2Au + [Zn(CN)_{4}]^{2−}**
5. The gold is purified and refined.

:::fig Bioleaching of gold from printed circuit boards
type: steps
cols: 5
Dismantle and grind PCBs | fine powder | blue
Remove base metals | Acidithiobacillus; Fe3+ dissolves Cu | cream
Leach gold | cyanogenic bacteria; [Au(CN)2]− | green
Recover gold | carbon, electrowinning or Zn | pink
Refine | pure gold | lav
:::

**Advantages:** low energy and low cost; works at ordinary temperature and pressure; avoids toxic fumes of smelting and large amounts of concentrated chemicals; suitable for low-grade material. **Limitations:** slow (days to weeks), sensitive to conditions (pH, temperature, toxicity of the waste to bacteria), biogenic cyanide still needs careful handling.

:::note Example 2
A recycler processes 2 kg of mobile-phone PCBs containing 250 g of gold per tonne. If bioleaching recovers 80% of the gold, how much gold is obtained?
Gold present = 250 g/t × 0.002 t = 0.5 g;  recovered = 0.5 × 0.80 = **0.4 g**
(For comparison, about 400 kg of typical gold ore at 1 g/t would be needed to give the same 0.4 g.)
:::


## 5.3.7 Practice questions (with short answers)

:::panel
1. What is meant by "atom economy"? Which has higher atom economy: an addition or a substitution reaction? Answer: % of reactant mass ending up in the product; addition reactions (100%).
2. Why are esters such as glycerol trioleate suitable for immersion cooling of servers? Answer: they are electrically insulating, have high flash points and heat capacity, and are non-toxic and biodegradable.
3. What is the role of plant extract in the green synthesis of ZnO? Answer: its polyphenols and flavonoids act as complexing/reducing and capping (stabilising) agents.
4. How does Ca^{2+} turn sodium alginate solution into a gel? Answer: Ca^{2+} ions bind the guluronic (G) blocks of neighbouring chains (egg-box model), cross-linking them.
5. Name four hazardous substances in e-waste and one health effect of each. Answer: lead (nerve damage), mercury (brain and kidney damage), cadmium (kidney and bone damage), BFRs (hormone disruption; dioxins on burning).
6. Write the reaction by which biogenic cyanide dissolves gold. Answer: 4Au + 8CN^{−} + O_{2} + 2H_{2}O → 4[Au(CN)_{2}]^{−} + 4OH^{−}.
:::

# Quick Revision

:::panel
- Green chemistry: prevent hazards at source; 12 principles (prevention, atom economy, safer solvents, energy efficiency, renewable feedstocks, catalysis, design for degradation ...). Atom economy = mass of product/mass of reactants × 100.
- Green coolants for servers: dielectric, high heat capacity, high flash point, non-toxic, biodegradable, renewable; immersion cooling, transformer fluids.
- Glycerol trioleate: glycerol + 3 oleic acid (acid or lipase catalyst, remove water); oily, dielectric, high flash point, biodegradable; immersion coolant, transformer fluid, bio-lubricant.
- Green ZnO: plant extract + Zn(NO_{3})_{2}/Zn(OAc)_{2} → Zn(OH)_{2} → calcine → ZnO (3.37 eV, piezoelectric); RFID sensing tags, nanogenerators for IoNT.
- PLA: lactic acid (fermentation) → lactide → ring-opening polymerisation (Sn(Oct)_{2}); biodegradable, transparent, piezoelectric PLLA; touch-sensor films.
- PEG: ring-opening polymerisation of ethylene oxide; water-soluble, biocompatible; anti-smudge coatings, ionic touch hydrogels, polymer electrolytes.
- Alginate hydrogel: sodium alginate + CaCl_{2}, egg-box cross-linking; soft, conductive, biocompatible; neural interfaces and EEG electrodes in BCIs.
- E-waste: fastest-growing waste; metals (about 60%), plastics, glass, hazardous Pb, Hg, Cd, Cr(VI), BFRs; health and environmental damage from informal recycling.
- AI: vision-based sorting, robotic disassembly, forecasting, route optimisation, value estimation.
- Bioleaching gold: grind PCBs → remove Cu with Fe^{3+} (Acidithiobacillus) → cyanogenic bacteria form [Au(CN)_{2}]^{−} → recover with carbon/electrowinning/Zn.
:::

# 5.4 Important Exam Questions

:::panel
1. What is green chemistry? State its principles.
2. Explain the properties and applications of green solvents for server heat management.
3. Describe the synthesis and properties of glycerol trioleate and its uses in IT infrastructure.
4. Explain the green synthesis of ZnO nanoparticles and their uses in RFID and IoNT applications.
5. What are biomaterials? Describe the synthesis and properties of PLA and its use in touch-screen applications.
6. Explain the synthesis and properties of PEG and its uses in touch-screen applications.
7. Describe the synthesis and properties of alginate hydrogel and its use in brain-computer interfaces.
8. What is e-waste? Explain its sources and composition.
9. Explain the effects of e-waste on the environment and human health.
10. Explain the role of artificial intelligence in e-waste management.
11. Explain the extraction of gold from e-waste by bioleaching with reactions.
:::
