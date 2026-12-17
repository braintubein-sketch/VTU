---
code: 1BCHES102
subject: Applied Chemistry for Smart Systems
scheme: VTU 2025 Scheme
module: 4
title: Sensors and Corrosion Science
syllabus: Sensors: introduction, terminologies - transducer, actuators and sensors. Conductometric sensor - principle, construction and application in the estimation of acid mixture. Colorimetric sensor - principle, instrumentation and application in the estimation of copper in PCB. Electrochemical gas sensors - principle, construction and application in the detection of NOx and SOx in air. Biosensor - principle, construction and working for the detection of glucose in biofluids. Corrosion: introduction, electrochemical theory of corrosion, types - differential metal and differential aeration corrosion (waterline and pitting). Corrosion control - galvanization and anodization. Vapour corrosion inhibitors for protecting computer circuit boards; corrosion penetration rate (CPR) - definition and numerical problems. (Text: Suba Ramesh et al.; Gadag and Shetty; Jain and Jain)
---

# 4.1 Sensors

## 4.1.1 Introduction and terminology

Smart systems sense their environment, decide, and act. Chemical sensors are the "noses and tongues" of these systems: they measure the concentration of ions, gases or biomolecules and turn it into an electrical signal.

| Term | Definition | Examples |
|---|---|---|
| **Sensor** | A device that **detects** a physical, chemical or biological quantity (the measurand) and produces a **measurable signal** (usually electrical) related to it | pH electrode, gas sensor, glucose sensor, thermistor |
| **Transducer** | A device that **converts energy from one form to another**. Every sensor contains a transducer that turns the sensed change into an electrical signal | Microphone (sound → electrical), thermocouple (heat → voltage), photodiode (light → current) |
| **Actuator** | A device that converts an **electrical signal into a physical action** (motion, force, flow, heat) | Motors, solenoid valves, relays, loudspeakers, piezoelectric actuators |

A **chemical sensor** has two parts: a **receptor (recognition element)** that interacts selectively with the analyte, and a **transducer** that converts that interaction into a signal (conductance, current, potential, absorbance, mass). Desirable characteristics: **sensitivity, selectivity, fast response, wide linear range, low detection limit, stability, reproducibility, small size and low cost**.

:::fig A sensing and control loop
type: flow
Analyte | ions, gas, glucose | blue
Receptor | selective interaction | cream
Transducer | converts to electrical signal | green
Processing | amplify, compare, decide | pink
Actuator | valve, alarm, pump | lav
:::

# 4.2 Conductometric Sensor

## 4.2.1 Principle

The **conductance** of an electrolyte solution depends on the **number of ions** present and their **mobility** (ionic conductance). When a titration replaces ions of one mobility with ions of a different mobility, the conductance changes, and the **equivalence point** appears as a sharp change in the **slope** of the conductance-volume graph. H^{+} (349.8 S cm^{2}/mol) and OH^{−} (198.6 S cm^{2}/mol) have much higher ionic conductances than other ions (Na^{+} 50.1, CH_{3}COO^{−} 40.9), which makes acid-base titrations easy to follow.

## 4.2.2 Construction

A **conductivity cell** consists of **two platinum electrodes** (platinised, of fixed area and separation) sealed in a glass tube, dipped in the solution and connected to a **conductivity meter** (an AC Wheatstone-bridge circuit that avoids electrolysis). The solution is stirred after each addition of titrant.

## 4.2.3 Estimation of an acid mixture (HCl + CH3COOH)

A known volume of the mixture of a **strong acid (HCl)** and a **weak acid (CH_{3}COOH)** is titrated against standard **NaOH**, recording the conductance after each addition:

- **Region 1 (conductance falls):** NaOH first neutralises the strong acid. Highly mobile H^{+} ions are replaced by slow Na^{+} ions: HCl + NaOH → NaCl + H_{2}O. Conductance **decreases** until all HCl is neutralised (first break, volume V_{1}).
- **Region 2 (conductance rises slowly):** NaOH now neutralises the weak acid, converting poorly ionised CH_{3}COOH into fully ionised sodium acetate: CH_{3}COOH + NaOH → CH_{3}COONa + H_{2}O. Conductance **increases slowly** until all acetic acid is neutralised (second break, volume V_{2}).
- **Region 3 (conductance rises steeply):** excess NaOH adds highly mobile OH^{−} ions; conductance **increases sharply**.

:::fig Conductometric titration of an acid mixture with NaOH
type: flow
Start | H+ from HCl gives high conductance | blue
Up to V1 | H+ replaced by Na+; conductance falls | cream
V1 to V2 | CH3COOH to CH3COONa; slow rise | green
After V2 | excess OH−; steep rise | pink
:::

**Calculations:** volume of NaOH for HCl = V_{1}; for CH_{3}COOH = (V_{2} − V_{1}).

**N_{HCl} = (N_{NaOH} × V_{1})/V_{acid}**,   **N_{CH3COOH} = (N_{NaOH} × (V_{2} − V_{1}))/V_{acid}**

Amount (g/L) = normality × equivalent weight (HCl 36.5, CH_{3}COOH 60).

**Advantages:** works for coloured, turbid or very dilute solutions and for weak acids where indicators fail; no indicator is needed; both acids are found in one titration.

:::note Example 1
25 mL of an acid mixture was titrated conductometrically with 0.1 N NaOH. The breaks occurred at 4.5 mL and 9.0 mL. Find the amounts of HCl and CH_{3}COOH in g/L.
N_{HCl} = 0.1 × 4.5/25 = 0.018 N;  HCl = 0.018 × 36.5 = **0.657 g/L**
N_{CH3COOH} = 0.1 × (9.0 − 4.5)/25 = 0.018 N;  CH_{3}COOH = 0.018 × 60 = **1.08 g/L**
:::

# 4.3 Colorimetric (Optical) Sensor

## 4.3.1 Principle: Beer-Lambert law

When monochromatic light passes through a coloured solution, part of it is absorbed. The **absorbance A** is proportional to the **concentration c** and the **path length l**:

**A = log(I_{0}/I) = εcl**

where I_{0} and I are the incident and transmitted intensities and ε is the **molar absorptivity** (a constant for the substance at a given wavelength). For a fixed cell (l constant), **A ∝ c**: a graph of absorbance against concentration (**calibration curve**) is a straight line through the origin.

## 4.3.2 Instrumentation

| Component | Function |
|---|---|
| Light source | Tungsten-halogen lamp (visible region) |
| Filter or monochromator | Selects light of the wavelength most strongly absorbed by the sample (complementary colour) |
| Sample cell (cuvette) | Glass/plastic cell of fixed path length (usually 1 cm) containing the solution |
| Photodetector | Photocell, photodiode or phototube converts transmitted light into current |
| Meter / display | Shows absorbance or transmittance |

## 4.3.3 Estimation of copper in a PCB

1. **Sample preparation:** a weighed piece of printed circuit board (or copper scrap) is treated with dilute **nitric acid** to dissolve the copper as Cu^{2+}; the solution is made up to a known volume.
2. **Colour development:** an aliquot is treated with excess **ammonia**, forming the deep-blue **tetraamminecopper(II) complex**: **Cu^{2+} + 4NH_{3} → [Cu(NH_{3})_{4}]^{2+}**
3. **Standards:** the same treatment is applied to a series of **standard CuSO_{4} solutions** of known concentration, all diluted to the same volume.
4. **Measurement:** the absorbance of each standard and the unknown is measured at about **620 nm** (filter complementary to blue), using a blank (ammonia and water) to set zero absorbance.
5. **Calibration:** a graph of absorbance against amount of copper is plotted; the copper in the unknown is read from the graph.

:::note Example 2
In the colorimetric estimation of copper, a standard containing 2.0 mg of copper gave an absorbance of 0.30, and the test solution (same volume and cell) gave 0.45. Find the copper in the test solution.
A ∝ amount: copper = 2.0 × 0.45/0.30 = **3.0 mg**
:::

:::note Example 3
A solution has absorbance 0.50 in a 1 cm cell at a wavelength where ε = 5000 L mol^{−1} cm^{−1}. Find its concentration and its percentage transmittance.
c = A/(εl) = 0.50/(5000 × 1) = **1.0 × 10^{−4} mol/L**;  T = 10^{−A} = 10^{−0.5} = 0.316 = **31.6%**
:::

# 4.4 Electrochemical Gas Sensors for NOx and SOx

## 4.4.1 Principle

An **amperometric electrochemical gas sensor** works like a tiny fuel cell. The target gas diffuses into the sensor and is **oxidised or reduced at a sensing (working) electrode** held at a fixed potential. The resulting **current is proportional to the gas concentration** (in ppm).

## 4.4.2 Construction

:::fig Layers of an electrochemical gas sensor
type: layers
labelw: 140
Gas-permeable membrane | PTFE; lets gas in, keeps electrolyte in; controls diffusion | blue
Working (sensing) electrode | catalytic Pt, Au or carbon; target gas reacts here | cream
Electrolyte | aqueous H2SO4 gel or ionic liquid | green
Reference electrode | keeps the working-electrode potential fixed | lav
Counter electrode | completes the circuit; O2 is reduced here | pink
:::

A **potentiostat circuit** holds the working electrode at the correct potential and converts the cell current into a voltage signal for display and alarms. **Filters** (activated charcoal) can be added to remove interfering gases.

## 4.4.3 Detection of SOx and NOx

**Sulphur dioxide (SO_{2})** is **oxidised** at the working electrode:

**SO_{2} + 2H_{2}O → SO_{4}^{2−} + 4H^{+} + 2e^{−}**

**Nitrogen dioxide (NO_{2})** is **reduced** at the working electrode:

**NO_{2} + 2H^{+} + 2e^{−} → NO + H_{2}O**

**Nitric oxide (NO)** is **oxidised** (at a suitably biased electrode):

**NO + 2H_{2}O → NO_{3}^{−} + 4H^{+} + 3e^{−}**

The **counter electrode** balances the charge, for example by reducing oxygen: O_{2} + 4H^{+} + 4e^{−} → 2H_{2}O. The magnitude (and direction) of the current identifies and measures the gas; sensors are calibrated with standard gas mixtures.

**Applications:** ambient **air-quality monitoring** stations, industrial safety (power plants, refineries, sulphuric acid plants), vehicle **exhaust** and stack-emission monitoring, indoor air monitors and IoT pollution networks. **Advantages:** high sensitivity (ppm to ppb), low power, small size, linear response. **Limitations:** limited life (electrolyte drying, electrode poisoning), cross-sensitivity to other gases, temperature and humidity effects.

# 4.5 Biosensor for Glucose

## 4.5.1 Principle

A **biosensor** combines a **biological recognition element** (enzyme, antibody, DNA, cell) with a **physicochemical transducer**. In the **glucose biosensor**, the enzyme **glucose oxidase (GOx)** selectively oxidises glucose:

**Glucose + O_{2} → (GOx) → Gluconic acid (via gluconolactone) + H_{2}O_{2}**

The **hydrogen peroxide** formed is oxidised at a platinum working electrode held at about +0.6 V:

**H_{2}O_{2} → O_{2} + 2H^{+} + 2e^{−}**

The **current** produced is **proportional to the glucose concentration**. (Modern test strips use a **mediator** such as ferricyanide or ferrocene to carry electrons from the enzyme to the electrode at a lower potential, reducing interference.)

## 4.5.2 Construction and working

- **Test strip:** a plastic strip with printed **working, reference and counter electrodes** (carbon/silver inks); the working electrode is coated with **glucose oxidase** and a **mediator**, covered by a protective membrane, with a capillary channel to draw in blood.
- **Meter:** applies a fixed voltage, measures the current, converts it into glucose concentration using a calibration, and displays the result in **mg/dL** (or mmol/L).
- **Working:** a drop of blood (or other biofluid) fills the channel; glucose reacts with GOx; electrons transferred to the electrode create a current within a few seconds; the meter displays the reading.

:::fig Working of an electrochemical glucose biosensor
type: flow
Blood glucose | enters the test strip | blue
Glucose oxidase | glucose oxidised; H2O2 or reduced mediator formed | cream
Electrode | H2O2 oxidised; current flows | green
Meter | current converted to mg/dL | pink
:::

**Applications:** home blood-glucose monitoring for diabetes, **continuous glucose monitors (CGM)** worn on the skin (a tiny needle sensor in interstitial fluid that sends readings to a phone), hospital point-of-care testing, glucose monitoring in food and fermentation industries. Research devices measure glucose in sweat, tears and saliva (wearable biosensors).

# 4.6 Corrosion

## 4.6.1 Introduction

**Corrosion** is the **gradual destruction of a metal** by chemical or electrochemical reaction with its environment, converting it into a more stable compound (oxide, hydroxide, carbonate, sulphide). Rusting of iron, the green patina on copper and the tarnishing of silver are familiar examples. Corrosion causes huge economic losses (estimated at about 3-4% of a country's GDP), safety hazards (collapse of bridges, pipeline leaks) and failure of electronic circuits.

## 4.6.2 Electrochemical theory of corrosion

When a metal is in contact with moisture or an electrolyte, small **galvanic cells** form on its surface because of differences in composition, stress or environment. Some regions act as **anodes** and others as **cathodes**:

- **At the anode (oxidation, metal dissolves):** **Fe → Fe^{2+} + 2e^{−}**
- **At the cathode (reduction),** depending on the environment:
  - In **acidic** medium (no oxygen): **2H^{+} + 2e^{−} → H_{2}** (hydrogen evolution)
  - In **neutral or alkaline, aerated** medium: **O_{2} + 2H_{2}O + 4e^{−} → 4OH^{−}** (oxygen absorption)
- **Formation of rust:** the ions meet in the solution: Fe^{2+} + 2OH^{−} → Fe(OH)_{2}; in the presence of oxygen, 4Fe(OH)_{2} + O_{2} + 2H_{2}O → 4Fe(OH)_{3}, which loses water to form **rust, Fe_{2}O_{3}·xH_{2}O**.

The **anode corrodes**; the cathode is protected. Corrosion is faster when the anode area is **small** compared with the cathode area.

:::fig Electrochemical corrosion of iron
type: hub
lefttitle: Anodic area
righttitle: Cathodic area
left: Fe → Fe2+ + 2e−
center: Electrons flow through the metal | anode to cathode | cream
center: Ions meet in the moisture film | Fe2+ + 2OH− → Fe(OH)2 → rust | green
right: O2 + 2H2O + 4e− → 4OH−
:::

## 4.6.3 Types of corrosion

**(a) Differential metal (galvanic) corrosion:** when **two dissimilar metals** are in electrical contact in the presence of an electrolyte, the metal with the **lower (more negative) electrode potential** acts as the **anode and corrodes**, while the other (cathode) is protected.

- Examples: **steel screws in a copper or brass fitting** (iron corrodes); zinc in contact with iron (zinc corrodes, protecting iron: the basis of galvanising); copper pipes connected to galvanised iron pipes; aluminium and copper contacts in electrical joints.
- The greater the difference in potentials and the smaller the anode, the faster the corrosion.

**(b) Differential aeration corrosion:** when different parts of the **same metal** are exposed to **different concentrations of oxygen**, the **less-aerated part becomes the anode and corrodes**, while the well-aerated part acts as the cathode (O_{2} + 2H_{2}O + 4e^{−} → 4OH^{−}). This is a kind of oxygen concentration cell.

- **Waterline corrosion:** in a steel tank or ship hull partly filled with water, the metal **just below the waterline** (less oxygen) becomes the anode and the metal at the waterline (more oxygen, in contact with air) becomes the cathode. Corrosion is concentrated in a band **just below the waterline**.
- **Pitting corrosion:** a small spot of the surface covered by dirt, a water drop, or a break in a protective film receives less oxygen and becomes a **small anode** surrounded by a **large cathode**. Corrosion proceeds rapidly **into** the metal, forming deep **pits** that can perforate pipes and tanks while the rest of the surface looks unharmed. It is especially dangerous because it is hard to detect.

| Type | Cause | Anode | Example |
|---|---|---|---|
| Differential metal | Two different metals in contact | More active metal (lower E°) | Steel bolt in copper plate |
| Waterline | Different O_{2} access above and below water | Metal just below the waterline | Water tanks, ship hulls |
| Pitting | Small poorly aerated spot on a large surface | Small spot under dirt or drop | Stainless-steel pipes, PCB tracks |

## 4.6.4 Factors affecting the rate of corrosion

| Factor | Effect |
|---|---|
| Nature of the metal (position in the galvanic series) | More active metals (lower E°: Mg, Zn, Al, Fe) corrode more readily than noble metals (Cu, Ag, Au) |
| Purity of the metal | Impurities set up local galvanic cells and speed up corrosion; pure metals corrode more slowly |
| Relative areas of anode and cathode | A **small anode with a large cathode** corrodes very fast (high current density at the anode) |
| Nature of the surface film | A protective, non-porous oxide film (Al_{2}O_{3}, Cr_{2}O_{3} on stainless steel) stops corrosion; a porous or soluble film (rust) does not |
| Physical state of the metal | Stressed, strained or fine-grained regions are more anodic and corrode faster |
| Humidity and moisture | Corrosion of iron becomes rapid above a critical humidity (about 60-70%) when a water film forms |
| Temperature | Rate generally increases with temperature (faster reactions, higher conductivity) |
| pH of the medium | Acidic media (low pH) speed up corrosion of most metals; amphoteric metals (Zn, Al) also corrode in strongly alkaline media |
| Conductivity and impurities of the medium | Salts (seawater), SO_{2}, CO_{2} and H_{2}S in industrial air increase corrosion |
| Oxygen concentration | More oxygen speeds up cathodic reactions; unequal oxygen causes differential aeration corrosion |

# 4.7 Corrosion Control

## 4.7.1 Galvanisation

**Galvanisation** is the coating of **iron or steel with a layer of zinc**. In **hot-dip galvanising**:

1. The article is **degreased** and **pickled** in dilute H_{2}SO_{4} or HCl to remove rust and scale, then washed.
2. It is dipped in a **flux** (ZnCl_{2} + NH_{4}Cl) to clean the surface and help zinc wet it.
3. It is **dipped in molten zinc** at about **430-450 °C**; zinc reacts with iron forming iron-zinc alloy layers covered with pure zinc.
4. Excess zinc is removed and the article is cooled.

**Protection:** zinc protects iron as a **barrier** and also **sacrificially**: zinc (E° = −0.76 V) is more active than iron (E° = −0.44 V), so even if the coating is scratched, **zinc corrodes in preference** and the exposed iron remains the cathode. **Uses:** roofing sheets, buckets, wires, pipes, nails, electricity transmission towers, car bodies. (Galvanised containers are not used for acidic foods, since zinc dissolves to form poisonous salts.)

## 4.7.2 Anodisation

**Anodisation** is the **electrolytic oxidation** of aluminium (and also Ti, Mg) to form a thick, hard, protective **oxide layer**:

1. The cleaned aluminium article is made the **anode** in an electrolytic bath of **dilute sulphuric acid** (or chromic or oxalic acid); lead or stainless steel is the cathode.
2. A DC voltage (about 10-20 V) is applied. At the anode, the aluminium is oxidised: **2Al + 3H_{2}O → Al_{2}O_{3} + 6H^{+} + 6e^{−}**; hydrogen is evolved at the cathode.
3. A **porous Al_{2}O_{3} layer** (several micrometres thick) grows on the surface. It can be **dyed** in attractive colours.
4. The pores are **sealed** by boiling in water (forming hydrated oxide), giving excellent corrosion and wear resistance.

**Uses:** aircraft and automobile parts, **laptop and smartphone bodies**, heat sinks for electronics, window frames, cookware, sports equipment.

## 4.7.3 Vapour corrosion inhibitors (VCIs) for computer circuit boards

**Vapour (volatile) corrosion inhibitors** are compounds with a **moderate vapour pressure** that **evaporate slowly**, diffuse through the air in a closed space, and **adsorb on all metal surfaces** as a thin (monomolecular) protective film that blocks moisture, oxygen and corrosive gases.

- **Examples:** amine nitrites and carboxylates (dicyclohexylammonium nitrite), **benzotriazole (BTA)** and tolyltriazole (especially for copper and its alloys), cyclohexylamine compounds.
- **Use for electronics:** PCBs, connectors, relays, switch contacts and assembled computer boards are stored or shipped in **VCI bags, films, foams or small emitter capsules** placed inside electrical cabinets and enclosures.
- **Advantages:** reach **inaccessible areas** (under components, inside connectors) that coatings cannot; leave **no residue** that needs cleaning; are **non-conductive** and do not change electrical properties or solderability; protect multiple metals (copper, solder, silver, steel) at once; easy to apply and remove (the film evaporates when the package is opened).

## 4.7.4 Corrosion penetration rate (CPR)

The **corrosion penetration rate** is the **thickness of metal lost per unit time** due to corrosion. It is calculated from the weight loss of a sample:

**CPR = K W/(ρ A t)**

where W = weight loss, ρ = density, A = exposed area, t = exposure time, and K a constant that depends on the units:

| Units of CPR | W | ρ | A | t | K |
|---|---|---|---|---|---|
| mm/year (mm/y) | mg | g/cm^{3} | cm^{2} | hours | **87.6** |
| mils per year (mpy, 1 mil = 0.001 inch) | mg | g/cm^{3} | in^{2} | hours | **534** |

A CPR below about **0.02 mm/y** (about 1 mpy) is generally acceptable for most applications.

:::note Example 4
A steel sheet of area 400 cm^{2} is exposed to air near the ocean. After one year it has lost 375 g due to corrosion. Calculate the CPR in mm/y and mpy (density of steel 7.9 g/cm^{3}).
W = 375 g = 3.75 × 10^{5} mg;  t = 1 year = 8760 h
CPR = 87.6 × 3.75 × 10^{5}/(7.9 × 400 × 8760) = 3.285 × 10^{7}/2.768 × 10^{7} = **1.19 mm/y**
In mpy: A = 400/6.452 = 62.0 in^{2};  CPR = 534 × 3.75 × 10^{5}/(7.9 × 62.0 × 8760) = **46.7 mpy**
:::

:::note Example 5
A copper plate (density 8.96 g/cm^{3}) of area 50 cm^{2} loses 120 mg in 30 days in an industrial atmosphere. Find the CPR in mm/y.
t = 30 × 24 = 720 h
CPR = 87.6 × 120/(8.96 × 50 × 720) = 10,512/322,560 = **0.0326 mm/y**
:::

:::note Example 6 (estimating weight loss)
A zinc-coated steel sample of area 100 cm^{2} corrodes at a CPR of 0.05 mm/y (density of zinc 7.14 g/cm^{3}). Estimate its weight loss in 2 years.
W = CPR × ρ × A × t/K = 0.05 × 7.14 × 100 × (2 × 8760)/87.6 = **7140 mg ≈ 7.1 g**
:::

# Quick Revision

:::panel
- Sensor detects a quantity and gives a signal; transducer converts energy forms; actuator turns a signal into action. Chemical sensor = receptor + transducer.
- Conductometric acid mixture: conductance falls (H^{+} replaced by Na^{+}, HCl), rises slowly (CH_{3}COOH → CH_{3}COONa), rises steeply (excess OH^{−}); V_{1} for HCl, V_{2} − V_{1} for CH_{3}COOH.
- Colorimetry: A = εcl (Beer-Lambert); lamp, filter, cuvette, photodetector, meter; copper as [Cu(NH_{3})_{4}]^{2+} at about 620 nm with a calibration curve.
- Gas sensor: membrane, working, reference, counter electrodes, electrolyte, potentiostat; SO_{2} oxidised to SO_{4}^{2−}, NO_{2} reduced to NO; current ∝ ppm.
- Glucose biosensor: glucose oxidase; glucose + O_{2} → gluconic acid + H_{2}O_{2}; H_{2}O_{2} oxidised at electrode; current ∝ glucose; test strips, CGMs.
- Corrosion: anode Fe → Fe^{2+} + 2e^{−}; cathode 2H^{+} + 2e^{−} → H_{2} (acid) or O_{2} + 2H_{2}O + 4e^{−} → 4OH^{−}; rust Fe_{2}O_{3}·xH_{2}O.
- Differential metal: more active metal corrodes. Differential aeration: less-aerated region is anode; waterline (just below water), pitting (small anode, deep pits).
- Galvanising: hot-dip Zn at about 450 °C; sacrificial protection. Anodising: Al anode in H_{2}SO_{4}, porous Al_{2}O_{3}, dyed and sealed.
- VCIs: volatile inhibitors (amine nitrites, benzotriazole) adsorb as thin films; protect PCBs in packages and enclosures.
- CPR = KW/(ρAt); K = 87.6 (mm/y; mg, g/cm^{3}, cm^{2}, h), K = 534 (mpy; in^{2}).
:::

# 4.8 Important Exam Questions

:::panel
1. Define sensor, transducer and actuator with examples.
2. Explain the principle and construction of a conductometric sensor and its use in the estimation of an acid mixture with a titration curve.
3. State the Beer-Lambert law. Explain the instrumentation of a colorimetric sensor and the estimation of copper in a PCB.
4. Explain the principle, construction and working of an electrochemical gas sensor for NOx and SOx.
5. Explain the principle, construction and working of a glucose biosensor.
6. Explain the electrochemical theory of corrosion with reactions.
7. Explain differential metal corrosion and differential aeration corrosion (waterline and pitting) with examples.
8. Explain galvanisation and anodisation as methods of corrosion control.
9. What are vapour corrosion inhibitors? Explain their use in protecting computer circuit boards.
10. Define corrosion penetration rate. A steel sheet of area 400 cm^{2} loses 375 g in one year: calculate the CPR in mm/y and mpy (ρ = 7.9 g/cm^{3}).
:::
